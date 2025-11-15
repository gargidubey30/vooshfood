import React, { useEffect, useState } from 'react';
import ChatWindow from './components/ChatWindow';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL;

export default function App() {
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    async function create() {
      const res = await axios.post(`${API_BASE}/session`);
      setSessionId(res.data.sessionId);
    }
    create();
  }, []);

  if (!sessionId) return <div className="loading">Creating session...</div>;

  return <ChatWindow sessionId={sessionId} apiBase={API_BASE} />;
}
