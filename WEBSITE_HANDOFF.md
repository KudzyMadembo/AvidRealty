# Avid Realty Partners website — handoff and SOP

- **Document owner:** ____________________
- **Business approver:** ____________________
- **Technical owner/backup:** ____________________
- **Last verified:** August 10, 2026
**Review cadence:** Quarterly and after every hosting, domain, or account change

This guide is for anyone taking responsibility for the Avid Realty Partners website. It describes the system as it exists in this repository and on the live company domain. Do not put passwords, recovery codes, API tokens, or private keys in this file.

## 1. What the website is

- Live company site: <https://avidrealtypartners.com>
- Internal content screen: <https://avidrealtypartners.com/admin>
- Source repository: `KudzyMadembo/AvidRealty`
- Default branch: `master`
- Frontend: React 19, Vite 8, Tailwind CSS 4
- Production hosting: private Amazon S3 bucket behind Amazon CloudFront
- DNS: Cloudflare
- TLS certificate: AWS Certificate Manager in `us-east-1`
- Secondary/demo deployment: GitHub Pages, built automatically from pushes to `master` or `main`
- Investor portal: external AppFolio link; it is not hosted or managed by this codebase
- Contact/newsletter delivery: FormSubmit.co sends messages to company email addresses

The site is static. There is no application server or database in this repository. News and CMS blog entries are JSON files committed to GitHub.

## 2. System map

```text
Visitor
  |
  +-- avidrealtypartners.com
  |      Cloudflare DNS -> AWS CloudFront -> private S3 website files
  |
  +-- forms
  |      Browser -> FormSubmit.co -> Avid email recipients
  |
  +-- Investor Portal
  |      Browser -> AppFolio (external system)
  |
  +-- /admin publishing
         Browser + GitHub token -> GitHub Contents API -> master branch
                                                |
                                                +-> GitHub Pages auto-deploy
                                                +-> AWS production requires a separate deploy
```

## 3. Access that must be transferred

Before the current owner leaves, the boss and at least one backup employee should verify access by signing in themselves. Store credentials only in the company's approved password manager.

| System | Why it matters | Required access | Confirmed owner | Backup | Verified date |
|---|---|---|---|---|---|
| GitHub repository | Source, history, content publishing, Pages workflow | Admin/maintain and Actions-secret management |  |  |  |
| AWS account | S3, CloudFront, ACM, CloudFormation, billing, production deploys | Named IAM/SSO user with MFA; avoid daily root use |  |  |  |
| Cloudflare account | DNS for root and `www` domains | Zone administrator with MFA |  |  |  |
| Domain registrar | Renewal, transfer lock, registrant contact | Domain-management and billing access |  |  |  |
| Company email | Receives website inquiries and FormSubmit verification | Access to recipients/aliases |  |  |  |
| FormSubmit.co relationship | Form delivery/activation | Ability to receive and approve activation email |  |  |  |
| AppFolio | External investor portal destination | Appropriate AppFolio administrator |  |  |  |
| Social accounts | Header/footer links | Company-owned access with MFA |  |  |  |

### Ownership actions before departure

1. Move the repository from a personal GitHub account to a company-owned organization, or add at least two company administrators.
2. Confirm AWS root email, billing contact, recovery details, and MFA are company-controlled. Create named least-privilege users/roles for normal work.
3. Confirm Cloudflare and registrar recovery emails belong to the company, not an intern or vendor.
4. Rotate or revoke personal GitHub tokens and deployment credentials.
5. Confirm automatic renewal and a current payment method for the domain, AWS, and any paid service.
6. Complete the table above and perform a sign-in test with the primary and backup owners.

## 4. Where everything is

| Item to change | File or folder |
|---|---|
| Public and admin routes | `website/src/App.jsx` |
| Phone, email, address, social links, AppFolio URL | `website/src/data/content.js` (`site`) |
| Homepage slides, statistics, testimonials | `website/src/data/content.js` |
| Team members and biographies | `website/src/data/content.js` |
| Portfolio and track-record figures | `website/src/data/content.js` |
| Navigation menus | `website/src/data/content.js` (`navLinks`) |
| Other structured page content | `website/src/data/content.js` |
| Page-specific layout/copy | `website/src/pages/` |
| SEO titles and descriptions | `website/src/data/seo.js` |
| Shared header, footer, forms, newsletter | `website/src/components/` |
| Form recipients | `website/src/utils/submitForm.js` |
| Admin-created news | `website/src/content/news.json` |
| Admin-created blog posts | `website/src/content/cms-blogs.json` |
| PDF-based historical blogs | `website/src/data/blogPosts.js` and `website/public/blogs/` |
| Logo and favicon | `website/public/logo.png`, `website/public/favicon.png` |
| Team photos | `website/public/team/` |
| Property images | `website/public/properties/` |
| Page/hero images | `website/public/pages/` |
| Search-engine files | `website/public/sitemap.xml`, `website/public/robots.txt` |
| Styling and responsive rules | `website/src/index.css` |
| Build settings and SPA fallback | `website/vite.config.js` |
| GitHub Pages automation | `.github/workflows/deploy-pages.yml` |
| AWS infrastructure | `infra/aws/cloudformation.yml` |
| Windows AWS deploy | `infra/aws/deploy.ps1` |
| macOS/Linux AWS deploy | `infra/aws/deploy.sh` |
| DNS notes | `infra/aws/CLOUDFLARE-DNS.md` |

