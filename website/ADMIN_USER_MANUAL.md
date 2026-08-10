# Avid Realty Partners Content Admin - User Manual

- **For:** Approved employees who publish company news and blog content
- **Admin address:** <https://avidrealtypartners.com/admin>
- **Last verified:** August 10, 2026
- **Business content approver:** ____________________
- **Technical support owner:** ____________________

This manual explains how to use the website's Content Admin without editing code. It covers sign-in, GitHub publishing access, news, written blogs, PDF blogs, images, drafts, deletion, password changes, production verification, and troubleshooting.

Never place investor records, customer lists, passwords, access tokens, private reports, or other confidential information in the website admin.

## 1. Before you begin

You need:

- An approved **Admin** or **Craig** website account.
- A company-managed GitHub account with authorized access to `KudzyMadembo/AvidRealty`.
- A fine-grained GitHub personal access token limited to the AvidRealty repository with **Contents: Read and write** permission.
- Business approval for financial results, investment claims, personnel information, legal language, reports, and other investor-facing content.
- A trusted company computer and reliable internet connection.

The website admin does not maintain a permanent draft library. Drafts are kept in the current browser session and can disappear when the session ends. Prepare long articles in an approved company document first, then copy the approved version into the admin.

## 2. Sign in

1. Open <https://avidrealtypartners.com/admin>.
2. Select **Admin** or **Craig**.
3. Enter the password for that account.
4. Select **Sign in**.

After signing in, the left menu contains:

- **Dashboard** - content overview and publishing-access warning.
- **News** - acquisition announcements and company updates.
- **Blog Posts** - written articles and new PDF-based posts.
- **Settings** - password and GitHub token controls.
- **View live site** - opens the public website.
- **Sign out** - ends the admin login session.

On a smaller screen, Dashboard, News, and Blog Posts appear in the top navigation. Open Settings on a desktop-sized screen if it is not visible in the small-screen menu.

## 3. Connect GitHub before publishing

The website password opens the admin screen. The GitHub token is the permission that actually allows content to be written to the repository.

### Create a fine-grained token

1. Sign in to the approved company GitHub account.
2. Open **Settings → Developer settings → Personal access tokens → Fine-grained tokens**.
3. Create a token with a short expiration date.
4. Limit repository access to **AvidRealty only**.
5. Under repository permissions, grant **Contents: Read and write**.
6. Do not grant organization administration, workflow, package, billing, or unrelated repository access.
7. Copy the token immediately and store it only in the company-approved password manager.

### Add the token to the admin

1. Open **Settings** in the website admin.
2. Paste the token into **GitHub Personal Access Token**.
3. Select **Save token**.
4. Confirm the green message: **Token saved. You can now publish content.**

The token is stored only for the current browser session. Before leaving a shared computer, return to Settings and select **Clear**. Signing out by itself should not be treated as proof that the token was removed.

## 4. Understand drafts and publishing

There are three different states:

| Action | What it does | Visible publicly? |
|---|---|---|
| **Save draft** | Saves the current item in this browser session | No |
| **Delete** | Removes an item from the browser's working list | No, not until Publish all |
| **Publish live / Publish all** | Commits the current content list and uploaded files to GitHub | GitHub copy updates; company domain still needs AWS deployment |

Important rules:

- Closing the browser session can remove unpublished drafts.
- **Publish all** publishes the entire working list, including deletions.
- Publishing one edited item also writes the full current list for that content type.
- Do not have two employees edit the same content type at the same time. The last published list can overwrite the other person's changes.
- After a green Published message, the company domain is not fully updated until the technical owner deploys the same GitHub commit to AWS.

## 5. Create a news item

1. Select **News**.
2. Select **New item**.
3. Complete the fields:
   - **Date** - the public announcement date.
   - **Headline** - required; use the approved public title.
   - **Summary** - optional short description shown on the News page.
   - **External link** - optional full `https://` address for a press release or approved source.
4. Recheck names, property names, locations, financial claims, date, spelling, and the external link.
5. Select **Save draft** if approval or review is still pending.
6. Select **Publish live** only when the item is approved and the GitHub token is connected.
7. Wait for the green Published message.
8. Ask the technical owner to deploy the new GitHub commit to AWS.
9. Verify the item at <https://avidrealtypartners.com/news>.

If an external link is used, open it in a separate tab before publishing and confirm it goes directly to the intended public page.

## 6. Edit or delete news

### Edit

