import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';

export default function SignupForm({ onSwitchToLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      setSuccess(true);

      // Redirect after 1 second
      setTimeout(() => {
        window.location.href = 'https://stock-ai-frontend-alpha.vercel.app/dashboard';
      }, 1000);
    } catch (error) {
      let errorMessage = 'An error occurred. Please try again.';

      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'This email is already registered. Please sign in instead.';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Please enter a valid email address.';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'Password is too weak. Please use a stronger password.';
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
          <p style={{ color: 'rgba(6, 78, 59, 1)', fontWeight: '600' }}>✓ Account created successfully!</p>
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
      background: 'linear-gradient(to right bottom, rgba(250, 245, 255, 1), rgba(252, 231, 243, 1))',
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
            Create Account
          </h2>
          <p style={{
            textAlign: 'center',
            fontSize: '0.875rem',
            color: 'rgba(75, 85, 99, 1)'
          }}>
            Join us and start your journey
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
                e.target.style.ringColor = 'rgba(168, 85, 247, 1)';
                e.target.style.borderColor = 'transparent';
              }}
              onBlur={(e) => {
                e.target.style.ringWidth = '0px';
                e.target.style.borderColor = 'rgba(209, 213, 219, 1)';
              }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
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
              placeholder="Create a password (min 6 characters)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={(e) => {
                e.target.style.ringWidth = '2px';
                e.target.style.ringColor = 'rgba(168, 85, 247, 1)';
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
              Confirm Password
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
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onFocus={(e) => {
                e.target.style.ringWidth = '2px';
                e.target.style.ringColor = 'rgba(168, 85, 247, 1)';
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
              backgroundColor: loading ? 'rgba(147, 51, 234, 0.5)' : 'rgba(147, 51, 234, 1)',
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
            onMouseEnter={(e) => !loading && (e.target.style.backgroundColor = 'rgba(126, 34, 206, 1)')}
            onMouseLeave={(e) => !loading && (e.target.style.backgroundColor = 'rgba(147, 51, 234, 1)')}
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
                Creating Account...
              </span>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
          <p style={{ color: 'rgba(75, 85, 99, 1)' }}>
            Already have an account?{' '}
            <button
              onClick={() => onSwitchToLogin()}
              style={{
                fontWeight: '600',
                color: 'rgba(147, 51, 234, 1)',
                cursor: 'pointer',
                border: 'none',
                backgroundColor: 'transparent',
                transition: 'color 150ms'
              }}
              onMouseEnter={(e) => e.target.style.color = 'rgba(126, 34, 206, 1)'}
              onMouseLeave={(e) => e.target.style.color = 'rgba(147, 51, 234, 1)'}
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
