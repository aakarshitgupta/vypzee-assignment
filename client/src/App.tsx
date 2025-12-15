import { useEffect, useState } from 'react';
import './App.css';
import { useAuth } from './hooks/useAuth';
import AuthForm from './components/AuthForm';
import Dashboard from './pages/Dashboard';

function App() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const { token, user, login, signup, logout, authLoading, authError, clearAuthError } = useAuth();

  useEffect(() => {
    clearAuthError();
  }, [mode, clearAuthError]);

  const handleAuthSubmit = async (email: string, password: string) => {
    if (mode === 'login') {
      await login(email, password);
    } else {
      await signup(email, password);
    }
  };

  if (token) {
    return (
      <div className="page">
        <header className="header">
          <div>
            <p className="eyebrow">Shopping List</p>
            <h1>Welcome back{user?.email ? `, ${user.email}` : ''}</h1>
          </div>
          <button className="ghost" onClick={logout}>
            Logout
          </button>
        </header>
        <Dashboard token={token} />
      </div>
    );
  }

  return (
    <div className="page auth">
      <div className="card">
        <p className="eyebrow">Shopping List</p>
        <h1>{mode === 'login' ? 'Login' : 'Create account'}</h1>
        <p className="muted">Manage your items anywhere, anytime.</p>
        <AuthForm
          mode={mode}
          loading={authLoading}
          error={authError}
          onSubmit={handleAuthSubmit}
        />
        <p className="muted switch">
          {mode === 'login' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button className="link" onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}>
            {mode === 'login' ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
}

export default App;
