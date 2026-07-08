import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, ImageIcon, PenLine, Upload } from 'lucide-react';
import SectionBuilder from '../components/SectionBuilder';
import { getDraftBlogs, setDraftBlogs, publishBlogs, uploadBlogImage, uploadBlogPdf } from '../../lib/contentApi';
import {
  createEmptyBlog,
  formatDisplayDate,
  normalizeBlogDraft,
  slugify,
} from '../../lib/contentHelpers';
import { getGithubToken, hasGithubToken } from '../../lib/adminAuth';
import { asset } from '../../data/assets';

export default function AdminBlogEdit() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const isNew = slug === 'new';

  const [post, setPost] = useState(() => {
    if (isNew) return createEmptyBlog();
    const found = getDraftBlogs().find((b) => b.slug === slug);
    if (!found) return createEmptyBlog();
    return {
      ...found,
      entryMode: found.pdf || found.source === 'pdf' ? 'pdf' : (found.entryMode ?? 'write'),
    };
  });
  const [pdfFile, setPdfFile] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [sectionImageFiles, setSectionImageFiles] = useState({});
  const [sectionImagePreviews, setSectionImagePreviews] = useState({});
  const [status, setStatus] = useState('');
  const [publishing, setPublishing] = useState(false);

  useEffect(() => {
    if (isNew && post.title && !post.slug) {
      setPost((prev) => ({ ...prev, slug: slugify(prev.title) }));
    }
  }, [post.title, post.slug, isNew]);

  const update = (field, value) => setPost((prev) => ({ ...prev, [field]: value }));

  const setEntryMode = (mode) => {
    setPost((prev) => ({ ...prev, entryMode: mode }));
    if (mode === 'write') setPdfFile(null);
  };

  const handleDateChange = (isoDate) => {
    setPost((prev) => ({
      ...prev,
      isoDate,
      date: formatDisplayDate(isoDate),
    }));
  };

  const saveDraft = (overrides = {}) => {
    const normalized = normalizeBlogDraft({ ...post, ...overrides });
    const items = getDraftBlogs();
    const idx = items.findIndex((b) => b.slug === slug || b.slug === normalized.slug);
    const next = idx >= 0
      ? items.map((b, i) => (i === idx ? normalized : b))
      : [normalized, ...items];
    setDraftBlogs(next);
    setPost(normalized);
    return normalized;
  };

  const handleSectionImageFile = (index, file) => {
    setSectionImageFiles((prev) => ({ ...prev, [index]: file }));
    setSectionImagePreviews((prev) => ({ ...prev, [index]: URL.createObjectURL(file) }));
  };

  const sectionBuilderProps = {
    sections: post.sections ?? [],
    onChange: (sections) => update('sections', sections),
    onImageFile: handleSectionImageFile,
    imagePreviews: sectionImagePreviews,
  };

  const handleSave = () => {
    saveDraft();
    setStatus('Draft saved locally.');
    if (isNew) navigate(`/admin/blogs/${post.slug || slugify(post.title)}`, { replace: true });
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
    if (post.entryMode === 'pdf' && !post.pdf && !pdfFile) {
      setStatus('Upload a PDF or switch to Write mode.');
      return;
    }

    setPublishing(true);
    setStatus('');
    try {
      let pdfPath = post.pdf;
      if (pdfFile) {
        setStatus('Uploading PDF…');
        pdfPath = await uploadBlogPdf(pdfFile, post.slug || slugify(post.title), token);
      }

      let imagePath = post.image;
      if (imageFile) {
        setStatus('Uploading cover image…');
        imagePath = await uploadBlogImage(imageFile, post.slug || slugify(post.title), token);
      }

      let sections = [...(post.sections ?? [])];
      const sectionEntries = Object.entries(sectionImageFiles);
      if (sectionEntries.length) {
        setStatus('Uploading article images…');
        for (const [idx, file] of sectionEntries) {
          const i = Number(idx);
          const path = await uploadBlogImage(file, `${post.slug || slugify(post.title)}-img-${i}`, token);
          sections[i] = { ...sections[i], type: 'image', src: path };
        }
      }

      const normalized = saveDraft({
        pdf: post.entryMode === 'pdf' ? pdfPath : '',
        image: imagePath,
        sections,
        entryMode: post.entryMode,
      });
      const items = getDraftBlogs();
      setStatus('Publishing content…');
      await publishBlogs(items, token, `Publish blog: ${normalized.title}`);
      setPdfFile(null);
      setImageFile(null);
      setSectionImageFiles({});
      setSectionImagePreviews({});
      setStatus('Published! Site will update in ~2 minutes.');
      setTimeout(() => navigate('/admin/blogs'), 1500);
    } catch (err) {
      setStatus(err.message ?? 'Publish failed');
    } finally {
      setPublishing(false);
    }
  };

  const pdfPreviewUrl = pdfFile
    ? URL.createObjectURL(pdfFile)
    : post.pdf
      ? asset(String(post.pdf).replace(/^\//, ''))
      : null;

  const coverPreviewUrl = imageFile
    ? URL.createObjectURL(imageFile)
    : post.image
      ? asset(String(post.image).replace(/^\//, ''))
      : null;

  return (
    <div className="mx-auto max-w-4xl">
      <Link to="/admin/blogs" className="inline-flex items-center gap-2 text-sm text-navy-800/60 hover:text-gold-600">
        <ArrowLeft className="h-4 w-4" />
        Back to blogs
      </Link>

      <h1 className="mt-4 font-serif text-3xl text-navy-900">{isNew ? 'New Blog Post' : 'Edit Blog Post'}</h1>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setEntryMode('write')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            post.entryMode !== 'pdf'
              ? 'bg-navy-900 text-white'
              : 'border border-navy-900/15 text-navy-900 hover:bg-cream-50'
          }`}
        >
          <PenLine className="h-4 w-4" />
          Write article
        </button>
        <button
          type="button"
          onClick={() => setEntryMode('pdf')}
          className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
            post.entryMode === 'pdf'
              ? 'bg-navy-900 text-white'
              : 'border border-navy-900/15 text-navy-900 hover:bg-cream-50'
          }`}
        >
          <FileText className="h-4 w-4" />
          Upload PDF
        </button>
      </div>
      <p className="mt-3 text-sm text-navy-800/55">
        {post.entryMode === 'pdf'
          ? 'PDF posts show a two-paragraph teaser on the blog list, then open the full blog page with the PDF.'
          : 'Write the full article in the editor. No PDF required.'}
      </p>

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

          <div className="rounded-2xl border border-navy-900/10 bg-cream-50/50 p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-navy-900">
              <ImageIcon className="h-4 w-4 text-gold-500" />
              Cover image
            </div>
            <p className="mt-1 text-xs text-navy-800/50">
              Shown on blog cards and the article hero. JPG, PNG, or WebP.
            </p>

            {coverPreviewUrl && (
              <div className="mt-4 overflow-hidden rounded-xl border border-navy-900/10 bg-white">
                <img
                  src={coverPreviewUrl}
                  alt="Cover preview"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            )}

            <label className="mt-4 block text-sm font-medium text-navy-900">
              Upload image
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp,image/gif,.jpg,.jpeg,.png,.webp,.gif"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
                className="mt-2 block w-full text-sm text-navy-800/70 file:mr-4 file:rounded-full file:border-0 file:bg-navy-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-navy-800"
              />
            </label>

            {imageFile && (
              <p className="mt-2 text-xs text-navy-800/55">
                Ready to upload: <strong>{imageFile.name}</strong>
              </p>
            )}

            <label className="mt-4 block text-sm font-medium text-navy-900">
              Or image path <span className="font-normal text-navy-800/50">(optional)</span>
              <input
                type="text"
                value={post.image}
                onChange={(e) => update('image', e.target.value)}
                className="mt-2 w-full rounded-xl border border-navy-900/15 px-4 py-3 font-mono text-sm"
                placeholder="pages/blog-cms/my-post.jpg"
              />
            </label>
          </div>

          {post.entryMode !== 'pdf' && (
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
          )}
        </div>

        <div className="rounded-2xl border border-navy-900/10 bg-white p-6 shadow-sm">
          {post.entryMode === 'pdf' ? (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-500">PDF report</h2>
              <p className="mt-1 text-xs text-navy-800/50">
                Upload the full report (charts &amp; graphs). Optionally add a short teaser below — the first two
                paragraphs are shown on the blog list.
              </p>

              <label className="mt-5 block text-sm font-medium text-navy-900">
                PDF file
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={(e) => setPdfFile(e.target.files?.[0] ?? null)}
                  className="mt-2 block w-full text-sm text-navy-800/70 file:mr-4 file:rounded-full file:border-0 file:bg-navy-900 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-navy-800"
                />
              </label>

              {(pdfFile || post.pdf) && (
                <div className="mt-4 rounded-xl border border-navy-900/10 bg-cream-50 px-4 py-3 text-sm text-navy-800/70">
                  {pdfFile ? (
                    <span>Ready to upload: <strong>{pdfFile.name}</strong></span>
                  ) : (
                    <a href={pdfPreviewUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-gold-600 hover:underline">
                      Current PDF attached →
                    </a>
                  )}
                </div>
              )}

              <h3 className="mt-8 text-sm font-semibold text-navy-900">Teaser (first ~2 paragraphs)</h3>
              <p className="mt-1 text-xs text-navy-800/50">
                Shown on the blog index. “Read more” goes to the blog page with the full PDF.
              </p>
              <div className="mt-4">
                <SectionBuilder {...sectionBuilderProps} />
              </div>
            </>
          ) : (
            <>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gold-500">Article content</h2>
              <p className="mt-1 text-xs text-navy-800/50">Add paragraphs, headings, quotes, lists, and images.</p>
              <div className="mt-4">
                <SectionBuilder {...sectionBuilderProps} />
              </div>
            </>
          )}
        </div>
      </div>

      {status && (
        <p className={`mt-4 rounded-lg px-4 py-3 text-sm ${status.includes('Published') || status.includes('Draft') || status.includes('Uploading') || status.includes('Publishing') ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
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
