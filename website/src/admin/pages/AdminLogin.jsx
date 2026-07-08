import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import {
  ADMIN_ACCOUNTS,
  ensureCredentials,
  isAdminEnabled,
  isAuthenticated,
  login,
} from '../../lib/adminAuth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [username, setUsername] = useState('admin');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    ensureCredentials().finally(() => setReady(true));
  }, []);

  if (!isAdminEnabled()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
        <div className="max-w-md rounded-2xl border border-white/10 bg-navy-900 p-8 text-center text-white">
          <h1 className="font-serif text-2xl">Admin not configured</h1>
          <p className="mt-3 text-sm text-white/60">
            Add <code className="text-gold-400">VITE_ADMIN_PASSWORD</code> and{' '}
            <code className="text-gold-400">VITE_CRAIG_PASSWORD</code> to{' '}
            <code className="text-gold-400">website/.env</code>, then restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  if (ready && isAuthenticated()) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      const result = await login(username, password);
      if (result.ok) navigate('/admin');
      else setError(result.error ?? 'Sign-in failed');
    } catch {
      setError('Sign-in failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-white/10 bg-white p-8 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-400/15">
          <Lock className="h-6 w-6 text-gold-500" />
        </div>
        <h1 className="mt-6 text-center font-serif text-2xl text-navy-900">Content Admin</h1>
        <p className="mt-2 text-center text-sm text-navy-800/60">Sign in as Admin or Craig to publish content</p>

        <fieldset className="mt-8">
          <legend className="text-sm font-medium text-navy-900">Account</legend>
          <div className="mt-3 grid grid-cols-2 gap-2">
            {ADMIN_ACCOUNTS.map((account) => (
              <button
                key={account.id}
                type="button"
                onClick={() => { setUsername(account.id); setError(''); }}
                className={`rounded-xl border px-4 py-3 text-sm font-semibold transition-colors ${
                  username === account.id
                    ? 'border-navy-900 bg-navy-900 text-white'
                    : 'border-navy-900/15 text-navy-900 hover:bg-cream-50'
                }`}
              >
                {account.displayName}
              </button>
            ))}
          </div>
        </fieldset>

        <label className="mt-5 block text-sm font-medium text-navy-900">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 text-navy-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20"
            autoFocus
            autoComplete="current-password"
          />
        </label>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          disabled={busy || !ready}
          className="mt-6 w-full rounded-full bg-navy-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800 disabled:opacity-60"
        >
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
        <p className="mt-4 text-center text-xs text-navy-800/45">
          Passwords are verified with salted PBKDF2 encryption. Change yours anytime in Settings.
        </p>
      </form>
    </div>
  );
}
