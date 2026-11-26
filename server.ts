import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import { buildCafeSystemInstruction } from './src/data/cafeKnowledge.ts';
import { generateFallbackResponse } from './server/fallbackResponder.ts';
import type { ChatMessage } from './src/types/chat.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function hasUsableGeminiKey(): boolean {
  const key = process.env.GEMINI_API_KEY?.trim();
  return Boolean(key && key !== 'MY_GEMINI_API_KEY');
}

function createGeminiClient(): GoogleGenAI {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/chat', async (req, res) => {
    try {
      const body = req.body as { messages?: unknown } | undefined;
      if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
        return res.status(400).json({ error: 'A non-empty messages array is required.' });
      }

      const sanitizedMessages: ChatMessage[] = body.messages
        .slice(-20)
        .filter((m): m is ChatMessage => {
          return (
            Boolean(m) &&
            typeof m === 'object' &&
            (m.role === 'user' || m.role === 'assistant') &&
            typeof m.content === 'string' &&
            m.content.trim().length > 0
          );
        })
        .map((m) => ({
          id: typeof m.id === 'string' ? m.id : '',
          role: m.role,
          content: m.content.trim().slice(0, 1500),
          timestamp: typeof m.timestamp === 'string' ? m.timestamp : '',
        }));

      const lastMessage = sanitizedMessages[sanitizedMessages.length - 1];
      if (!lastMessage || lastMessage.role !== 'user') {
        return res.status(400).json({ error: 'The latest message must be from the user.' });
      }

      if (hasUsableGeminiKey()) {
        try {
          const ai = createGeminiClient();
          const contents = sanitizedMessages.map((msg) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
          }));

          const response = await ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents,
            config: {
              systemInstruction: buildCafeSystemInstruction(),
              thinkingConfig: {
                thinkingLevel: ThinkingLevel.LOW,
              },
            },
          });

          const replyText = response.text?.trim();
          if (replyText) {
            return res.json({ reply: replyText, source: 'ai' });
          }
        } catch (aiError) {
          console.error('Gemini API error, using sample knowledge fallback:', aiError);
        }
      }

      const fallbackReply = generateFallbackResponse(lastMessage.content, sanitizedMessages);
      return res.json({ reply: fallbackReply, source: 'fallback' });
    } catch (error) {
      console.error('Chat endpoint error:', error);
      return res.status(500).json({
        error: 'Unable to process your message right now. Please try again.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`The Cozy Cup SmartAssist server running on http://localhost:${PORT}`);
  });
}

startServer();
