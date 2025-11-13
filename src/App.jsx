import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';
import LoginForm from './components/LoginForm';
import SignupForm from './components/SignupForm';
import SetupInstructions from './components/SetupInstructions';
import './index.css';

export default function App() {
  const [view, setView] = useState('login');
  const [showSetup, setShowSetup] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Listen to auth state changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: 'rgba(17, 24, 39, 1)' }}>
      {/* Setup Instructions */}
      {!user && (
        <div style={{ padding: '1rem', maxWidth: '56rem', marginLeft: 'auto', marginRight: 'auto', marginTop: '1rem' }}>
          <SetupInstructions isOpen={showSetup} onToggle={() => setShowSetup(!showSetup)} />
        </div>
      )}

      {/* Main Content */}
      {view === 'login' ? (
        <LoginForm onSwitchToSignup={() => setView('signup')} />
      ) : (
        <SignupForm onSwitchToLogin={() => setView('login')} />
      )}
    </div>
  );
}