## 5. SOP — make a normal website change

Use this for company details, team members, portfolio information, page copy, links, or images.

1. Pull the latest `master` branch and confirm the working tree does not contain someone else's unfinished changes.
2. In `website/`, run `npm ci`.
3. Run `npm run dev` and open the URL printed by Vite.
4. Edit the relevant file using the map above.
5. Check the changed page on desktop and mobile. Check navigation, spelling, image cropping, and every altered link.
6. Run `npm run lint` and `npm run build`.
7. Commit with a specific message and push to GitHub.
8. Deploy the same commit to AWS using Section 8. A GitHub push alone does not update the company domain.
9. Verify the production URL in a private/incognito window and record the change in the handoff log.

Obtain business approval before publishing financial performance, investment claims, personnel details, legal copy, or investor-facing downloads.

## 6. SOP — publish news or a blog through `/admin`

The screen-level instructions are in `website/ADMIN.md`.

1. Sign in at `/admin` from a trusted company computer.
2. In **Settings**, add a fine-grained GitHub token limited to this repository with **Contents: Read and write**.
3. Create or edit the item and preview all fields, dates, links, PDFs, and images.
4. Select **Publish live**. This commits JSON/assets to `master`.
5. Confirm the commit appears in GitHub and the GitHub Pages workflow completes.
6. Run the AWS deployment in Section 8 so it appears on `avidrealtypartners.com`.
7. Verify the public listing and article detail page.
8. Clear the GitHub token from Settings or close the entire browser session. Revoke it when no longer needed.

Drafts are kept in browser session storage and can disappear when the session ends. The browser is not a durable draft system.

## 7. SOP — add or replace images and PDFs

1. Use web-ready JPG, PNG, or WebP images with descriptive filenames. Compress large images before committing.
2. Put team photos in `website/public/team/`, property photos in `website/public/properties/`, and general page images in `website/public/pages/`.
3. Update the matching path in `website/src/data/assets.js` or the content object that uses the image.
4. Put public reports in `website/public/blogs/` unless the relevant page already uses another folder.
5. Check desktop and mobile cropping and confirm meaningful images have useful alternative text.
6. Run lint/build, commit, push, deploy to AWS, and verify production.

Scripts under `website/scripts/` are regeneration/migration tools, not required for ordinary edits. Some download files, overwrite generated assets, rely on gitignored source folders, or remove intermediate files. Review a script before running it and inspect `git diff` afterward.

## 8. SOP — deploy to the production company domain

### Prerequisites

- Node.js 22 and npm
- AWS CLI authenticated to the correct company account
- Permission for CloudFormation, S3, CloudFront, and ACM resources
- Reviewed source at the exact commit intended for production

Production identifiers currently documented in the repository:

- AWS region: `us-east-1`
- CloudFormation stack: `avidrealtypartners-site`
- CloudFront hostname: `d3x0lr2nj2q78.cloudfront.net`
- Domains: `avidrealtypartners.com` and `www.avidrealtypartners.com`

From the repository root on Windows:

```powershell
aws sts get-caller-identity
Set-Location infra/aws
.\deploy.ps1
```

The script performs a clean npm install, production build, CloudFormation deployment, S3 sync, HTML cache override, and CloudFront invalidation.

After it finishes, verify:

1. <https://avidrealtypartners.com>
2. <https://www.avidrealtypartners.com>
3. A deep URL such as `/portfolio` opened directly in a private window
4. The page or content just changed
5. The browser developer console has no new errors
6. Forms render; use a business-approved test address before sending a test

Do not edit files directly in S3. A later deployment will overwrite them and the repository will no longer match production.

## 9. GitHub Pages behavior

`.github/workflows/deploy-pages.yml` runs after pushes to `master` or `main`. It builds with a `/AvidRealty/` base path and uses Actions secrets named `VITE_ADMIN_PASSWORD` and `VITE_CRAIG_PASSWORD`.

Treat GitHub Pages as a secondary/demo deployment unless management formally changes the architecture. It is not the AWS-backed company-domain deployment.

## 10. Forms and inquiry routing

`website/src/utils/submitForm.js` posts from the visitor's browser to FormSubmit.co.

Current source routing:

- Primary: `investors@avidrealtypartners.com`
- CC: `craig@avidrealtypartners.com`, `luis@avidrealtypartners.com`, `eddy@avidrealtypartners.com`

Contact, Invest, Report, Think Big, and newsletter experiences use this integration. Personnel changes require updating this file, redeploying, and testing. Check whether FormSubmit requests new activation when the primary address changes.

Quarterly test procedure:

