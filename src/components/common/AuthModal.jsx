import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStore } from '../../context/StoreContext';
import { X, Lock, Mail, User, Phone, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function AuthModal() {
  const { isAuthModalOpen, setIsAuthModalOpen, authModalMode, setAuthModalMode, login, register } = useAuth();
  const { addToast, navigate } = useStore();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isAdminLogin, setIsAdminLogin] = useState(false);

  if (!isAuthModalOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authModalMode === 'login') {
      const res = login(email, password);
      if (res.success) {
        addToast(`Welcome back, ${res.user.name}! 🥔`, 'success');
        setIsAuthModalOpen(false);
        if (res.role === 'admin') {
          navigate('/admin');
        }
      }
    } else if (authModalMode === 'register') {
      if (!name || !email) {
        addToast('Please fill in your name and email', 'error');
        return;
      }
      const res = register(name, email, phone, password);
      if (res.success) {
        addToast('Account created successfully! Enjoy fresh snacking.', 'success');
        setIsAuthModalOpen(false);
      }
    } else if (authModalMode === 'forgot') {
      addToast('Password reset link sent to your registered email.', 'info');
      setAuthModalMode('login');
    }
  };

  const fillAdminCredentials = () => {
    setEmail('admin@crispcraft.com');
    setPassword('admin123');
  };

  const fillDemoCustomer = () => {
    setEmail('aditya.verma@example.com');
    setPassword('crunch123');
  };

  return (
    <div className="modal-overlay" onClick={() => setIsAuthModalOpen(false)}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '460px', padding: '32px' }}>
        <button
          onClick={() => setIsAuthModalOpen(false)}
          className="btn-icon"
          style={{ position: 'absolute', top: 16, right: 16, background: '#f5f5f4' }}
          aria-label="Close authentication modal"
        >
          <X size={18} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '2rem' }}>🥔</span>
          <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginTop: '8px' }}>
            {authModalMode === 'login' ? 'Welcome to CrispCraft' : authModalMode === 'register' ? 'Create Your Crunch Account' : 'Reset Password'}
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {authModalMode === 'login' ? 'Sign in to access your orders, wishlist and VIP offers.' : authModalMode === 'register' ? 'Join 50,000+ chip enthusiasts & get 10% off your first box.' : 'Enter your email to receive recovery instructions.'}
          </p>
        </div>

        {/* Quick Demo Pre-fill helpers for instant testing */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', background: '#fcfaf6', padding: '10px', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border-medium)' }}>
          <button
            type="button"
            onClick={fillDemoCustomer}
            style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--accent-dark)', background: '#fff', border: '1px solid var(--border-medium)', padding: '4px 8px', borderRadius: '4px' }}
          >
            Fill Demo Customer
          </button>
          <button
            type="button"
            onClick={fillAdminCredentials}
            style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--accent-paprika)', background: '#fff', border: '1px solid var(--border-medium)', padding: '4px 8px', borderRadius: '4px' }}
          >
            Fill Admin Access
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {authModalMode === 'register' && (
            <>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    required
                    className="form-input"
                    placeholder="Aditya Verma"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                  />
                  <User size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Phone Number</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="tel"
                    className="form-input"
                    placeholder="+91 98765 43210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{ paddingLeft: '40px' }}
                  />
                  <Phone size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
                </div>
              </div>
            </>
          )}

          <div className="form-group">
            <label className="form-label">Email Address</label>
            <div style={{ position: 'relative' }}>
              <input
                type="email"
                required
                className="form-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '40px' }}
              />
              <Mail size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
            </div>
          </div>

          {authModalMode !== 'forgot' && (
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Password</label>
                {authModalMode === 'login' && (
                  <button
                    type="button"
                    onClick={() => setAuthModalMode('forgot')}
                    style={{ fontSize: '0.78rem', color: 'var(--accent-gold-dark)', fontWeight: 600 }}
                  >
                    Forgot Password?
                  </button>
                )}
              </div>
              <div style={{ position: 'relative' }}>
                <input
                  type="password"
                  required
                  className="form-input"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{ paddingLeft: '40px' }}
                />
                <Lock size={18} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: '#9ca3af' }} />
              </div>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '12px', padding: '14px' }}>
            {authModalMode === 'login' ? 'Sign In to Store' : authModalMode === 'register' ? 'Create Account' : 'Send Recovery Link'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          {authModalMode === 'login' ? (
            <div>
              Don't have an account yet?{' '}
              <button
                type="button"
                onClick={() => setAuthModalMode('register')}
                style={{ color: 'var(--accent-gold-dark)', fontWeight: 700 }}
              >
                Sign Up Free
              </button>
            </div>
          ) : (
            <div>
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => setAuthModalMode('login')}
                style={{ color: 'var(--accent-gold-dark)', fontWeight: 700 }}
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
