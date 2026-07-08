const REPO = import.meta.env.VITE_GITHUB_REPO ?? 'KudzyMadembo/AvidRealty';
const BRANCH = import.meta.env.VITE_GITHUB_BRANCH ?? 'master';

function toBase64Utf8(str) {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  bytes.forEach((b) => { binary += String.fromCharCode(b); });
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

export async function commitRepoFile(path, content, message, token) {
  let sha;
  try {
    const existing = await fetchRepoFile(path, token);
    sha = existing.sha;
  } catch {
    sha = undefined;
  }

  await githubFetch(path, token, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message,
      content: toBase64Utf8(content),
      branch: BRANCH,
      ...(sha ? { sha } : {}),
    }),
  });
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
};
