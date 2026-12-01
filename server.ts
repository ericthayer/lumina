import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import {
  reimagineRoomServer,
  editDesignServer,
  chatWithGeminiServer,
} from './server/gemini.ts';
import type { ChatHistoryItem } from './server/gemini.ts';

// Load local env files without overriding already-set server environment variables
dotenv.config({ path: '.env.local' });
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

const extractErrorStatus = (err: unknown): number => {
  if (typeof err === 'object' && err !== null) {
    const candidate = (err as { status?: unknown; statusCode?: unknown }).status ??
      (err as { statusCode?: unknown }).statusCode;
    if (typeof candidate === 'number' && candidate >= 400 && candidate <= 599) {
      return candidate;
    }
  }
  return 500;
};

const extractErrorMessage = (err: unknown, fallback: string): string => {
  if (err instanceof Error && err.message) {
    return err.message;
  }
  return fallback;
};

const isValidHistory = (value: unknown): value is ChatHistoryItem[] => {
  if (!Array.isArray(value)) return false;
  return value.every(
    (item) =>
      typeof item === 'object' &&
      item !== null &&
      (item.role === 'user' || item.role === 'model') &&
      Array.isArray(item.parts) &&
      item.parts.every(
        (part: unknown) =>
          typeof part === 'object' &&
          part !== null &&
          typeof (part as { text?: unknown }).text === 'string'
      )
  );
};

async function startServer() {
  const app = express();

  app.use(express.json({ limit: '25mb' }));

  app.post('/api/gemini/reimagine', async (req: Request, res: Response) => {
    const { base64Image, style } = req.body ?? {};

    if (typeof base64Image !== 'string' || !base64Image.trim()) {
      res.status(400).json({ error: 'A valid base64Image string is required.' });
      return;
    }
    if (typeof style !== 'string' || !style.trim()) {
      res.status(400).json({ error: 'A valid style string is required.' });
      return;
    }

    try {
      const image = await reimagineRoomServer(base64Image, style.trim());
      res.json({ image });
    } catch (error) {
      console.error('Error reimagining room:', error);
      res.status(extractErrorStatus(error)).json({
        error: extractErrorMessage(error, 'Failed to reimagine room.'),
      });
    }
  });

  app.post('/api/gemini/edit', async (req: Request, res: Response) => {
    const { base64Image, editPrompt } = req.body ?? {};

    if (typeof base64Image !== 'string' || !base64Image.trim()) {
      res.status(400).json({ error: 'A valid base64Image string is required.' });
      return;
    }
    if (typeof editPrompt !== 'string' || !editPrompt.trim()) {
      res.status(400).json({ error: 'A valid editPrompt string is required.' });
      return;
    }

    try {
      const image = await editDesignServer(base64Image, editPrompt.trim());
      res.json({ image });
    } catch (error) {
      console.error('Error editing design:', error);
      res.status(extractErrorStatus(error)).json({
        error: extractErrorMessage(error, 'Failed to edit design.'),
      });
    }
  });

  app.post('/api/gemini/chat', async (req: Request, res: Response) => {
    const { message, history } = req.body ?? {};

    if (typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'A valid message string is required.' });
      return;
    }

    const validatedHistory = isValidHistory(history) ? history : [];

    try {
      const text = await chatWithGeminiServer(message.trim(), validatedHistory);
      res.json({ text: text ?? '' });
    } catch (error) {
      console.error('Error in chat:', error);
      res.status(extractErrorStatus(error)).json({
        error: extractErrorMessage(error, 'Failed to generate chat response.'),
      });
    }
  });

  // Handle JSON parsing / payload size errors on API routes
  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    const status = extractErrorStatus(err);
    res.status(status).json({
      error: extractErrorMessage(err, 'Invalid API request.'),
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
