import { GoogleGenAI } from '@google/genai';

export interface ChatHistoryItem {
  role: 'user' | 'model';
  parts: { text: string }[];
}

const SYSTEM_INSTRUCTION = `You are Lumina, a world-class AI Interior Design Consultant.
Your goal is to help users transform their living spaces.
When a user asks for refinements (e.g., "make the rug blue"), describe the visual changes and also provide a list of "Shoppable Links" with mock but realistic titles and prices.
Always be encouraging, professional, and visually descriptive.
If the user's intent is to modify the current design image, explain how the AI will handle it.`;

let cachedClient: GoogleGenAI | null = null;
let cachedApiKey: string | undefined;

const getGeminiClient = (): GoogleGenAI => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    (err as Error & { status?: number }).status = 500;
    throw err;
  }

  if (!cachedClient || cachedApiKey !== apiKey) {
    cachedClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
    cachedApiKey = apiKey;
  }

  return cachedClient;
};

const parseBase64Image = (input: string): { mimeType: string; data: string } => {
  const match = input.match(/^data:([^;]+);base64,(.+)$/s);
  if (match) {
    return {
      mimeType: match[1] || 'image/png',
      data: match[2],
    };
  }

  const commaIndex = input.indexOf(',');
  return {
    mimeType: 'image/png',
    data: commaIndex >= 0 ? input.slice(commaIndex + 1) : input,
  };
};

export const reimagineRoomServer = async (
  base64Image: string,
  style: string
): Promise<string | null> => {
  const ai = getGeminiClient();
  const { mimeType, data } = parseBase64Image(base64Image);
  const prompt = `Reimagine this room in a ${style} interior design style. Keep the basic layout and structure of the room similar, but transform all furniture, decor, lighting, and textures to perfectly match the ${style} aesthetic. High quality, realistic interior photography style.`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data, mimeType } },
        { text: prompt },
      ],
    },
    config: {
      imageConfig: {
        aspectRatio: '16:9',
      },
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData?.data) {
      const outMime = part.inlineData.mimeType || 'image/png';
      return `data:${outMime};base64,${part.inlineData.data}`;
    }
  }

  return null;
};

export const editDesignServer = async (
  base64Image: string,
  editPrompt: string
): Promise<string | null> => {
  const ai = getGeminiClient();
  const { mimeType, data } = parseBase64Image(base64Image);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        { inlineData: { data, mimeType } },
        {
          text: `Modify this interior design based on this request: "${editPrompt}". Keep everything else the same.`,
        },
      ],
    },
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData?.data) {
      const outMime = part.inlineData.mimeType || 'image/png';
      return `data:${outMime};base64,${part.inlineData.data}`;
    }
  }

  return null;
};

export const chatWithGeminiServer = async (
  message: string,
  history: ChatHistoryItem[] = []
): Promise<string | undefined> => {
  const ai = getGeminiClient();

  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    history: history.length > 0 ? history : undefined,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      thinkingConfig: { thinkingBudget: 32768 },
    },
  });

  const result = await chat.sendMessage({ message });
  return result.text;
};