1. Open **News**.
2. Select the pencil icon beside the item.
3. Make the approved correction.
4. Select **Publish live**.
5. Request the AWS deployment and verify the public News page.

### Delete

1. Open **News**.
2. Select the trash icon beside the item.
3. Confirm **Delete this news item?**
4. Review the remaining list carefully.
5. Select **Publish all** to make the deletion part of the GitHub content.
6. Request the AWS deployment and verify the item is gone from the company domain.

Deleting without selecting Publish all affects only the current browser's draft list.

## 7. Choose the correct blog type

Open **Blog Posts**, select **New post**, then choose one mode:

- **Write article** - create the complete article with paragraphs, headings, quotations, lists, and images.
- **Upload PDF** - attach a complete approved PDF and create a short teaser for the blog listing.

Historical PDF outlook reports that were built into the site separately may not appear in the admin list. Do not delete or replace those files through GitHub unless the technical owner confirms the correct procedure.

## 8. Create a written blog article

1. Open **Blog Posts → New post**.
2. Select **Write article**.
3. Complete the main information:
   - **Title** - required and approved for public use.
   - **URL slug** - created from the title; keep it short, lowercase, and descriptive.
   - **Date** - publication date.
   - **Author** - approved public author name.
   - **Category** - use an existing category when possible.
   - **Cover image** - upload an approved JPG, PNG, WebP, or GIF.
   - **Excerpt** - a short summary used on blog cards.
4. Build the article using the content buttons:
   - **Paragraph** - normal body copy.
   - **Heading** - a section heading inside the article.
   - **Quote** - quotation plus optional author/source.
   - **List** - add items and select **Numbered list** when order matters.
   - **Image** - upload an approved image and enter meaningful alt text.
5. Use the up and down arrows to reorder content blocks.
6. Use the trash icon on a block only after confirming it is no longer needed.
7. Select **Save draft** while reviewing.
8. Compare the admin content with the business-approved source document.
9. Select **Publish live**.
10. Wait until uploads finish and the green Published message appears.
11. Request the AWS production deployment.
12. Verify the blog card, article page, images, headings, lists, links, author, and date on the company domain.

### URL slug rule

The slug becomes part of the public article address, such as `/blog/market-update`. Do not change the slug of an already published article without technical review; existing bookmarks and search-engine links may break.

## 9. Create a PDF blog post

1. Open **Blog Posts → New post**.
2. Select **Upload PDF**.
3. Complete **Title**, **URL slug**, **Date**, **Author**, and **Category**.
4. Add an approved cover image.
5. Under **PDF file**, choose the final approved PDF.
6. In **Teaser**, add approximately two short paragraphs. These appear on the blog listing before the reader opens the full post and PDF.
7. Confirm the PDF itself contains the correct final version, readable charts, required disclosures, and no tracked changes or internal comments.
8. Select **Publish live** and allow the PDF, cover, teaser images, and content to finish uploading.
9. Do not close the browser while the status says **Uploading** or **Publishing**.
10. After the green Published message, request the AWS deployment.
11. Verify the blog card, teaser, post page, and PDF link on the company domain.

Compress unusually large PDFs and images before uploading. If publishing fails after one or more files upload, do not keep clicking Publish repeatedly; record the error and contact the technical owner.

## 10. Edit or delete blog posts

### Edit

1. Open **Blog Posts**.
2. Select the pencil icon beside the post.
3. Keep the existing slug unless the technical owner approves a URL change.
4. Make the approved edit.
5. Select **Publish live**, request AWS deployment, and verify the public page.

### Delete

1. Open **Blog Posts**.
2. Select the trash icon beside the post.
3. Confirm **Delete this blog post?**
4. Review the remaining list.
5. Select **Publish all**.
6. Request AWS deployment and verify removal.

Deleting the post entry does not necessarily remove previously uploaded PDF or image files from GitHub. Ask the technical owner to review unused files rather than attempting technical cleanup from the admin.

## 11. Image and PDF quality checklist

Before publishing:

- Confirm the company owns the asset or has documented permission to use it.
- Remove private metadata, internal comments, tracked changes, and confidential information.
- Use a clear, properly cropped cover image.
- Compress files for web use without making text or charts unreadable.
- Use descriptive filenames without unusual symbols.
- Add useful alt text describing the purpose or content of article images.
- Confirm names, titles, property locations, chart dates, legends, and required disclosures.
- Never upload working files, source spreadsheets, private investor reports, or documents intended only for internal use.

## 12. Change your admin password

