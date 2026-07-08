import { Navigate, Outlet } from 'react-router-dom';
import { isAdminEnabled, isAuthenticated } from '../lib/adminAuth';

export default function AdminGate() {
  if (!isAdminEnabled()) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4">
        <div className="max-w-md rounded-2xl border border-white/10 bg-navy-900 p-8 text-center text-white">
          <h1 className="font-serif text-2xl">Admin not configured</h1>
          <p className="mt-3 text-sm text-white/60">
            Set <code className="text-gold-400">VITE_ADMIN_PASSWORD</code> and{' '}
            <code className="text-gold-400">VITE_CRAIG_PASSWORD</code> in your environment before using the content admin.
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
