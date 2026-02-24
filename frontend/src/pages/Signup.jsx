// src/pages/SignUp.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import '../styles/Auth.css';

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

const getStrength = (pwd) => {
  if (!pwd) return { level: 0, label: '', color: '' };
  let s = 0;
  if (pwd.length >= 8) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[0-9]/.test(pwd)) s++;
  if (/[^A-Za-z0-9]/.test(pwd)) s++;
  if (s <= 1) return { level: 1, label: 'Weak', color: '#ef4444' };
  if (s === 2) return { level: 2, label: 'Fair', color: '#f59e0b' };
  if (s === 3) return { level: 3, label: 'Good', color: '#3b82f6' };
  return { level: 4, label: 'Strong', color: '#10b981' };
};

const SignUp = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', password: '', confirmPassword: '',
  });

  const handle = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (error) setError('');
  };

  const goStep2 = (e) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) {
      setError('Please fill in all required fields.');
      return;
    }
    setError('');
    setStep(2);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }

    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://localhost:5050/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `${form.firstName} ${form.lastName}`,
          email: form.email,
          phone: form.phone,
          password: form.password,
        }),
      });

      const data = await res.json();
      console.log('Register response:', data);

      if (!res.ok) {
        setError(data.message || 'Registration failed.');
        setLoading(false);
        return;
      }

      // Show success message briefly, then redirect to sign in
      setSuccess('Account created! Redirecting to sign in...');
      setLoading(false);

      setTimeout(() => {
        navigate('/signin');
      }, 1500);

    } catch (err) {
      console.error('Register error:', err);
      setError('Cannot connect to server. Please try again.');
      setLoading(false);
    }
  };

  const strength = getStrength(form.password);

  return (
    <div className="auth-page">

      {/* ── Left visual panel ── */}
      <div className="auth-visual">
        <img
          src="https://cdn.britannica.com/30/60330-050-6B08ED22/vatadage-structure-relic-Buddha-Sri-Lanka-Polonnaruwa.jpg"
          alt="Sri Lanka tea country"
          className="auth-visual-img"
        />
        <div className="auth-visual-overlay" />
        <div className="auth-visual-content">
          <div className="auth-logo" onClick={() => navigate('/')}>
            <span className="logo-plane">✈</span>
            TripCeylon
          </div>
          <div className="auth-visual-text">
            <h2>Start your journey<br />with us.</h2>
            <p>Join thousands of travellers exploring the Pearl of the Indian Ocean. Free account, instant access.</p>
            <div className="auth-perks">
              <div className="perk-item"><span className="perk-check">✓</span>Instant booking confirmations</div>
              <div className="perk-item"><span className="perk-check">✓</span>Exclusive member deals &amp; discounts</div>
              <div className="perk-item"><span className="perk-check">✓</span>Manage all your trips in one place</div>
              <div className="perk-item"><span className="perk-check">✓</span>24/7 local support team</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="auth-form-panel">
        <div className="auth-form-container">

          <div className="auth-form-header">
            <h1>Create Account</h1>
            <p>Already have an account? <Link to="/signin" className="auth-link">Sign in</Link></p>
          </div>

          {/* Step indicator */}
          <div className="step-indicator">
            <div className={`step-dot ${step >= 1 ? 'active' : ''}`}>
              {step > 1 ? '✓' : '1'}
            </div>
            <div className={`step-line ${step >= 2 ? 'active' : ''}`} />
            <div className={`step-dot ${step >= 2 ? 'active' : ''}`}>2</div>
            <div className="step-labels">
              <span>Your Info</span>
              <span>Security</span>
            </div>
          </div>

          {error && <div className="auth-error"><span>⚠</span>{error}</div>}
          {success && <div className="auth-success"><span>✓</span>{success}</div>}

          {/* ─ Step 1 ─ */}
          {step === 1 && (
            <form onSubmit={goStep2} className="auth-form">

              <div className="form-row-2">
                <div className="form-group">
                  <label>First Name</label>
                  <div className="input-wrap">
                    <span className="input-ico">👤</span>
                    <input type="text" name="firstName" placeholder="Kamal" value={form.firstName} onChange={handle} required />
                  </div>
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <div className="input-wrap">
                    <span className="input-ico">👤</span>
                    <input type="text" name="lastName" placeholder="Perera" value={form.lastName} onChange={handle} required />
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <div className="input-wrap">
                  <span className="input-ico">✉</span>
                  <input type="email" name="email" placeholder="you@example.com" value={form.email} onChange={handle} required autoComplete="email" />
                </div>
              </div>

              <div className="form-group">
                <label>Phone <span className="opt-tag">optional</span></label>
                <div className="input-wrap">
                  <span className="input-ico">📞</span>
                  <input type="tel" name="phone" placeholder="+94 77 123 4567" value={form.phone} onChange={handle} />
                </div>
              </div>

              <button type="submit" className="auth-submit-btn">
                Continue <span className="btn-arrow">→</span>
              </button>

            </form>
          )}

          {/* ─ Step 2 ─ */}
          {step === 2 && (
            <form onSubmit={submit} className="auth-form">

              <div className="form-group">
                <label>Create Password</label>
                <div className="input-wrap">
                  <span className="input-ico">🔒</span>
                  <input
                    type={showPwd ? 'text' : 'password'}
                    name="password"
                    placeholder="Minimum 6 characters"
                    value={form.password}
                    onChange={handle}
                    required
                  />
                  <button type="button" className="eye-btn" onClick={() => setShowPwd(v => !v)} tabIndex={-1}>
                    {showPwd ? '🙈' : '👁'}
                  </button>
                </div>
                {form.password && (
                  <div className="pwd-strength">
                    <div className="strength-bars">
                      {[1,2,3,4].map(i => (
                        <div key={i} className="s-bar" style={{ background: i <= strength.level ? strength.color : '#e5e7eb' }} />
                      ))}
                    </div>
                    <span style={{ color: strength.color, fontSize: 12, fontWeight: 600 }}>{strength.label}</span>
                  </div>
                )}
              </div>

              <div className="form-group">
                <label>Confirm Password</label>
                <div className="input-wrap">
                  <span className="input-ico">🔒</span>
                  <input
                    type={showPwd ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handle}
                    required
                  />
                  {form.confirmPassword && (
                    <span style={{ position:'absolute', right:12, fontSize:14 }}>
                      {form.password === form.confirmPassword ? '✅' : '❌'}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input type="checkbox" required />
                  <span>I agree to the <a href="/terms" className="auth-link">Terms of Service</a> and <a href="/privacy" className="auth-link">Privacy Policy</a></span>
                </label>
              </div>

              <div className="step2-actions">
                <button type="button" className="back-btn" onClick={() => setStep(1)}>← Back</button>
                <button type="submit" className={`auth-submit-btn grow ${loading ? 'is-loading' : ''}`} disabled={loading}>
                  {loading ? <span className="btn-spinner" /> : <>Create Account <span className="btn-arrow">→</span></>}
                </button>
              </div>

            </form>
          )}

          <div className="auth-divider"><span>or sign up with</span></div>

          <div className="social-btns">
            <button className="social-btn"><GoogleIcon /> Google</button>
            <button className="social-btn"><FacebookIcon /> Facebook</button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default SignUp;