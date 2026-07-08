import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Newspaper, FileText, ArrowRight, AlertCircle } from 'lucide-react';
import { getLocalNews, getLocalBlogs } from '../../lib/contentApi';
import { hasGithubToken } from '../../lib/adminAuth';

export default function AdminDashboard() {
  const newsCount = getLocalNews().length;
  const blogCount = getLocalBlogs().length;
  const [tokenOk] = useState(hasGithubToken());

  return (
    <div>
      <h1 className="font-serif text-3xl text-navy-900">Dashboard</h1>
      <p className="mt-2 text-navy-800/60">Manage Avid Realty Partners news and blog content.</p>

      {!tokenOk && (
        <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">GitHub token required to publish</p>
            <p className="mt-1 text-amber-800/80">
              Add your token in <Link to="/admin/settings" className="font-semibold underline">Settings</Link> before publishing changes live.
            </p>
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <Link
          to="/admin/news"
          className="group rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          <Newspaper className="h-8 w-8 text-gold-500" />
          <h2 className="mt-4 font-serif text-xl text-navy-900">News</h2>
          <p className="mt-2 text-sm text-navy-800/60">{newsCount} announcements on the site</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 group-hover:gap-2 transition-all">
            Manage news <ArrowRight className="h-4 w-4" />
          </span>
        </Link>

        <Link
          to="/admin/blogs"
          className="group rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-lg"
        >
          <FileText className="h-8 w-8 text-gold-500" />
          <h2 className="mt-4 font-serif text-xl text-navy-900">Blog Posts</h2>
          <p className="mt-2 text-sm text-navy-800/60">{blogCount} CMS posts (+ PDF outlook reports)</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-gold-600 group-hover:gap-2 transition-all">
            Manage blogs <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>

      <div className="mt-10 rounded-2xl border border-navy-900/10 bg-white p-6">
        <h3 className="font-serif text-lg text-navy-900">How publishing works</h3>
        <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-navy-800/70">
          <li>Create or edit a news item or blog post in the admin.</li>
          <li>Click <strong>Publish</strong> — content is saved to GitHub.</li>
          <li>GitHub Actions rebuilds the site automatically (~2 minutes).</li>
          <li>Refresh the live site to see your changes.</li>
        </ol>
      </div>
    </div>
  );
}
