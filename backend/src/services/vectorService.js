import { QdrantClient } from "@qdrant/js-client-rest";

const client = new QdrantClient({
  url: process.env.QDRANT_URL
});

const COLLECTION = "news_passages";

// search vectors
export async function searchVectors(vector, limit = 5) {
  const res = await client.search(COLLECTION, {
    vector,
    limit
  });

  return res;
}

// upsert vectors
export async function upsertVectors(items) {
  await client.upsert(COLLECTION, {
    points: items.map(i => ({
      id: i.id,
      vector: i.vector,
      payload: i.payload
    }))
  });
}
