'use client';

import api from '../lib/api';

export const useAuth = () => {
  // Check if we're in the browser before accessing localStorage
  const isBrowser = typeof window !== 'undefined';

  // Get user from localStorage
  const storedUser = isBrowser ? JSON.parse(localStorage.getItem('currentUser') || 'null') : null;

  const signIn = async ({ email, password }: { email: string; password: string }) => {
    if (!isBrowser) return { user: null, error: 'Browser environment required' };

    try {
      const response = await fetch('http://localhost:8000/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email,
          password,
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Login failed');
      }

      // Store the actual token from backend
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      localStorage.setItem('isLoggedIn', 'true');

      return { user: data.user, error: null };
    } catch (error: any) {
      return { user: null, error: error.message || 'Login failed' };
    }
  };

  const signOut = async () => {
    // Sign out implementation
    if (isBrowser) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('currentUser');
      localStorage.removeItem('isLoggedIn');
      window.location.href = '/signin';
    }
  };

  const signUp = async ({ email, password, name }: { email: string; password: string; name: string }) => {
    if (!isBrowser) return { user: null, error: 'Browser environment required' };

    try {
      const response = await fetch('http://localhost:8000/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          email,
          password,
          name: name || email.split('@')[0],
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Registration failed');
      }

      // Store the actual token from backend
      localStorage.setItem('access_token', data.access_token || '');
      localStorage.setItem('currentUser', JSON.stringify(data));
      localStorage.setItem('isLoggedIn', 'true');

      return { user: data, error: null };
    } catch (error: any) {
      return { user: null, error: error.message || 'Registration failed' };
    }
  };

  const signInWithGoogle = async (credential: string) => {
    if (!isBrowser) return { user: null, error: 'Browser environment required' };

    try {
      const response = await fetch('http://localhost:8000/auth/google-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
          token: credential,
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || 'Google login failed');
      }

      // Store the actual token from backend
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      localStorage.setItem('isLoggedIn', 'true');

      return { user: data.user, error: null };
    } catch (error: any) {
      return { user: null, error: error.message || 'Google login failed' };
    }
  };

  return {
    signIn,
    signOut,
    signUp,
    signInWithGoogle,
    user: storedUser,
    isAuthenticated: isBrowser && !!localStorage.getItem('isLoggedIn'),
    isLoading: false
  };
};