
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Reimagines a room based on an image and a style.
 */
export const reimagineRoom = async (base64Image: string, style: string): Promise<string | null> => {
  const ai = getAI();
  const prompt = `Reimagine this room in a ${style} interior design style. Keep the basic layout and structure of the room similar, but transform all furniture, decor, lighting, and textures to perfectly match the ${style} aesthetic. High quality, realistic interior photography style.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/png' } },
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error reimagining room:", error);
  }
  return null;
};

/**
 * Edits an existing design based on a user prompt.
 */
export const editDesign = async (base64Image: string, editPrompt: string): Promise<string | null> => {
  const ai = getAI();
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Image.split(',')[1], mimeType: 'image/png' } },
          { text: `Modify this interior design based on this request: "${editPrompt}". Keep everything else the same.` }
        ]
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
  } catch (error) {
    console.error("Error editing design:", error);
  }
  return null;
};

/**
 * Chat with Gemini Pro for design advice with enhanced thinking mode.
 */
export const chatWithGemini = async (message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[]) => {
  const ai = getAI();
  
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        thinkingConfig: { thinkingBudget: 32768 }
      }
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Error in chat:", error);
    return "I'm having trouble connecting right now. Let's try again in a moment.";
  }
};
