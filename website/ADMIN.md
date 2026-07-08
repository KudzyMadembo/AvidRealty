# Content Admin

Your boss can publish **news** and **blog posts** at:

**`/admin`** → e.g. `https://kudzymadembo.github.io/AvidRealty/admin`

## One-time setup

### 1. Set admin password

**Local development:** copy `.env.example` to `website/.env` and set a password:

```
VITE_ADMIN_PASSWORD=your-secure-password
```

Restart `npm run dev`.

**Production (GitHub Pages):** add a repository secret:

- GitHub repo → Settings → Secrets and variables → Actions
- New secret: `VITE_ADMIN_PASSWORD` = your chosen password

The deploy workflow passes this into the build automatically.

### 2. GitHub token (for publishing)

The person posting content needs a **GitHub Personal Access Token** with write access to this repo:

1. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens
2. Repository access: **AvidRealty** only
3. Permissions: **Contents: Read and write**
4. In the admin: **Settings** → paste token → **Save**

The token is stored in the browser session only (not on any server).

## Publishing workflow

1. Sign in at `/admin`
2. Create or edit **News** or **Blog Posts**
3. Click **Publish live** (or **Publish all** from the list page)
4. GitHub Actions rebuilds the site (~2 minutes)
5. Changes appear on the live site

## Content files

| Type | File | Notes |
|------|------|-------|
| News | `src/content/news.json` | Editable via admin |
| CMS blogs | `src/content/cms-blogs.json` | Editable via admin |
| PDF outlooks | `public/blogs/*.pdf` | Still generated via `npm run blogs` |

## Security notes

- Choose a strong `VITE_ADMIN_PASSWORD` and share only with authorized staff
- Revoke GitHub tokens when someone leaves the team
- The admin URL is not linked from the public site — bookmark it for internal use
