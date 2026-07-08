import newsData from '../content/news.json';
import cmsBlogsData from '../content/cms-blogs.json';
import { commitRepoFile, CONTENT_PATHS, fetchRepoFile } from './github';
import { normalizeBlogDraft, normalizeNewsDraft } from './contentHelpers';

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
