import { useState } from 'react';
import { CheckCircle, Key, Lock, ShieldCheck } from 'lucide-react';
import {
  changePassword,
  getGithubToken,
  getSessionUser,
  hasGithubToken,
  setGithubToken,
} from '../../lib/adminAuth';
import { verifyGithubToken } from '../../lib/github';

export default function AdminSettings() {
  const user = getSessionUser();
  const [token, setToken] = useState(getGithubToken());
  const [status, setStatus] = useState('');
  const [userLogin, setGithubUser] = useState(null);
  const [testing, setTesting] = useState(false);

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwStatus, setPwStatus] = useState('');
  const [pwBusy, setPwBusy] = useState(false);

  const handleSave = async () => {
    setTesting(true);
    setStatus('');
    try {
      const profile = await verifyGithubToken(token);
      setGithubToken(token);
      setGithubUser(profile.login);
      setStatus('Token saved. You can now publish content.');
    } catch {
      setStatus('Invalid token. Check that it has repo access to KudzyMadembo/AvidRealty.');
      setGithubUser(null);
    } finally {
      setTesting(false);
    }
  };

  const handleClear = () => {
    setToken('');
    setGithubToken('');
    setGithubUser(null);
    setStatus('Token removed.');
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwStatus('');
    if (newPassword !== confirmPassword) {
      setPwStatus('New passwords do not match.');
      return;
    }
    setPwBusy(true);
    try {
      const result = await changePassword(currentPassword, newPassword);
      if (result.ok) {
        setPwStatus('Password updated. Your new password is stored as an encrypted hash on this browser.');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        setPwStatus(result.error ?? 'Could not change password.');
      }
    } catch {
      setPwStatus('Could not change password. Try again.');
    } finally {
      setPwBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="font-serif text-3xl text-navy-900">Settings</h1>
      <p className="mt-2 text-sm text-navy-800/60">
        Manage your account password and GitHub publishing access.
        {user ? ` Signed in as ${user.displayName}.` : ''}
      </p>

      <form
        onSubmit={handleChangePassword}
        className="mt-8 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/5">
            <Lock className="h-5 w-5 text-navy-900" />
          </div>
          <div>
            <h2 className="font-medium text-navy-900">Change password</h2>
            <p className="text-xs text-navy-800/50">
              For {user?.displayName ?? 'your account'} — saved as a salted PBKDF2 hash (never plaintext)
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <label className="block text-sm font-medium text-navy-900">
            Current password
            <input
              type="password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
              autoComplete="current-password"
              required
            />
          </label>
          <label className="block text-sm font-medium text-navy-900">
            New password
            <input
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <label className="block text-sm font-medium text-navy-900">
            Confirm new password
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
        </div>

        {pwStatus && (
          <p className={`mt-4 text-sm ${pwStatus.includes('updated') ? 'text-green-700' : 'text-red-600'}`}>
            {pwStatus}
          </p>
        )}

        <button
          type="submit"
          disabled={pwBusy}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
        >
          <ShieldCheck className="h-4 w-4" />
          {pwBusy ? 'Updating…' : 'Update password'}
        </button>
      </form>

      {hasGithubToken() && (
        <div className="mt-6 flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-800">
          <CheckCircle className="h-5 w-5" />
          GitHub connected{githubUser ? ` as @${githubUser}` : ''}
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy-900/5">
            <Key className="h-5 w-5 text-navy-900" />
          </div>
          <div>
            <h2 className="font-medium text-navy-900">GitHub Personal Access Token</h2>
            <p className="text-xs text-navy-800/50">Stored in your browser session only — never sent to our servers</p>
          </div>
        </div>

        <label className="mt-6 block text-sm font-medium text-navy-900">
          Token
          <input
            type="password"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 font-mono text-sm"
            placeholder="ghp_…"
          />
        </label>

        {status && (
          <p className={`mt-4 text-sm ${status.includes('saved') || status.includes('removed') ? 'text-green-700' : 'text-red-600'}`}>
            {status}
          </p>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={testing || !token.trim()}
            className="rounded-full bg-navy-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
          >
            {testing ? 'Verifying…' : 'Save token'}
          </button>
          <button type="button" onClick={handleClear} className="rounded-full border border-navy-900/15 px-6 py-2.5 text-sm font-semibold text-navy-900">
            Clear
          </button>
        </div>
      </div>

      <div className="mt-8 rounded-2xl border border-navy-900/10 bg-cream-50 p-6 text-sm text-navy-800/70">
        <h3 className="font-semibold text-navy-900">How to create a token</h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5">
          <li>Go to GitHub → Settings → Developer settings → Personal access tokens</li>
          <li>Create a <strong>fine-grained token</strong> with access to the <strong>AvidRealty</strong> repository</li>
          <li>Grant <strong>Contents: Read and write</strong> permission</li>
          <li>Paste the token above and click Save</li>
        </ol>
        <p className="mt-4 text-xs text-navy-800/50">
          Only share this token with trusted team members. Revoke it anytime from GitHub settings.
        </p>
      </div>
    </div>
  );
}
