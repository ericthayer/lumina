/**
 * Client-side service that communicates with the backend /api/gemini/* routes.
 */

const parseJsonSafe = async <T>(response: Response): Promise<T | null> => {
  try {
    return (await response.json()) as T;
  } catch {
    return null;
  }
};

/**
 * Reimagines a room based on an image and a style.
 */
export const reimagineRoom = async (base64Image: string, style: string): Promise<string | null> => {
  try {
    const response = await fetch('/api/gemini/reimagine', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64Image, style }),
    });

    const data = await parseJsonSafe<{ image?: string | null; error?: string }>(response);

    if (!response.ok) {
      console.error('Error reimagining room:', data?.error || response.statusText);
      return null;
    }

    return data?.image ?? null;
  } catch (error) {
    console.error('Error reimagining room:', error);
    return null;
  }
};

/**
 * Edits an existing design based on a user prompt.
 */
export const editDesign = async (base64Image: string, editPrompt: string): Promise<string | null> => {
  try {
    const response = await fetch('/api/gemini/edit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64Image, editPrompt }),
    });

    const data = await parseJsonSafe<{ image?: string | null; error?: string }>(response);

    if (!response.ok) {
      console.error('Error editing design:', data?.error || response.statusText);
      return null;
    }

    return data?.image ?? null;
  } catch (error) {
    console.error('Error editing design:', error);
    return null;
  }
};

/**
 * Chat with Gemini for interior design advice.
 */
export const chatWithGemini = async (
  message: string,
  history: { role: 'user' | 'model'; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const response = await fetch('/api/gemini/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message, history }),
    });

    const data = await parseJsonSafe<{ text?: string; error?: string }>(response);

    if (!response.ok) {
      console.error('Error in chat:', data?.error || response.statusText);
      return "I'm having trouble connecting right now. Let's try again in a moment.";
    }

    return data?.text || "I'm not sure, let's talk about design!";
  } catch (error) {
    console.error('Error in chat:', error);
    return "I'm having trouble connecting right now. Let's try again in a moment.";
  }
};
