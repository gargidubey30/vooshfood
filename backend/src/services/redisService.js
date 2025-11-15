import { createClient } from "redis";

let client;

export async function initRedis(url) {
  client = createClient({ url });
  client.on("error", err => console.log("Redis error:", err));
  await client.connect();
  console.log("Redis connected");
}

const sessionKey = sid => `session:${sid}:history`;

export async function appendMessage(sessionId, msg) {
  const key = sessionKey(sessionId);
  await client.rPush(key, JSON.stringify(msg));
  await client.lTrim(key, -50, -1); // keep last 50 messages
  await client.expire(key, 60 * 60 * 24 * 7); // 7 days
}

export async function getSessionHistory(sessionId) {
  const items = await client.lRange(sessionKey(sessionId), 0, -1);
  return items.map(i => JSON.parse(i));
}

export async function resetSession(sessionId) {
  await client.del(sessionKey(sessionId));
}
