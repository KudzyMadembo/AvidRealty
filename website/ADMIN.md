# Content Admin

Your boss can publish **news** and **blog posts** at:

**`/admin`** → e.g. `https://kudzymadembo.github.io/AvidRealty/admin`

## Accounts

Two logins are supported:

| Account | Username on login | Env secret |
|---------|-------------------|------------|
| **Admin** | Admin | `VITE_ADMIN_PASSWORD` |
| **Craig** | Craig | `VITE_CRAIG_PASSWORD` |

Passwords are **never stored in plaintext**. On first sign-in (and when defaults are used), the site derives a **salted PBKDF2-SHA-256** hash and keeps only that hash in the browser. Each user can change their password in **Settings → Change password**.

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
4. GitHub Actions rebuilds the site (~2 minutes)
5. Changes appear on the live site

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
