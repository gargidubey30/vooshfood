const API_BASE = "http://localhost:5000";

export async function startSession() {
  const res = await fetch(`${API_BASE}/api/chat/session`, {
    method: "POST",
  });

  return res.json();
}

export async function sendMessage(sessionId, message) {
  const res = await fetch(`${API_BASE}/api/chat/message`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, message }),
  });

  return res.json();
}
