import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Upload } from 'lucide-react';
import { getDraftBlogs, setDraftBlogs, publishBlogs } from '../../lib/contentApi';
import { getGithubToken, hasGithubToken } from '../../lib/adminAuth';

export default function AdminBlogList() {
  const [items, setItems] = useState(getDraftBlogs);
  const [status, setStatus] = useState('');
  const [publishing, setPublishing] = useState(false);

  const remove = (slug) => {
    if (!confirm('Delete this blog post?')) return;
    const next = items.filter((b) => b.slug !== slug);
    setItems(next);
    setDraftBlogs(next);
  };

  const handlePublish = async () => {
    const token = getGithubToken();
    if (!hasGithubToken()) {
      setStatus('Add your GitHub token in Settings first.');
      return;
    }
    setPublishing(true);
    setStatus('');
    try {
      await publishBlogs(items, token);
      setDraftBlogs(items);
      setStatus('Published! Site will update in ~2 minutes.');
    } catch (err) {
      setStatus(err.message ?? 'Publish failed');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-navy-900">Blog Posts</h1>
          <p className="mt-1 text-sm text-navy-800/60">
            CMS posts you create here. PDF outlook reports are managed separately.
          </p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/blogs/new"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <Plus className="h-4 w-4" />
            New post
          </Link>
          <button
            type="button"
            onClick={handlePublish}
            disabled={publishing}
            className="inline-flex items-center gap-2 rounded-full border border-gold-400 bg-gold-400 px-5 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-500 disabled:opacity-60"
          >
            <Upload className="h-4 w-4" />
            {publishing ? 'Publishing…' : 'Publish all'}
          </button>
        </div>
      </div>

      {status && (
        <p className={`mt-4 rounded-lg px-4 py-3 text-sm ${status.includes('Published') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {status}
        </p>
      )}

      <div className="mt-8 overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-navy-900/10 bg-cream-50 text-xs uppercase tracking-wider text-navy-800/50">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Title</th>
              <th className="px-6 py-4">Slug</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-navy-900/5">
            {items.map((post) => (
              <tr key={post.slug} className="hover:bg-cream-50/50">
                <td className="whitespace-nowrap px-6 py-4 text-navy-800/60">{post.date}</td>
                <td className="px-6 py-4 font-medium text-navy-900">{post.title}</td>
                <td className="px-6 py-4 text-navy-800/50">{post.slug}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <Link to={`/admin/blogs/${post.slug}`} className="rounded-lg p-2 text-navy-800/50 hover:bg-cream-50 hover:text-gold-600">
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button type="button" onClick={() => remove(post.slug)} className="rounded-lg p-2 text-navy-800/50 hover:bg-red-50 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {items.length === 0 && (
          <p className="p-8 text-center text-sm text-navy-800/50">No CMS blog posts yet. PDF outlook reports still appear on the blog automatically.</p>
        )}
      </div>
    </div>
  );
}