1. Open **Settings**.
2. Under **Change password**, enter the current password.
3. Enter a new password of at least eight characters.
4. Enter it again under **Confirm new password**.
5. Select **Update password**.

Important: the changed password is stored only in that browser. It does not automatically change the default password for other computers or users. Clearing browser data may return that browser to the deployed default. For a company-wide password change or recovery, contact the technical owner.

## 13. Finish every publishing session safely

1. Verify the intended content was committed successfully.
2. Record the item title, content type, date, approver, and publishing result.
3. Notify the technical owner that an AWS production deployment is required.
4. Open **Settings** and select **Clear** under the GitHub token section.
5. Confirm the token-removed message.
6. Select **Sign out**.
7. Close the browser window on a shared computer.

Revoke the GitHub token from GitHub when it expires, when the work is complete, when a device is lost, or when an employee leaves the company.

## 14. Verify production

Publishing is complete only after all of these are true:

- [ ] The admin displayed a green Published message.
- [ ] The GitHub commit exists and the GitHub Pages workflow completed.
- [ ] The technical owner deployed that commit to AWS.
- [ ] The item appears correctly at `https://avidrealtypartners.com`.
- [ ] Direct article/PDF links work in a private browser window.
- [ ] Images render correctly on desktop and mobile.
- [ ] Names, dates, claims, links, and disclosures match the approved source.
- [ ] The GitHub token was cleared from the admin session.

Do not announce that content is live based only on the green admin message.

## 15. Troubleshooting

| Problem | What to do |
|---|---|
| Sign-in says incorrect password | Confirm the selected account. If the password worked on another computer, remember browser-local password changes do not transfer. Contact the technical owner; do not repeatedly guess. |
| Dashboard says GitHub token required | Open Settings, add an approved fine-grained token, and save it. |
| Token says invalid | Confirm it is copied completely, has not expired, and belongs to the intended GitHub account. Create a replacement if necessary. |
| Publish says resource not found or forbidden | The token may lack AvidRealty repository access or Contents: Read and write. Contact the repository administrator. |
| Publish button is disabled | Enter a title and wait for any current publishing process to finish. PDF mode also requires an attached PDF. |
| Draft disappeared | Browser-session drafts are temporary. Recover the approved source document and recreate the draft. |
| Wrong content was deleted | Do not select Publish all. Close the session and reopen the deployed list. If already published, contact the technical owner for Git rollback. |
| Green Published message but company site is unchanged | The GitHub update still needs the separate AWS deployment. Contact the technical owner. |
| Upload or publishing stops partway | Keep the error message, filename, title, and time. Do not publish repeatedly. Contact the technical owner to inspect GitHub for partial file uploads. |
| Public article shows an old version | Confirm AWS deployed the latest commit, then check in a private window. CloudFront may need invalidation by the technical owner. |
| Image is cropped badly | Replace it with a more suitable landscape cover or ask the technical owner for image help. |
| PDF opens incorrectly | Stop promotion of the link, preserve the approved source, and have the technical owner replace or roll back the file. |

## 16. When to stop and escalate

Stop publishing and contact the business approver or technical owner when:

- You are unsure whether content is approved for public release.
- Financial results, investment performance, legal language, or disclosures conflict with the approved source.
- A token, password, private document, or customer/investor information may have been exposed.
- GitHub reports a conflict, forbidden action, missing repository, or unexpected account.
- Publishing partially succeeds or creates duplicate/incorrect content.
- The wrong item was published or deleted.
- The production website, admin, forms, or PDF links appear unavailable.

Include the page, content title, approximate time, exact visible error message, and what you clicked immediately before the problem. Never send passwords or tokens in email or chat.

## 17. Quick publishing checklist

- [ ] Content has documented business approval.
- [ ] Names, dates, claims, links, and disclosures were checked.
- [ ] Correct News, Write article, or Upload PDF workflow selected.
- [ ] Slug checked and preserved for existing articles.
- [ ] Images/PDF are final, public-safe, compressed, and approved.
- [ ] GitHub token is limited to AvidRealty and Contents: Read and write.
- [ ] Green Published message received.
- [ ] Technical owner requested to deploy AWS production.
- [ ] Company-domain page verified privately on desktop and mobile.
- [ ] GitHub token cleared and admin session signed out.

For infrastructure recovery, code changes, repository ownership, DNS, AWS, or advanced security procedures, use the main `WEBSITE_HANDOFF.md` and contact the designated technical owner.
