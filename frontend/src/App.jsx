import React from 'react';
import { Routes, Route, Navigate, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Chat from './pages/Chat.jsx';

function useAuthToken() {
  const [token, setToken] = React.useState(() => localStorage.getItem('token'));
  React.useEffect(() => {
    const handler = () => setToken(localStorage.getItem('token')); // update if someone else changes
    window.addEventListener('storage', handler);
    return () => window.removeEventListener('storage', handler);
  }, []);
  return token;
}

function PrivateRoute({ children }) {
  const token = useAuthToken();
  if (!token) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <Link to="/" className="brand">Local Messenger</Link>
        <nav>
          <Link to="/chat">Chat</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
        </nav>
      </header>
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/chat"
            element={
              <PrivateRoute>
                <Chat />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

