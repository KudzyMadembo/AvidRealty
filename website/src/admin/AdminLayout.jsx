import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Newspaper, FileText, Settings, LogOut, ExternalLink } from 'lucide-react';
import { getSessionUser, logout } from '../lib/adminAuth';
import { LogoLink } from '../components/Logo';

const nav = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/news', label: 'News', icon: Newspaper },
  { to: '/admin/blogs', label: 'Blog Posts', icon: FileText },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const navigate = useNavigate();
  const user = getSessionUser();

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="flex min-h-screen bg-cream-50">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-navy-900/10 bg-navy-950 text-white lg:flex">
        <div className="border-b border-white/10 p-6">
          <LogoLink className="!text-white" />
          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-gold-400">Content Admin</p>
          {user && (
            <p className="mt-3 text-sm text-white/70">
              Signed in as <span className="font-semibold text-white">{user.displayName}</span>
            </p>
          )}
        </div>
        <nav className="flex-1 space-y-1 p-4">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive ? 'bg-gold-400/15 text-gold-400' : 'text-white/70 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="space-y-1 border-t border-white/10 p-4">
          <a
            href={`${import.meta.env.BASE_URL}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/5 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
            View live site
          </a>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/60 hover:bg-white/5 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-navy-900/10 bg-white px-4 py-4 lg:px-8">
          <div className="lg:hidden">
            <Link to="/admin" className="font-serif text-lg text-navy-900">Content Admin</Link>
          </div>
          <p className="hidden text-sm text-navy-800/50 lg:block">
            {user ? `${user.displayName} · ` : ''}Publish news and blog posts — changes go live after GitHub deploys (~2 min).
          </p>
          <div className="flex gap-2 lg:hidden">
            {nav.slice(0, 3).map(({ to, label }) => (
              <Link key={to} to={to} className="rounded-lg px-3 py-1.5 text-xs font-medium text-navy-800/70 hover:bg-cream-50">
                {label}
              </Link>
            ))}
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
