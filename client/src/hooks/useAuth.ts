import { useCallback, useEffect, useState } from 'react';
import { authService } from '../services/api';
import type { User } from '../types';

type AuthError = string | null;

export function useAuth() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState<User | null>(() => {
    const raw = localStorage.getItem('user');
    return raw ? (JSON.parse(raw) as User) : null;
  });
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<AuthError>(null);

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('user');
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await authService.login(email, password);
      setToken(res.token);
      setUser(res.user);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Login failed';
      setAuthError(message);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const signup = useCallback(async (email: string, password: string) => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      const res = await authService.signup(email, password);
      setToken(res.token);
      setUser(res.user);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Signup failed';
      setAuthError(message);
    } finally {
      setAuthLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setToken('');
    setUser(null);
  }, []);

  const clearAuthError = useCallback(() => setAuthError(null), []);

  return { token, user, login, signup, logout, authLoading, authError, clearAuthError };
}

