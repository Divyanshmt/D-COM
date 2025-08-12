import React from 'react';

export default function MessageInput({ onSend, disabled }) {
  const [text, setText] = React.useState('');

  function handleSubmit(e) {
    e.preventDefault();
    const t = text.trim();
    if (!t) return;
    onSend(t);
    setText('');
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <input
        placeholder={disabled ? 'Select a contact to start chatting' : 'Type a message'}
        value={text}
        disabled={disabled}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
      />
      <button type="submit" className="primary" disabled={disabled}>Send</button>
    </form>
  );
}

