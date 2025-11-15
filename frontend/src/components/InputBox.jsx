import React, { useState } from 'react';

export default function InputBox({ onSend }) {
  const [text, setText] = useState('');

  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSend(text.trim());
    setText('');
  }

  return (
    <form className="input-box" onSubmit={submit}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Ask something about the news..."
      />
      <button type="submit">Send</button>
    </form>
  );
}
