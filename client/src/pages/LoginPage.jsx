import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      localStorage.setItem('token', res.data.accessToken);
      navigate('/');
    } catch (err) { 
      setError('Invalid email or password. Please try again.'); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container-split">
        
        {/* Left Side - Branding */}
        <div className="auth-banner">
          <h2>Welcome Back to the Library.</h2>
          <p>Log in to access your reading list, track your borrowed books, and reserve study spaces.</p>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-side">
          <h1>Log In</h1>
          <p className="auth-subtitle">Enter your credentials to access your account.</p>
          
          {error && (
            <div style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid #fca5a5' }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input 
                type="email" 
                required 
                placeholder="you@example.com" 
                onChange={e => setForm({...form, email: e.target.value})} 
                className="form-input" 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label">Password</label>
              <input 
                type="password" 
                required 
                placeholder="••••••••" 
                onChange={e => setForm({...form, password: e.target.value})} 
                className="form-input" 
              />
            </div>
            
            <button 
              type="submit" 
              className="btn btn-primary" 
              style={{ width: '100%', marginTop: '0.5rem', padding: '0.8rem' }}
              disabled={loading}
            >
              {loading ? 'Authenticating...' : 'Log In'}
            </button>
          </form>

          <p className="text-center mt-4 text-muted" style={{ fontSize: '0.9rem' }}>
            Don't have an account? <Link to="/register" style={{ fontWeight: '600', color: 'var(--primary)' }}>Create one now</Link>
          </p>
        </div>

      </div>
    </div>
  );
}