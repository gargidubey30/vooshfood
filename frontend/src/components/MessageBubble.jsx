import React from 'react';

export default function MessageBubble({ message }) {
  const cls = message.role === 'user' ? 'bubble user' : 'bubble bot';

  return (
    <div className={cls}>
      <div className="text">{message.text}</div>
    </div>
  );
}
