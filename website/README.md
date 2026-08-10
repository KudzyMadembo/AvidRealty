# Avid Realty Partners website

Production website: <https://avidrealtypartners.com>

This is a React 19 single-page application built with Vite and Tailwind CSS. For ownership, access, publishing, deployment, recovery, and maintenance procedures, read [`../WEBSITE_HANDOFF.md`](../WEBSITE_HANDOFF.md) before making production changes.

Approved staff who use the content-admin screens should read [`ADMIN_USER_MANUAL.md`](ADMIN_USER_MANUAL.md). Technical setup notes remain in [`ADMIN.md`](ADMIN.md).

## Local development

Requirements: Node.js 22 and npm.

```powershell
cd website
npm ci
npm run dev
```

Vite prints the local preview URL. The optional content-admin accounts require a local `.env`; copy `.env.example` and set local-only values. Never commit `.env` or credentials.

## Validation

Run these before deploying:

```powershell
npm run lint
npm run build
```

To inspect the production-style build locally:

```powershell
npm run preview
```

## Main locations

| Need | Location |
|---|---|
| Routes | `src/App.jsx` |
| Company details, team, portfolio, statistics, navigation | `src/data/content.js` |
| Page components and page-specific copy | `src/pages/` |
| Site-wide components | `src/components/` |
| SEO titles and descriptions | `src/data/seo.js` |
| News managed by `/admin` | `src/content/news.json` |
| Blog posts managed by `/admin` | `src/content/cms-blogs.json` |
| Form recipients and FormSubmit integration | `src/utils/submitForm.js` |
| Images, PDFs, favicon, sitemap, and robots file | `public/` |
| Admin implementation | `src/admin/` and `src/lib/` |
| AWS deployment | `../infra/aws/` |
| GitHub Pages workflow | `../.github/workflows/deploy-pages.yml` |

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start local development server |
| `npm run build` | Build for the root company domain |
| `npm run build:pages` | Build with `/AvidRealty/` base path for GitHub Pages |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the root-domain build |
| `npm run blogs` | Rebuild extracted PDF blog data |
| `npm run optimize` | Optimize public images; review its deletion list first |
| `npm run pages`, `npm run heroes`, `npm run blog-images` | Regenerate image sets; these scripts may download or overwrite assets |

Do not run the asset-generation commands casually. Some depend on source folders that are intentionally gitignored, and some overwrite generated files.
