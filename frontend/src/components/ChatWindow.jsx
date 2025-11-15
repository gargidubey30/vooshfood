import React, { useEffect, useState } from 'react';
import MessageBubble from './MessageBubble';
import InputBox from './InputBox';
import axios from 'axios';

export default function ChatWindow() {
  const API_BASE = "http://localhost:5000/api/chat";

  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Create NEW session on load
  useEffect(() => {
    async function startSession() {
      const res = await axios.post(`${API_BASE}/session`);
      setSessionId(res.data.sessionId);
    }
    startSession();
  }, []);

  async function sendMessage(text) {
    if (!sessionId) return;

    setLoading(true);
    setMessages(prev => [...prev, { role: 'user', text }]);

    // IMPORTANT: This is the correct backend route
    const res = await axios.post(`${API_BASE}/`, {
      sessionId,
      message: text,
    });

    const botReply = res.data.reply;

    setMessages(prev => [
      ...prev,
      { role: 'assistant', text: botReply }
    ]);

    setLoading(false);
  }

  return (
    <div className="chat-root">
      <div className="messages">
        {messages.map((m, i) => (
          <MessageBubble key={i} message={m} />
        ))}

        {loading && (
          <MessageBubble message={{ role: 'assistant', text: 'Typing...' }} />
        )}
      </div>

      <InputBox onSend={sendMessage} />
    </div>
  );
}
