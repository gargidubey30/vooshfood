import { chunkText } from "../utils/chunker.js";
import { embedText } from "../utils/embedder.js";
import { upsertVectors } from "../services/vectorService.js";
import { v4 as uuidv4 } from "uuid";

export async function ingestArticles(articles = []) {
  const items = [];

  for (const art of articles) {
    const chunks = chunkText(art.text || "", 300, 50);

    for (const chunk of chunks) {
      const vector = await embedText(chunk);
      items.push({
        id: uuidv4(),
        vector,
        payload: {
          url: art.url,
          title: art.title,
          text: chunk
        }
      });
    }
  }

  await upsertVectors(items);

  return items;
}
