const REPO = import.meta.env.VITE_GITHUB_REPO ?? 'KudzyMadembo/AvidRealty';
const BRANCH = import.meta.env.VITE_GITHUB_BRANCH ?? 'master';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
  return btoa(binary);
}

function toBase64Binary(arrayBuffer) {
  const bytes = new Uint8Array(arrayBuffer);
  let binary = '';
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function githubFetch(path, token, options = {}) {
  const res = await fetch(`https://api.github.com/repos/${REPO}/contents/${path}`, {
    ...options,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message ?? `GitHub API error (${res.status})`);
  }

  return res.json();
}

export async function fetchRepoFile(path, token) {
  const data = await githubFetch(path, token);
  const decoded = new TextDecoder().decode(
    Uint8Array.from(atob(data.content.replace(/\n/g, '')), (c) => c.charCodeAt(0)),
  );
  return { content: decoded, sha: data.sha };
}

async function putRepoContent(path, base64Content, message, token) {
  let sha;
  try {
    const existing = await githubFetch(path, token);
    sha = existing.sha;
  } catch {
    sha = undefined;
  }

  await githubFetch(path, token, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: base64Content,
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
}

export async function commitRepoFile(path, content, message, token) {
  await putRepoContent(path, toBase64Utf8(content), message, token);
}

/** Upload a binary file (e.g. PDF) to the repo. `file` is a browser File/Blob. */
export async function commitRepoBinary(path, file, message, token) {
  const buffer = await file.arrayBuffer();
  await putRepoContent(path, toBase64Binary(buffer), message, token);
}

export async function verifyGithubToken(token) {
  const res = await fetch('https://api.github.com/user', {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/vnd.github+json',
    },
  });
  if (!res.ok) throw new Error('Invalid GitHub token');
  return res.json();
}

export const CONTENT_PATHS = {
  news: 'website/src/content/news.json',
  blogs: 'website/src/content/cms-blogs.json',
  blogPdfs: 'website/public/blogs',
  newsPdfs: 'website/public/news',
  blogImages: 'website/public/pages/blog-cms',
};
