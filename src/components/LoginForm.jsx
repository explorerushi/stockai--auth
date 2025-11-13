import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function LoginForm({ onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      setSuccess(true);

      // Redirect after 1 second
      setTimeout(() => {
        window.location.href = 'https://stock-ai-frontend-alpha.vercel.app/dashboard';
      }, 1000);
    } catch (error) {
      let errorMessage = 'An error occurred. Please try again.';

      if (error.code === 'auth/user-not-found') {
        errorMessage = 'User not found. Please sign up first.';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Invalid email or password.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.';
      } else if (error.code === 'auth/user-disabled') {
        errorMessage = 'This account has been disabled.';
      }

      setError(errorMessage);
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ textAlign: 'center' }}>
        <div style={{
          backgroundColor: 'rgba(240, 253, 250, 1)',
          border: '1px solid rgba(187, 247, 208, 1)',
          borderRadius: '0.5rem',
          padding: '1rem'
        }}>
          <p style={{ color: 'rgba(6, 78, 59, 1)', fontWeight: '600' }}>✓ Authentication successful!</p>
          <p style={{ color: 'rgba(4, 120, 87, 1)', fontSize: '0.875rem', marginTop: '0.5rem' }}>
            Redirecting to your dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to right bottom, rgba(240, 249, 255, 1), rgba(224, 231, 255, 1))',
      padding: '1rem'
    }}>
      <div style={{
        maxWidth: '28rem',
        width: '100%',
        backgroundColor: 'white',
        borderRadius: '1rem',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        padding: '2rem'
      }}>
        <div>
          <h2 style={{
            textAlign: 'center',
            fontSize: '2.25rem',
            fontWeight: 'bold',
            color: 'rgba(17, 24, 39, 1)',
            marginBottom: '0.5rem'
          }}>
            Welcome Back
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'rgba(75, 85, 99, 1)'
          }}>
            Sign in to your account to continue
          </p>
        </div>

        <form style={{ marginTop: '2rem' }} onSubmit={handleSubmit}>
          {error && (
            <div style={{
              borderRadius: '0.5rem',
              backgroundColor: 'rgba(254, 242, 242, 1)',
              border: '1px solid rgba(254, 202, 202, 1)',
              padding: '1rem',
              marginBottom: '1.5rem',
              display: 'flex'
            }}>
              <span style={{ color: 'rgba(220, 38, 38, 1)', marginRight: '0.75rem' }}>✕</span>
              <p style={{ fontSize: '0.875rem', fontWeight: '500', color: 'rgba(153, 27, 27, 1)' }}>
                {error}
              </p>
            </div>
          )}

          <div style={{ marginBottom: '1rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'rgba(55, 65, 81, 1)',
              marginBottom: '0.5rem'
            }}>
              Email address
            </label>
            <input
              type="email"
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid rgba(209, 213, 219, 1)',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                transition: 'all 150ms',
                outline: 'none'
              }}
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={(e) => {
                e.target.style.ringWidth = '2px';
                e.target.style.ringColor = 'rgba(99, 102, 241, 1)';
                e.target.style.borderColor = 'transparent';
              }}
              onBlur={(e) => {
                e.target.style.ringWidth = '0px';
                e.target.style.borderColor = 'rgba(209, 213, 219, 1)';
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              fontSize: '0.875rem',
              fontWeight: '500',
              color: 'rgba(55, 65, 81, 1)',
              marginBottom: '0.5rem'
            }}>
              Password
            </label>
            <input
              type="password"
              required
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid rgba(209, 213, 219, 1)',
                borderRadius: '0.5rem',
                fontSize: '1rem',
                transition: 'all 150ms',
                outline: 'none'
              }}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={(e) => {
                e.target.style.ringWidth = '2px';
                e.target.style.ringColor = 'rgba(99, 102, 241, 1)';
                e.target.style.borderColor = 'transparent';
              }}
              onBlur={(e) => {
                e.target.style.ringWidth = '0px';
                e.target.style.borderColor = 'rgba(209, 213, 219, 1)';
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              width: '100%',
              padding: '0.75rem',
              color: 'white',
              fontWeight: '600',
              backgroundColor: loading ? 'rgba(79, 70, 229, 0.5)' : 'rgba(79, 70, 229, 1)',
              borderRadius: '0.5rem',
              border: 'none',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 150ms',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: loading ? 0.5 : 1
            }}
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = 'rgba(67, 56, 202, 1)')}
            onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = 'rgba(79, 70, 229, 1)')}
          >
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center' }}>
                <svg
                  style={{ animation: 'spin 1s linear infinite', width: '1.25rem', height: '1.25rem', marginRight: '0.75rem' }}
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" opacity="0.25"></circle>
                  <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" opacity="0.75"></path>
                </svg>
                Signing In...
              </span>
            ) : (
              'Sign In'
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p style={{ color: 'rgba(75, 85, 99, 1)' }}>
            Don't have an account?{' '}
            <button
              onClick={() => onSwitchToSignup()}
              style={{
                fontWeight: '600',
                color: 'rgba(79, 70, 229, 1)',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: 'transparent',
                transition: 'color 150ms'
              }}
              onMouseEnter={(e) => e.target.style.color = 'rgba(67, 56, 202, 1)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(79, 70, 229, 1)'}
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
