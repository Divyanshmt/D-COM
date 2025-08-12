import React from 'react';
import { useNavigate } from 'react-router-dom';
import { register } from '../api/auth.js';

export default function Register() {
  const navigate = useNavigate();
  const [name, setName] = React.useState('Alice');
  const [email, setEmail] = React.useState('alice@example.com');
  const [password, setPassword] = React.useState('Test1234!');
  const [error, setError] = React.useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      const { token } = await register(name, email, password);
      localStorage.setItem('token', token);
      navigate('/chat');
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  }

  return (
    <div className="card">
      <h2>Register</h2>
      {error && <div className="error">{error}</div>}
      <form onSubmit={handleSubmit} className="form">
        <label>Name<input value={name} onChange={(e) => setName(e.target.value)} required /></label>
        <label>Email<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required /></label>
        <label>Password<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required /></label>
        <button className="primary" type="submit">Create account</button>
      </form>
    </div>
  );
}