1. Get approval to send a test containing no sensitive personal data.
2. Submit one contact-form test and one newsletter test.
3. Confirm delivery to the primary mailbox and intended CC recipients.
4. Confirm spam filtering did not quarantine the messages.
5. Delete test messages according to company policy and record the result.

## 11. Security limitations

The current `/admin` login is a client-side convenience gate, not server-side authentication. Values prefixed with `VITE_` are compiled into browser JavaScript and must not be considered secrets. The GitHub token, not the admin password, authorizes repository changes.

- Never put confidential information in frontend environment variables or the admin interface.
- Use a fine-grained, short-lived GitHub token limited to this repository.
- Never grant that token organization administration, workflow, package, or unrelated repository access.
- Revoke tokens at staff departure or immediately after suspected exposure.
- Protect AWS, Cloudflare, registrar, GitHub, and email accounts with MFA.
- Use named accounts and the company password manager rather than shared passwords.
- Replace the client-only admin with a properly authenticated CMS/server-side admin before broader staff use.

## 12. Rollback and recovery

### Bad content or code deployment

1. Identify the last known-good Git commit.
2. Prefer `git revert <bad-commit>` so shared history remains intact.
3. Push the revert.
4. Run the AWS production deployment.
5. Verify the affected route and a direct deep link in a private window.

### Company domain unavailable

Check in this order:

1. Cloudflare records for `@` and `www` still point to the documented CloudFront hostname and remain DNS-only unless intentionally changed.
2. Domain registration is active and not expired.
3. ACM certificate in `us-east-1` is issued and associated with CloudFront.
4. CloudFront distribution is enabled and its origin is healthy.
5. S3 contains `index.html` and remains private behind CloudFront Origin Access Control.
6. CloudFormation stack events show no failed update.

Do not delete/recreate DNS, certificate, distribution, bucket, or CloudFormation resources during diagnosis without an approved recovery plan.

### Forms stop arriving

1. Confirm source recipients are valid company mailboxes.
2. Check spam/quarantine and mail rules.
3. Check the browser console/network response for FormSubmit errors without real customer data.
4. Confirm FormSubmit activation for the primary address.
5. If the service is unavailable, publish a temporary approved company-email fallback.

## 13. Routine maintenance

### Monthly

- Open the homepage and every top-navigation page on desktop and mobile.
- Check AppFolio, social, PDF, phone, and email links.
- Review GitHub security alerts and failed Actions runs.
- Confirm recent inquiries reach the intended employees.

### Quarterly

- Complete the form-delivery test in Section 10.
- Review team, portfolio, performance statistics, office information, legal pages, and copyright year with the business owner.
- Review AWS billing and unexpected usage.
- Confirm domain renewal, DNS ownership, certificate health, and backup-owner access.
- Run `npm outdated` for awareness; update in a branch and test before merging.
- Revoke unused tokens and former-employee access.

### Annually

- Conduct an ownership/access drill with primary and backup owners.
- Review privacy, terms, accessibility, analytics/consent needs, and investment claims with the appropriate reviewers.
- Restore from a known-good Git commit outside production to confirm the repository is sufficient for recovery.

## 14. Release checklist

- [ ] Business owner approved investor-facing, financial, personnel, and legal changes
- [ ] No credentials, tokens, customer data, or private documents entered Git
- [ ] Desktop and mobile pages reviewed
- [ ] Changed links and files opened successfully
- [ ] `npm run lint` passed
- [ ] `npm run build` passed
- [ ] Commit pushed to GitHub
- [ ] GitHub Actions result checked
- [ ] AWS production deploy completed
- [ ] Company domain and direct deep link verified privately
- [ ] Change recorded below

## 15. Change and handoff log

| Date | Person | Change or verification | Commit/release | Result/notes |
|---|---|---|---|---|
| 2026-08-10 | Kudzai Madembo | Initial operational handoff created |  | Complete ownership/access fields before departure |

## 16. Known gaps to resolve

1. **Production automation:** `/admin` and a GitHub push do not automatically deploy the AWS-backed company domain. Add a reviewed AWS workflow or retain the manual step.
2. **Repository ownership:** the configured repository is under a personal GitHub account. Move it to company control or establish company administrators.
3. **Admin security:** the frontend-only password gate is not strong authentication. Replace it with a properly authenticated CMS/admin service.
4. **Environment parity:** GitHub Pages supplies admin variables through Actions secrets, while manual AWS builds rely on the deploying machine's local environment. Define one company-controlled production configuration process.
5. **Inquiry dependency:** forms rely on a third-party relay and email rather than a company-owned backend/CRM. Define monitoring, retention, consent, and fallback ownership.
6. **Historical infrastructure note:** `infra/aws/README.md` says AWS root MFA was disabled. The company owner must verify the current state and update the note rather than assuming it remains true.
7. **Lint debt:** as of August 10, 2026, `npm run lint` reports eight existing errors in `AdminBlogEdit.jsx`, `AdminSettings.jsx`, `Button.jsx`, `content.js`, and `vite.config.js`. The production build succeeds, but these errors should be fixed so lint can be used as a reliable release gate.

When a gap is resolved, update this guide in the same change as the system.
