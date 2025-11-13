import React from 'react';

export default function SetupInstructions({ isOpen, onToggle }) {
  return (
    <div style={{
      backgroundColor: 'rgba(240, 249, 255, 1)',
      borderLeftWidth: '4px',
      borderLeftColor: 'rgba(59, 130, 246, 1)',
      padding: '1rem',
      marginBottom: '1.5rem',
      borderRadius: '0.5rem'
    }}>
      <button
        onClick={onToggle}
        style={{
          width: '100%',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0.5rem',
          borderRadius: '0.25rem',
          border: 'none',
          backgroundColor: 'transparent',
          cursor: 'pointer',
          transition: 'background-color 150ms'
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = 'rgba(191, 219, 254, 1)'}
        onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
      >
        <h3 style={{ fontWeight: '600', color: 'rgba(30, 58, 138, 1)' }}>
          Firebase Setup Instructions
        </h3>
        <span style={{
          transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          transition: 'transform 150ms'
        }}>
          ▼
        </span>
      </button>

      {isOpen && (
        <div style={{ marginTop: '1rem', color: 'rgba(30, 64, 175, 1)' }}>
          <p style={{ fontWeight: '600', marginBottom: '0.75rem' }}>Steps to get your Firebase config:</p>
          <ol style={{ listStyleType: 'decimal', listStylePosition: 'inside', paddingLeft: '0.5rem' }}>
            <li style={{ marginBottom: '0.5rem' }}>
              Go to{' '}
              <a
                href="https://console.firebase.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'underline', fontWeight: '600', color: 'rgba(59, 130, 246, 1)' }}
              >
                Firebase Console
              </a>
            </li>
            <li style={{ marginBottom: '0.5rem' }}>Create a new project or select an existing one</li>
            <li style={{ marginBottom: '0.5rem' }}>Navigate to <strong>Authentication → Sign-in method</strong></li>
            <li style={{ marginBottom: '0.5rem' }}>Enable <strong>Email/Password</strong> authentication</li>
            <li style={{ marginBottom: '0.5rem' }}>Go to <strong>Project Settings → Your apps → Web app</strong></li>
            <li style={{ marginBottom: '0.5rem' }}>Copy your Firebase configuration</li>
            <li style={{ marginBottom: '0.5rem' }}>Replace the config in <code>src/firebase.js</code> with your credentials</li>
          </ol>
          <p style={{
            fontWeight: '600',
            marginTop: '1rem',
            padding: '0.5rem',
            backgroundColor: 'rgba(254, 243, 192, 1)',
            borderRadius: '0.25rem',
            color: 'rgba(78, 65, 0, 1)'
          }}>
            ⚠️ Make sure to update the firebaseConfig object in src/firebase.js with your credentials!
          </p>
        </div>
      )}
    </div>
  );
}
