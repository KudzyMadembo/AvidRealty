import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { isAdminEnabled, isAuthenticated, login } from '../../lib/adminAuth';

export default function AdminLogin() {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  if (!isAdminEnabled()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
        <div className="max-w-md rounded-2xl border border-white/10 bg-navy-900 p-8 text-center text-white">
          <h1 className="font-serif text-2xl">Admin not configured</h1>
          <p className="mt-3 text-sm text-white/60">
            Add <code className="text-gold-400">VITE_ADMIN_PASSWORD</code> to <code className="text-gold-400">website/.env</code> and restart the dev server.
          </p>
        </div>
      </div>
    );
  }

  if (isAuthenticated()) {
    navigate('/admin', { replace: true });
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(password)) navigate('/admin');
    else setError('Incorrect password');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 px-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-2xl border border-white/10 bg-white p-8 shadow-2xl">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold-400/15">
          <Lock className="h-6 w-6 text-gold-500" />
        </div>
        <h1 className="mt-6 text-center font-serif text-2xl text-navy-900">Content Admin</h1>
        <p className="mt-2 text-center text-sm text-navy-800/60">Sign in to publish news and blog posts</p>
        <label className="mt-8 block text-sm font-medium text-navy-900">
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(''); }}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 text-navy-900 outline-none focus:border-gold-400 focus:ring-2 focus:ring-gold-400/20"
            autoFocus
          />
        </label>
        {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="mt-6 w-full rounded-full bg-navy-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
        >
          Sign in
        </button>
      </form>
    </div>
  );
}
