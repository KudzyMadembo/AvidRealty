const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function slugify(title) {
  return title
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
}

export function formatDisplayDate(isoDate) {
  const [year, month, day] = isoDate.split('-').map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

export function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

export function buildPlainFromSections(sections = []) {
  return sections
    .map((s) => {
      if (s.type === 'heading') return s.text;
      if (s.type === 'paragraph') return s.text;
      if (s.type === 'quote') return `“${s.text}”${s.author ? ` — ${s.author}` : ''}`;
      if (s.type === 'list') return s.items.map((item, i) => (s.ordered ? `${i + 1}. ${item}` : `• ${item}`)).join('\n\n');
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

export function paragraphsToSections(text) {
  return text
    .split(/\n\n+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .map((text) => ({ type: 'paragraph', text }));
}

export function createEmptyNews() {
  const isoDate = todayIso();
  return {
    id: `news-${Date.now()}`,
    date: formatDisplayDate(isoDate),
    isoDate,
    title: '',
    body: '',
    url: '',
  };
}

export function createEmptyBlog() {
  const isoDate = todayIso();
  return {
    slug: '',
    title: '',
    author: 'Craig Berger',
    date: formatDisplayDate(isoDate),
    isoDate,
    category: 'Economic Insights',
    excerpt: '',
    image: 'pages/blog.jpg',
    sections: [{ type: 'paragraph', text: '' }],
    content: '',
    source: 'cms',
  };
}

export function normalizeBlogDraft(blog) {
  const slug = blog.slug?.trim() || slugify(blog.title);
  const sections = blog.sections?.length
    ? blog.sections.filter((s) => {
        if (s.type === 'list') return s.items?.some((i) => i.trim());
        return s.text?.trim();
      })
    : paragraphsToSections(blog.content ?? '');

  const content = buildPlainFromSections(sections);
  const excerpt = blog.excerpt?.trim() || `${content.slice(0, 240).trim()}…`;

  return {
    ...blog,
    slug,
    sections,
    content,
    excerpt,
    isoDate: blog.isoDate || todayIso(),
    date: blog.date || formatDisplayDate(blog.isoDate || todayIso()),
    source: 'cms',
  };
}

export function normalizeNewsDraft(item) {
  return {
    ...item,
    id: item.id || `news-${Date.now()}`,
    isoDate: item.isoDate || todayIso(),
    date: item.date || formatDisplayDate(item.isoDate || todayIso()),
  };
}
