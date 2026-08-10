# Content Admin

For the complete staff-facing instructions, read [`ADMIN_USER_MANUAL.md`](ADMIN_USER_MANUAL.md). This file contains the shorter technical setup reference.

Your boss can publish **news** and **blog posts** at:

**`/admin`** → `https://avidrealtypartners.com/admin`

## Accounts

Two logins are supported:

| Account | Username on login | Env secret |
|---------|-------------------|------------|
| **Admin** | Admin | `VITE_ADMIN_PASSWORD` |
| **Craig** | Craig | `VITE_CRAIG_PASSWORD` |

Changed passwords are stored as salted PBKDF2-SHA-256 hashes in that browser. However, this is a frontend-only convenience gate: build-time `VITE_*` default values are delivered in browser JavaScript and must not be treated as secrets. The fine-grained GitHub token is the actual authorization for publishing. Each user can change their browser-local password in **Settings → Change password**.

## One-time setup

### 1. Set default passwords

**Local development:** copy `.env.example` to `website/.env`:

```
VITE_ADMIN_PASSWORD=your-admin-password
VITE_CRAIG_PASSWORD=your-craig-password
```

Restart `npm run dev`.

**Production (GitHub Pages):** add repository secrets:

- GitHub repo → Settings → Secrets and variables → Actions
- `VITE_ADMIN_PASSWORD` = Admin’s default password
- `VITE_CRAIG_PASSWORD` = Craig’s default password

The deploy workflow passes both into the build automatically.

### 2. GitHub token (for publishing)

The person posting content needs a **GitHub Personal Access Token** with write access to this repo:

1. GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens
2. Repository access: **AvidRealty** only
3. Permissions: **Contents: Read and write**
4. In the admin: **Settings** → paste token → **Save**

The token is stored in the browser session only (not on any server).

## Publishing workflow

1. Sign in at `/admin` as **Admin** or **Craig**
2. Create or edit **News** or **Blog Posts**
3. Click **Publish live** (or **Publish all** from the list page)
4. GitHub Actions rebuilds the GitHub Pages copy (~2 minutes)
5. Deploy the same commit to AWS with `infra/aws/deploy.ps1` (Windows) or `infra/aws/deploy.sh` (macOS/Linux)
6. Verify the change at `https://avidrealtypartners.com`

> **Important:** The company domain is hosted on AWS. Publishing here commits to GitHub, but the current GitHub workflow deploys only the separate GitHub Pages copy. Until an AWS deployment workflow is added, a manual AWS deployment is required for the company domain.

## Changing passwords

1. Sign in → **Settings**
2. Enter current password + new password (min 8 characters)
3. Click **Update password**

The new password is hashed and stored only on that browser. Other people / other browsers still use the env-default until they sign in and change their own password there (or you update the GitHub secret and rebuild).

## Content files

| Type | File | Notes |
|------|------|-------|
| News | `src/content/news.json` | Editable via admin |
| CMS blogs | `src/content/cms-blogs.json` | Editable via admin |
| PDF outlooks | `public/blogs/*.pdf` | Upload via admin or `npm run blogs` |

## Security notes

- Use strong distinct passwords for Admin and Craig
- Password hashes use **PBKDF2-SHA-256** with a random salt (Web Crypto API)
- Changed passwords live in `localStorage` on that machine — clearing site data resets to env defaults after rebuild
- Revoke GitHub tokens when someone leaves the team
- The admin URL is not linked from the public site — bookmark it for internal use
- Never store confidential data in frontend environment variables
- Use a short-lived fine-grained GitHub token limited to this repository and clear it after publishing
- Read `../WEBSITE_HANDOFF.md` for ownership, deployment, recovery, and current security limitations
