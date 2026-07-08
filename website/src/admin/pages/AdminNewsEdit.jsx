import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';
import { getDraftNews, setDraftNews, publishNews } from '../../lib/contentApi';
import { createEmptyNews, formatDisplayDate, normalizeNewsDraft } from '../../lib/contentHelpers';
import { getGithubToken, hasGithubToken } from '../../lib/adminAuth';

export default function AdminNewsEdit() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = id === 'new';

  const [item, setItem] = useState(() => {
    if (isNew) return createEmptyNews();
    return getDraftNews().find((n) => n.id === id) ?? createEmptyNews();
  });
  const [status, setStatus] = useState('');
  const [publishing, setPublishing] = useState(false);

  const update = (field, value) => setItem((prev) => ({ ...prev, [field]: value }));

  const handleDateChange = (isoDate) => {
    setItem((prev) => ({
      ...prev,
      isoDate,
      date: formatDisplayDate(isoDate),
    }));
  };

  const saveDraft = () => {
    const normalized = normalizeNewsDraft(item);
    const items = getDraftNews();
    const idx = items.findIndex((n) => n.id === normalized.id);
    const next = idx >= 0
      ? items.map((n, i) => (i === idx ? normalized : n))
      : [normalized, ...items];
    setDraftNews(next);
    return normalized;
  };

  const handleSave = () => {
    saveDraft();
    setStatus('Draft saved locally.');
    if (isNew) navigate(`/admin/news/${item.id}`, { replace: true });
  };

  const handlePublish = async () => {
    const token = getGithubToken();
    if (!hasGithubToken()) {
      setStatus('Add your GitHub token in Settings first.');
      return;
    }
    const normalized = saveDraft();
    const items = getDraftNews();
    setPublishing(true);
    setStatus('');
    try {
      await publishNews(items, token, `Publish news: ${normalized.title}`);
      setStatus('Published! Site will update in ~2 minutes.');
      setTimeout(() => navigate('/admin/news'), 1500);
    } catch (err) {
      setStatus(err.message ?? 'Publish failed');
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/admin/news" className="inline-flex items-center gap-2 text-sm text-navy-800/60 hover:text-gold-600">
        <ArrowLeft className="h-4 w-4" />
        Back to news
      </Link>

      <h1 className="mt-4 font-serif text-3xl text-navy-900">{isNew ? 'New News Item' : 'Edit News Item'}</h1>

      <div className="mt-8 space-y-6 rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
        <label className="block text-sm font-medium text-navy-900">
          Date
          <input
            type="date"
            value={item.isoDate}
            onChange={(e) => handleDateChange(e.target.value)}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
          />
        </label>

        <label className="block text-sm font-medium text-navy-900">
          Headline
          <input
            type="text"
            value={item.title}
            onChange={(e) => update('title', e.target.value)}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            placeholder="Avid Realty Partners Acquires…"
          />
        </label>

        <label className="block text-sm font-medium text-navy-900">
          Summary <span className="font-normal text-navy-800/50">(optional)</span>
          <textarea
            value={item.body}
            onChange={(e) => update('body', e.target.value)}
            rows={4}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            placeholder="Short description shown on the news page"
          />
        </label>

        <label className="block text-sm font-medium text-navy-900">
          External link <span className="font-normal text-navy-800/50">(optional)</span>
          <input
            type="url"
            value={item.url}
            onChange={(e) => update('url', e.target.value)}
            className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3"
            placeholder="https://…"
          />
        </label>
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
          disabled={publishing || !item.title.trim()}
          className="inline-flex items-center gap-2 rounded-full bg-gold-400 px-6 py-2.5 text-sm font-semibold text-navy-950 hover:bg-gold-500 disabled:opacity-60"
        >
          <Upload className="h-4 w-4" />
          {publishing ? 'Publishing…' : 'Publish live'}
        </button>
      </div>
    </div>
  );
}
