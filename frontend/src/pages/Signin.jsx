import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';
import { useAuth } from '../context/AuthContext';

const GoogleIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18">
    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18">
    <path fill="#1877F2" d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5050/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      // Debug: see exactly what your backend returns
      console.log('Login response status:', res.status);
      console.log('Login response data:', data);

      if (!res.ok) {
        setError(data.message || 'Invalid email or password.');
        setLoading(false);
        return;
      }

      // Validate the response has what we need
      if (!data.token) {
        setError('Login failed: no token received from server.');
        setLoading(false);
        return;
      }

      login(data);
      setLoading(false);

      // Role-based redirect
      if (data?.user?.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Cannot connect to server. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">

      {/* ── Left visual panel ── */}
      <div className="auth-visual">
        <img
          src="https://www.experiencetravelgroup.com/wp-content/smush-webp/2025/09/weligama-beach-scaled.jpg.webp"
          alt="Sri Lanka"
          className="auth-visual-img"
        />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-logo" onClick={() => navigate('/')}>
            <span className="logo-plane">✈</span>
            TripCeylon
          </div>
          <div className="auth-visual-text">
            <h2>Welcome back,<br />explorer.</h2>
            <p>Your next Sri Lankan adventure is waiting. Sign in to manage your bookings and discover new destinations.</p>
            <div className="auth-stats">
              <div className="stat-item">
                <span className="stat-num">500+</span>
                <span className="stat-lbl">Destinations</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">50K+</span>
                <span className="stat-lbl">Travellers</span>
              </div>
              <div className="stat-divider" />
              <div className="stat-item">
                <span className="stat-num">4.9 ★</span>
                <span className="stat-lbl">Avg Rating</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="auth-form-panel">
        <div className="auth-form-container">

          <div className="auth-form-header">
            <h1>Sign In</h1>
            <p>Don't have an account? <Link to="/signup" className="auth-link">Create one free</Link></p>
          </div>

          {error && <div className="auth-error"><span>⚠</span>{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">

            <div className="form-group">
              <label>Email Address</label>
              <div className="input-wrap">
                <span className="input-ico">✉</span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label>
                Password
                <Link to="/forgot-password" className="auth-link forgot-link">Forgot password?</Link>
              </label>
              <div className="input-wrap">
                <span className="input-ico">🔒</span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  autoComplete="current-password"
                />
                <button type="button" className="eye-btn" onClick={() => setShowPassword(v => !v)} tabIndex={-1}>
                  {showPassword ? '🙈' : '👁'}
                </button>
              </div>
            </div>

            <button type="submit" className={`auth-submit-btn ${loading ? 'is-loading' : ''}`} disabled={loading}>
              {loading ? <span className="btn-spinner" /> : <>Sign In <span className="btn-arrow">→</span></>}
            </button>

          </form>

          <div className="auth-divider"><span>or continue with</span></div>

          <div className="social-btns">
            <button className="social-btn"><GoogleIcon /> Google</button>
            <button className="social-btn"><FacebookIcon /> Facebook</button>
          </div>

          <p className="auth-terms">
            By signing in you agree to our <a href="/terms" className="auth-link">Terms</a> &amp; <a href="/privacy" className="auth-link">Privacy Policy</a>
          </p>

        </div>
      </div>
    </div>
  );
};

export default SignIn;