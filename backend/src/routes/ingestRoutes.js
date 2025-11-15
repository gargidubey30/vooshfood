import express from 'express';
import { ingestArticles } from '../scripts/ingestNews.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { articles } = req.body;

    if (!articles)
      return res.status(400).json({ error: "articles array required" });

    const items = await ingestArticles(articles);

    res.json({ ok: true, inserted: items.length });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "ingest failed" });
  }
});

export default router;
