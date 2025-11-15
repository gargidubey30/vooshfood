import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { getSessionHistory, appendMessage, resetSession } from '../services/redisService.js';
import { embedQuery } from '../utils/embedder.js';
import { searchVectors } from '../services/vectorService.js';
import { callGemini } from '../services/geminiService.js';

const router = express.Router();

// create new session
router.post('/session', (req, res) => {
  const sessionId = uuidv4();
  res.json({ sessionId });
});

// chat logic
router.post('/', async (req, res) => {
  try {
    const { sessionId, message } = req.body;

    if (!sessionId || !message)
      return res.status(400).json({ error: "sessionId & message required" });

    // save user message
    await appendMessage(sessionId, {
      role: "user",
      text: message,
      ts: Date.now()
    });

    // embed query
    const qEmb = await embedQuery(message);

    // search vector db
    const hits = await searchVectors(qEmb, 5);

    // build RAG prompt
    const passages = hits
      .map(h => `Source: ${h.payload?.url}\n${h.payload?.text}`)
      .join('\n---\n');

    const prompt = `
You are an AI assistant. Use the following passages to answer the user's question.
Passages:
${passages}

User: ${message}
`;

    // call LLM (placeholder)
    const botReply = await callGemini(prompt);

    // save assistant message
    await appendMessage(sessionId, {
      role: "assistant",
      text: botReply,
      ts: Date.now()
    });

    res.json({ reply: botReply, sources: hits.map(h => h.payload?.url) });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "internal server error" });
  }
});

// get session history
router.get('/:sessionId/history', async (req, res) => {
  const history = await getSessionHistory(req.params.sessionId);
  res.json({ history });
});

// reset session
router.post('/:sessionId/reset', async (req, res) => {
  await resetSession(req.params.sessionId);
  res.json({ ok: true });
});

export default router;
