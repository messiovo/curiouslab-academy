// src/components/AccountStep.jsx
// "Create your parent account" box, used before forms that need an account (e.g. Join the Science Club).
// Google sign-in or email + password. Calls nothing else: once signed in, the page re-renders.

import React, { useState } from 'react';
import { Loader } from 'lucide-react';
import FormField from './FormField';
import { signInWithGoogle, signInWithEmail, signUpWithEmail } from '../auth/authService';

const GoogleIcon = () => (
  <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
    <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
    <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
  </svg>
);

const AccountStep = ({ title = 'First, create your parent account', note }) => {
  const [mode, setMode] = useState('signup'); // 'signup' | 'login'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const run = async (fn) => {
    setBusy(true);
    setError('');
    try {
      await fn();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password) return setError('Enter your email and a password.');
    run(() => (mode === 'signup' ? signUpWithEmail(email.trim(), password) : signInWithEmail(email.trim(), password)));
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <span className="text-xs font-extrabold tracking-[0.12em] text-brand dark:text-primary">STEP 1 OF 2</span>
        <h2 className="mt-1 font-display text-2xl font-extrabold">{mode === 'signup' ? title : 'Log in to your account'}</h2>
        <p className="mt-1 text-muted">
          {note || "Your account is where your child's Science Playground or Virtual Lab unlocks, and where you see your membership."}
        </p>
      </div>

      <button
        type="button"
        onClick={() => run(signInWithGoogle)}
        disabled={busy}
        className="flex items-center justify-center gap-3 rounded-full border-2 border-line bg-white py-3.5 font-bold text-ink transition hover:border-brand disabled:opacity-60"
      >
        <GoogleIcon /> Continue with Google
      </button>

      <div className="flex items-center gap-3 text-sm text-muted">
        <span className="h-px flex-1 bg-line" /> or use email <span className="h-px flex-1 bg-line" />
      </div>

      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <FormField id="acc-email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        <FormField
          id="acc-password"
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={mode === 'signup' ? 'At least 6 characters' : ''}
          autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
        />
        {error && <p role="alert" className="rounded-xl bg-[#FDECEA] px-4 py-3 text-sm font-semibold text-[#C0392B]">{error}</p>}
        <button
          type="submit"
          disabled={busy}
          className="flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 font-extrabold text-white transition hover:opacity-90 disabled:opacity-60 dark:bg-brand"
        >
          {busy && <Loader className="animate-spin" size={18} aria-hidden="true" />}
          {mode === 'signup' ? 'Create account and continue' : 'Log in and continue'}
        </button>
      </form>

      <p className="text-center text-sm text-muted">
        {mode === 'signup' ? 'Already have an account? ' : 'New here? '}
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
    </div>
  );
};

export default AccountStep;
