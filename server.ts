import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;

async function startServer() {
  const app = express();
  app.use(express.json());

  // Initialize Gemini AI SDK securely on server side
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = new GoogleGenAI(apiKey ? { apiKey } : {});

  // API endpoint for AI assistant expert on silicon physics, AI history, and ACD19 Figure 8 cryptography
  app.post('/api/ai-chat', async (req, res) => {
    try {
      const { prompt, contextTopic } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'Prompt is required' });
      }

      const systemInstruction = `You are an expert professor in computer science, semiconductor physics, and advanced cryptographic protocol security. You specialize in:
1. Silicon fabrication, photolithography, nanoscale switches, transistor mechanics, Von Neumann bottleneck, and thermodynamic scaling.
2. Historical milestones: Ada Lovelace's Analytical Engine (Notes A & G), Alan Turing's 1950 Imitation Game, McCulloch-Pitts neural logic, and the 1956 Dartmouth Summer Project.
3. Sparks of AGI, autoregressive bottlenecks, Theory of Mind, physical commonsense reasoning, and protein folding (AlphaFold).
4. Cryptographic protocol security, specifically Alwen, Coretti, and Dodis (EUROCRYPT 2019) [ACD19] on the Signal Double Ratchet protocol, Figure 8 Authenticity (F8A / R^A) and Privacy (F8P / R^P) game-hopping reductions, FS-AEAD reductions, and session state decomposition Sess(O).

Provide clear, scientifically rigorous, insightful, and well-structured explanations tailored to the user's question about topic: ${contextTopic || 'general'}.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: [
          { role: 'user', parts: [{ text: `${systemInstruction}\n\nUser Question: ${prompt}` }] }
        ],
      });

      res.json({ reply: response.text });
    } catch (error: any) {
      console.error('Gemini API Error:', error);
      res.status(500).json({ 
        error: error.message || 'Failed to generate AI response. Please ensure GEMINI_API_KEY is configured.' 
      });
    }
  });

  // In production or when running with vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const staticPath = path.resolve(__dirname, 'dist');
    app.use(express.static(staticPath));
    app.get('*', (_, res) => {
      res.sendFile(path.resolve(staticPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(err => {
  console.error('Failed to start server:', err);
});
