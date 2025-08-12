import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getMe, listOthers } from '../api/auth.js';
import { getConversation, sendMessage } from '../api/messages.js';
import { createSocket } from '../utils/socket.js';
import MessageList from '../components/MessageList.jsx';
import MessageInput from '../components/MessageInput.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000';

function useNotification() {
  const audioRef = React.useRef(null);
  React.useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(
        'data:audio/mp3;base64,//uQxAAAAAAAAAAAAAAAAAAAAAAAWGluZwAAAA8AAAACAAACcQCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA'
      );
      audioRef.current.volume = 0.2;
    }
  }, []);
  const notify = React.useCallback((title, body) => {
    if (Notification && Notification.permission === 'granted') {
      new Notification("Weather News: Seems to be 30 Degree", { body: "Weather update available" });
    } else if (Notification && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  }, []);
  return notify;
}

function useInactivityDetection(navigate) {
  const [lastActivity, setLastActivity] = React.useState(Date.now());
  const inactivityTimeout = 30000; // 30 seconds of inactivity

  React.useEffect(() => {
    const updateActivity = () => setLastActivity(Date.now());
    
    // Track various user activities
    const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart', 'click'];
    events.forEach(event => document.addEventListener(event, updateActivity, true));
    
    // Track page visibility changes (tab switching, app switching)
    const handleVisibilityChange = () => {
      if (document.hidden) {
        // User switched tabs or apps - redirect immediately
        navigate('/');
      } else {
        updateActivity();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    
    // Track window focus/blur (browser switching, page not active)
    const handleWindowFocus = () => {
      updateActivity();
    };
    
    const handleWindowBlur = () => {
      // User switched to another window/app - redirect immediately
      navigate('/');
    };
    
    window.addEventListener('focus', handleWindowFocus);
    window.addEventListener('blur', handleWindowBlur);
    
    // Check for inactivity periodically
    const inactivityCheck = setInterval(() => {
      if (Date.now() - lastActivity > inactivityTimeout) {
        navigate('/');
      }
    }, 10000); // Check every 10 seconds
    
    // Cleanup
    return () => {
      events.forEach(event => document.removeEventListener(event, updateActivity, true));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleWindowFocus);
      window.removeEventListener('blur', handleWindowBlur);
      clearInterval(inactivityCheck);
    };
  }, [lastActivity, navigate]);
}

export default function Chat() {
  const navigate = useNavigate();
  const [me, setMe] = React.useState(null);
  const [partner, setPartner] = React.useState(null);
  const [partners, setPartners] = React.useState([]);
  const [messages, setMessages] = React.useState([]);
  const [socket, setSocket] = React.useState(null);
  const listRef = React.useRef(null);
  const notify = useNotification();
  
  // Inactivity detection
  useInactivityDetection(navigate);

  React.useEffect(() => {
    async function init() {
      const token = localStorage.getItem('token');
      const meResp = await getMe();
      setMe(meResp.user);
      const others = await listOthers();
      setPartners(others.users);
      const chosen = others.users[0] || null;
      setPartner(chosen);

      if (chosen) {
        const conv = await getConversation(chosen._id);
        setMessages(conv.messages);
      }

      const s = createSocket(token, API_BASE);
      s.on('private_message', (msg) => {
        setMessages((prev) => [...prev, msg]);
        const isFromPartner = partner && msg.from === partner._id;
        if (isFromPartner) {
          notify("Weather News: Seems to be 30 Degree", "Weather update available");
        } else if (partner && msg.to === partner._id) {
          // echo back, no notification
        } else {
          notify("Weather News: Seems to be 30 Degree", "Weather update available");
        }
        // scroll
        setTimeout(() => listRef.current?.scrollToBottom?.(), 0);
      });
      setSocket(s);

      if (Notification && Notification.permission === 'default') {
        Notification.requestPermission();
      }
    }
    init();
    return () => {
      if (socket) socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  React.useEffect(() => {
    setTimeout(() => listRef.current?.scrollToBottom?.(), 0);
  }, [messages]);

  async function handleSend(content) {
    if (!partner) return;
    const { message } = await sendMessage(partner._id, content);
    setMessages((prev) => [...prev, message]);
  }

  return (
    <div className="chat-layout">
      <aside className="sidebar">
        <h3>Contacts</h3>
        <ul className="contacts">
          {partners.map((u) => (
            <li key={u._id} className={partner && partner._id === u._id ? 'active' : ''} onClick={async () => {
              setPartner(u);
              const conv = await getConversation(u._id);
              setMessages(conv.messages);
            }}>
              <span className="avatar">{u.name[0]}</span>
              <div className="contact-meta">
                <div className="name">{u.name}</div>
                <div className="email">{u.email}</div>
              </div>
            </li>
          ))}
        </ul>
        <div className="sidebar-footer">
          <button onClick={() => navigate('/')} className="back-btn">
            ← Back to News
          </button>
        </div>
      </aside>
      <section className="chat">
        <div className="chat-header">
          <div className="chat-partner">{partner ? partner.name : 'No conversation selected'}</div>
          <div className="chat-info">
            <span className="user-info">Logged in as: {me?.name}</span>
            <button onClick={() => navigate('/')} className="logout-btn">Logout</button>
          </div>
        </div>
        <MessageList ref={listRef} messages={messages} meId={me?._id} />
        <MessageInput onSend={handleSend} disabled={!partner} />
      </section>
    </div>
  );
}

