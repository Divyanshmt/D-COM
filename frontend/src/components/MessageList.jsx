import React from 'react';
import MessageItem from './MessageItem.jsx';

const MessageList = React.forwardRef(function MessageList({ messages, meId }, ref) {
  const listRef = React.useRef(null);
  React.useImperativeHandle(ref, () => ({
    scrollToBottom: () => {
      const el = listRef.current;
      if (!el) return;
      el.scrollTop = el.scrollHeight;
    },
  }));
  return (
    <div className="message-list" ref={listRef}>
      {messages.map((m) => (
        <MessageItem key={m._id || `${m.from}-${m.createdAt}-${Math.random()}`} message={m} isMine={m.from === meId} />
      ))}
    </div>
  );
});

export default MessageList;

