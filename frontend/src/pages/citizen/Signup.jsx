import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiRequest, saveSession } from '../../utils/api';
import '../../App.css';

function Signup() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState(''); const [loading, setLoading] = useState(false);
  function handleChange(event) { setFormData(previous => ({ ...previous, [event.target.name]: event.target.value })); }
  async function handleSubmit(event) {
    event.preventDefault(); setMessage('');
    if (formData.password !== formData.confirmPassword) return setMessage('Passwords do not match.');
    setLoading(true);
    try { const { name, email, password } = formData; const data = await apiRequest('/api/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }); saveSession(data); navigate('/citizen-dashboard'); }
    catch (error) { setMessage(error.message); } finally { setLoading(false); }
  }
  return <section className="auth-page"><div className="auth-card"><Link to="/" className="auth-brand">SamadhanSetu</Link><p className="auth-eyebrow">CITIZEN PORTAL</p><h1>Create Account</h1><p className="auth-description">Join your community and help solve local problems.</p><form onSubmit={handleSubmit} className="auth-form"><div className="form-group"><label htmlFor="signup-name">Full Name</label><input id="signup-name" name="name" autoComplete="name" value={formData.name} onChange={handleChange} required maxLength={100} /></div><div className="form-group"><label htmlFor="signup-email">Email Address</label><input id="signup-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={formData.email} onChange={handleChange} required /></div><div className="form-group"><label htmlFor="signup-password">Password</label><input id="signup-password" name="password" type="password" autoComplete="new-password" value={formData.password} onChange={handleChange} minLength={8} required /></div><div className="form-group"><label htmlFor="signup-confirm-password">Confirm Password</label><input id="signup-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" value={formData.confirmPassword} onChange={handleChange} minLength={8} required /></div><button type="submit" className="btn btn-primary auth-submit" disabled={loading}>{loading ? 'Creating account...' : 'Create Account'}</button>{message && <p className="form-message" role="alert">{message}</p>}</form><p className="auth-switch">Already have an account? <Link to="/login">Login</Link></p></div></section>;
}
export default Signup;
