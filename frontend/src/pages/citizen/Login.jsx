import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, saveSession } from '../../utils/api';
import '../../App.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  async function handleSubmit(event) {
    event.preventDefault(); setMessage(''); setLoading(true);
    try { const data = await apiRequest('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); saveSession(data); navigate('/citizen-dashboard'); }
    catch (error) { setMessage(error.message); } finally { setLoading(false); }
  }
  return <section className="auth-page"><div className="auth-card"><Link to="/" className="auth-brand">SamadhanSetu</Link><p className="auth-eyebrow">CITIZEN PORTAL</p><h1>Welcome Back</h1><p className="auth-description">Login to track your reports and community problems.</p><form onSubmit={handleSubmit} className="auth-form"><div className="form-group"><label htmlFor="login-email">Email Address</label><input id="login-email" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} required /></div><div className="form-group"><label htmlFor="login-password">Password</label><input id="login-password" type="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={e => setPassword(e.target.value)} required /></div><button type="submit" className="btn btn-primary auth-submit" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</button>{message && <p className="form-message" role="alert">{message}</p>}</form><p className="auth-switch">Don't have an account? <Link to="/signup">Create account</Link></p></div></section>;
}
export default Login;
