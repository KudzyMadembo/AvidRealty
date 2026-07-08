import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';
import SectionBuilder from '../components/SectionBuilder';
import { getDraftBlogs, setDraftBlogs, publishBlogs } from '../../lib/contentApi';
import {
  createEmptyBlog,
  formatDisplayDate,
  normalizeBlogDraft,
  slugify,
} from '../../lib/contentHelpers';
import { getGithubToken, hasGithubToken } from '../../lib/adminAuth';

export default function AdminBlogEdit() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isNew = slug === 'new';

  const [post, setPost] = useState(() => {
    if (isNew) return createEmptyBlog();
    return getDraftBlogs().find((b) => b.slug === slug) ?? createEmptyBlog();
  });
  const [status, setStatus] = useState('');
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (isNew && post.title && !post.slug) {
      setPost((prev) => ({ ...prev, slug: slugify(prev.title) }));
    }
  }, [post.title, post.slug, isNew]);

  const update = (field, value) => setPost((prev) => ({ ...prev, [field]: value }));

  const handleDateChange = (isoDate) => {
    setPost((prev) => ({
      ...prev,
      isoDate,
      date: formatDisplayDate(isoDate),
    }));
  };

  const saveDraft = () => {
    const normalized = normalizeBlogDraft(post);
    const items = getDraftBlogs();
    const idx = items.findIndex((b) => b.slug === slug || b.slug === normalized.slug);
    const next = idx >= 0
      ? items.map((b, i) => (i === idx ? normalized : b))
      : [normalized, ...items];
    setDraftBlogs(next);
    return normalized;
  };

  const handleSave = () => {
    const normalized = saveDraft();
    setStatus('Draft saved locally.');
    if (isNew) navigate(`/admin/blogs/${normalized.slug}`, { replace: true });
  };

  const handlePublish = async () => {
    const token = getGithubToken();
    if (!hasGithubToken()) {
      setStatus('Add your GitHub token in Settings first.');
      return;
    }
    if (!post.title.trim()) {
      setStatus('Title is required.');
      return;
    }
    const normalized = saveDraft();
    const items = getDraftBlogs();
    setPublishing(true);
    setStatus('');
    try {
      await publishBlogs(items, token, `Publish blog: ${normalized.title}`);
      setStatus('Published! Site will update in ~2 minutes.');
      setTimeout(() => navigate('/admin/blogs'), 1500);
    } catch (err) {
      setStatus(err.message ?? 'Publish failed');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/admin/blogs" className="inline-flex items-center gap-2 text-sm text-navy-800/60 hover:text-gold-600">
        <ArrowLeft className="h-4 w-4" />
        Back to blogs
      </Link>

      <h1 className="mt-4 font-serif text-3xl text-navy-900">{isNew ? 'New Blog Post' : 'Edit Blog Post'}</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
          <label className="block text-sm font-medium text-navy-900">
            Title
            <input
              type="text"
              value={post.title}
              onChange={(e) => update('title', e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            URL slug
            <input
              type="text"
              value={post.slug}
              onChange={(e) => update('slug', slugify(e.target.value))}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 font-mono text-sm"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            Date
            <input
              type="date"
              value={post.isoDate}
              onChange={(e) => handleDateChange(e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            Author
            <input
              type="text"
              value={post.author}
              onChange={(e) => update('author', e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            Category
            <input
              type="text"
              value={post.category}
              onChange={(e) => update('category', e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            Excerpt
            <textarea
              value={post.excerpt}
              onChange={(e) => update('excerpt', e.target.value)}
              rows={3}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
              placeholder="Short summary for blog cards"
            />
          </label>

          <label className="block text-sm font-medium text-navy-900">
            Cover image path
            <input
              type="text"
              value={post.image}
              onChange={(e) => update('image', e.target.value)}
              className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 font-mono text-sm"
              placeholder="pages/blog.jpg"
            />
            <span className="mt-1 block text-xs text-navy-800/50">Relative to public/ — e.g. pages/blog.jpg</span>
          </label>
        </div>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-500">Article content</h2>
          <p className="mt-1 text-xs text-navy-800/50">Add paragraphs, headings, quotes, and lists.</p>
          <div className="mt-4">
            <SectionBuilder
              sections={post.sections ?? []}
              onChange={(sections) => update('sections', sections)}
            />
          </div>
        </div>
      </div>

      {status && (
        <p className={`mt-4 rounded-lg px-4 py-3 text-sm ${status.includes('Published') || status.includes('Draft') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
          {status}
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <button type="button" onClick={handleSave} className="rounded-full border border-navy-900/15 px-6 py-2.5 text-sm font-semibold text-navy-900 hover:bg-cream-50">
          Save draft
        </button>
        <button
          type="button"
          onClick={handlePublish}
          disabled={publishing || !post.title.trim()}
          className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-500 disabled:opacity-60"
        >
          <Upload className="h-4 w-4" />
          {publishing ? 'Publishing…' : 'Publish live'}
        </button>
      </div>
    </div>
  );
}
