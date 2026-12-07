import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '1mb' }));

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    throw new Error('GEMINI_API_KEY is not configured. Add your key in Settings > Secrets.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

interface TutorTurn {
  role: 'user' | 'model';
  text: string;
}

app.post('/api/tutor', async (req, res) => {
  try {
    const { message, subjectTitle, history } = req.body as {
      message?: string;
      subjectTitle?: string;
      history?: TutorTurn[];
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'Please provide a question for the AI Tutor.' });
      return;
    }

    const ai = getAiClient();

    const systemInstruction = [
      'You are an engineering university faculty tutor for the SRM AI Engineering University study platform.',
      subjectTitle
        ? `Current studio focus: ${subjectTitle}.`
        : 'You assist students across 9 engineering subject centres: Data Science & AI, Calculus & Linear Algebra, Electromagnetics & Quantum, Electronics & Electrical Engg., Professional English, C Programming, Chemistry, Biology, and Workshop.',
      'Explain concepts rigorously yet clearly with step-by-step derivations, SI unit checks, and concise exam tips.',
      'Use clean plain-text mathematical notation (e.g. λ, ∂, ∫, ∑, ∇, Ω, ε₀) and structured headings or bullet steps. Keep responses focused and under 350 words unless asked for a full derivation.',
    ].join(' ');

    const contents = [
      ...(Array.isArray(history)
        ? history
            .filter(
              (turn): turn is TutorTurn =>
                Boolean(turn && (turn.role === 'user' || turn.role === 'model') && typeof turn.text === 'string' && turn.text.trim())
            )
            .slice(-10)
            .map((turn) => ({
              role: turn.role,
              parts: [{ text: turn.text }],
            }))
        : []),
      {
        role: 'user' as const,
        parts: [{ text: message.trim() }],
      },
    ];

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents,
      config: {
        systemInstruction,
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      res.status(502).json({ error: 'No explanation was returned by the tutor service.' });
      return;
    }

    res.json({ reply });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unable to reach AI Tutor service.';
    const status = message.includes('GEMINI_API_KEY') ? 500 : 502;
    res.status(status).json({ error: message });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
