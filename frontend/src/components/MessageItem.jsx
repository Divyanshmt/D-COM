import React from 'react';

export default function MessageItem({ message, isMine }) {
  return (
    <div className={`message-item ${isMine ? 'mine' : ''}`}>
      <div className="bubble">
        <div className="content">{message.content}</div>
        <div className="meta">
          <span className="time">{new Date(message.createdAt).toLocaleTimeString()}</span>
          {isMine && <span className="read">{message.read ? '✓✓' : '✓'}</span>}
        </div>
      </div>
    </div>
  );
}

