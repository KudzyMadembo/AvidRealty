import newsData from '../content/news.json';
import cmsBlogsData from '../content/cms-blogs.json';
import { commitRepoBinary, commitRepoFile, CONTENT_PATHS, fetchRepoFile } from './github';
import { normalizeBlogDraft, normalizeNewsDraft, safeImageFileName, safePdfFileName } from './contentHelpers';

const DRAFT_NEWS = 'avid_draft_news';
const DRAFT_BLOGS = 'avid_draft_blogs';

export function getLocalNews() {
  return [...newsData];
}

export function getLocalBlogs() {
  return [...cmsBlogsData];
}

export function getDraftNews() {
  try {
    const raw = sessionStorage.getItem(DRAFT_NEWS);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return getLocalNews();
}

export function setDraftNews(items) {
  sessionStorage.setItem(DRAFT_NEWS, JSON.stringify(items));
}

export function getDraftBlogs() {
  try {
    const raw = sessionStorage.getItem(DRAFT_BLOGS);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return getLocalBlogs();
}

export function setDraftBlogs(items) {
  sessionStorage.setItem(DRAFT_BLOGS, JSON.stringify(items));
}

export function resetDrafts() {
  sessionStorage.removeItem(DRAFT_NEWS);
  sessionStorage.removeItem(DRAFT_BLOGS);
}

export async function loadRemoteNews(token) {
  const { content } = await fetchRepoFile(CONTENT_PATHS.news, token);
  return JSON.parse(content);
}

export async function loadRemoteBlogs(token) {
  const { content } = await fetchRepoFile(CONTENT_PATHS.blogs, token);
  return JSON.parse(content);
}

export async function publishNews(items, token, message = 'Update news via admin') {
  const normalized = items.map(normalizeNewsDraft).sort(
    (a, b) => new Date(b.isoDate) - new Date(a.isoDate),
  );
  await commitRepoFile(
    CONTENT_PATHS.news,
    `${JSON.stringify(normalized, null, 2)}\n`,
    message,
    token,
  );
}

export async function publishBlogs(items, token, message = 'Update blog via admin') {
  const normalized = items.map(normalizeBlogDraft).sort(
    (a, b) => new Date(b.isoDate) - new Date(a.isoDate),
  );
  await commitRepoFile(
    CONTENT_PATHS.blogs,
    `${JSON.stringify(normalized, null, 2)}\n`,
    message,
    token,
  );
}

/**
 * Uploads a PDF into website/public/blogs and returns the public path
 * (e.g. /blogs/My Report.pdf) to store on the blog post.
 */
export async function uploadBlogPdf(file, slug, token) {
  const fileName = safePdfFileName(file.name, slug);
  const repoPath = `${CONTENT_PATHS.blogPdfs}/${fileName}`;
  await commitRepoBinary(repoPath, file, `Upload blog PDF: ${fileName}`, token);
  return `/blogs/${fileName}`;
}

/** Upload cover/hero image for a blog post → pages/blog-cms/{slug}.jpg */
export async function uploadBlogImage(file, slug, token) {
  const fileName = safeImageFileName(file.name, slug);
  const repoPath = `${CONTENT_PATHS.blogImages}/${fileName}`;
  await commitRepoBinary(repoPath, file, `Upload blog image: ${fileName}`, token);
  return `pages/blog-cms/${fileName}`;
}

export async function uploadNewsPdf(file, id, token) {
  const fileName = safePdfFileName(file.name, id);
  const repoPath = `${CONTENT_PATHS.newsPdfs}/${fileName}`;
  await commitRepoBinary(repoPath, file, `Upload news PDF: ${fileName}`, token);
  return `/news/${fileName}`;
}
