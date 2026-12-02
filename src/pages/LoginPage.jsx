// src/pages/LoginPage.jsx
// Log in / create an account (route: /login).
// Uses your existing src/auth/authService.js (Google + email and password).
// After logging in, it goes back to the page in ?next=, e.g. /login?next=/admin

import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Loader } from 'lucide-react';
import FormField from '../components/FormField';
import { signInWithGoogle, signInWithEmail, signUpWithEmail, logout } from '../auth/authService';
import { LINKS } from '../data/siteLinks';

// Only allow going back to pages on this site
const safeNext = (next) => (next && next.startsWith('/') && !next.startsWith('//') ? next : '/');

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const LoginPage = ({ user }) => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const next = safeNext(params.get('next'));

  const [mode, setMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const done = () => navigate(next, { replace: true });

  const withGoogle = async () => {
    setBusy(true);
    setError('');
    try {
      await signInWithGoogle();
      done();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const withEmail = async (e) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      setError('Enter your email and password.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      if (mode === 'signup') await signUpWithEmail(email.trim(), password);
      else await signInWithEmail(email.trim(), password);
      done();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  // Already logged in
  if (user) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-soft px-6 py-16 font-sans text-text dark:bg-deep">
        <div className="flex w-full max-w-md flex-col gap-4 rounded-[28px] bg-card-bg p-8 text-center">
          <h1 className="font-display text-3xl font-extrabold">You're logged in</h1>
          <p className="text-muted">
            Signed in as <strong className="text-text">{user.email || user.displayName}</strong>
          </p>
          <button
            type="button"
            onClick={done}
            className="rounded-full bg-brand py-3.5 font-extrabold text-white"
          >
            Continue
          </button>
          <button
            type="button"
            onClick={async () => {
              await logout();
              navigate('/', { replace: true });
            }}
            className="font-bold text-brand underline dark:text-primary"
          >
            Log out
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-soft px-6 py-16 font-sans text-text dark:bg-deep">
      <div className="flex w-full max-w-md flex-col gap-5 rounded-[28px] bg-card-bg p-8">
        <div className="text-center">
          <h1 className="font-display text-4xl font-extrabold">{mode === 'signup' ? 'Create an account' : 'Welcome back'}</h1>
          <p className="mt-1.5 text-muted">
            {mode === 'signup' ? 'Sign up to save progress and use member features.' : 'Log in to your CuriousLab account.'}
          </p>
        </div>

        <button
          type="button"
          onClick={withGoogle}
          disabled={busy}
          className="flex items-center justify-center gap-3 rounded-full border-2 border-line bg-white py-3.5 font-bold text-ink transition hover:border-brand disabled:opacity-60"
        >
          <GoogleIcon /> Continue with Google
        </button>

        <div className="flex items-center gap-3 text-sm text-muted">
          <span className="h-px flex-1 bg-line" /> or use email <span className="h-px flex-1 bg-line" />
        </div>

        <form onSubmit={withEmail} noValidate className="flex flex-col gap-4">
          <FormField id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
          <FormField
            id="password"
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
            placeholder={mode === 'signup' ? 'At least 6 characters' : ''}
          />

          {error && (
            <p role="alert" className="rounded-xl bg-[#FDECEA] px-4 py-3 text-sm font-semibold text-[#C0392B]">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="flex items-center justify-center gap-2 rounded-full bg-brand py-3.5 font-extrabold text-white transition hover:brightness-110 disabled:opacity-60"
          >
            {busy && <Loader className="animate-spin" size={18} aria-hidden="true" />}
            {mode === 'signup' ? 'Create account' : 'Log in'}
          </button>
        </form>

        <p className="text-center text-sm text-muted">
          {mode === 'signup' ? 'Already have an account? ' : 'New to CuriousLab? '}
          <button
            type="button"
            onClick={() => {
              setMode(mode === 'signup' ? 'login' : 'signup');
              setError('');
            }}
            className="font-bold text-brand underline dark:text-primary"
          >
            {mode === 'signup' ? 'Log in' : 'Create an account'}
          </button>
        </p>
        <p className="text-center text-xs text-muted">
          By continuing you agree to our <Link to={LINKS.terms} className="underline">Terms</Link> and{' '}
          <Link to={LINKS.privacy} className="underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
