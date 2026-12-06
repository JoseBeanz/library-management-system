import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../lib/api';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/register', form);
      localStorage.setItem('token', res.data.accessToken);
      navigate('/');
    } catch (err) { 
      setError(err.response?.data?.message || 'Registration failed. Try a different email.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page-wrapper">
      <div className="auth-container-split">
        
        {/* Left Side - Branding */}
        <div className="auth-banner" style={{ background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}>
          <h2>Join the Community.</h2>
          <p>Create an account to start building your reading list, borrowing books, and booking study rooms.</p>
        </div>

        {/* Right Side - Form */}
        <div className="auth-form-side">
          <h1>Create an Account</h1>
          <p className="auth-subtitle">Fill in your details to get started.</p>
          
          {error && (
            <div style={{ color: 'var(--danger)', backgroundColor: 'var(--danger-bg)', padding: '0.75rem', borderRadius: 'var(--radius-md)', marginBottom: '1.5rem', fontSize: '0.875rem', border: '1px solid #fca5a5' }}>
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input 
                type="text" 
                required 
                placeholder="Jane Doe" 
                onChange={e => setForm({...form, name: e.target.value})} 
                className="form-input" 
              />
            </div>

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
                minLength={8}
                placeholder="Must be at least 8 characters" 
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
              {loading ? 'Creating Account...' : 'Register'}
            </button>
          </form>

          <p className="text-center mt-4 text-muted" style={{ fontSize: '0.9rem' }}>
            Already have an account? <Link to="/login" style={{ fontWeight: '600', color: 'var(--primary)' }}>Log in here</Link>
          </p>
        </div>

      </div>
    </div>
  );
}
