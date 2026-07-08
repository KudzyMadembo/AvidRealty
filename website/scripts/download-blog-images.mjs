import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const pub = join(root, 'public');
const sourceDir = join(pub, 'blog-sources');
const pages = join(pub, 'pages');
const force = process.argv.includes('--force');

mkdirSync(sourceDir, { recursive: true });
mkdirSync(pages, { recursive: true });

// Unsplash License — free for commercial use: https://unsplash.com/license
// Chosen to differ from homepage hero images (home-hero-1/2/3).
const sources = [
  {
    file: 'blog-index.jpg',
    page: 'blog.jpg',
    url: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — financial research and documents',
  },
  {
    file: 'outlook-2026.jpg',
    page: 'blog-outlook-2026.jpg',
    url: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — city skyline at night',
  },
  {
    file: 'outlook-2025.jpg',
    page: 'blog-outlook-2025.jpg',
    url: 'https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — stock market chart',
  },
  {
    file: 'outlook-2024-mid.jpg',
    page: 'blog-outlook-2024-mid.jpg',
    url: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — modern apartment pool amenity',
  },
  {
    file: 'outlook-2024.jpg',
    page: 'blog-outlook-2024.jpg',
    url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — apartment living room interior',
  },
];

async function download(url, dest) {
  const res = await fetch(url, { redirect: 'follow' });
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(dest, buf);
  return buf.length;
}

function resize(input, output, width) {
  execSync(`npx --yes sharp-cli resize ${width} --input "${input}" --output "${output}"`, {
    stdio: 'pipe',
    cwd: root,
  });
  const size = statSync(output).size;
  if (size < 10000) throw new Error(`File too small (${size} bytes): ${output}`);
  return size;
}

for (const item of sources) {
  const source = join(sourceDir, item.file);
  const dest = join(pages, item.page);

  try {
    if (force && existsSync(source)) rmSync(source);

    if (!existsSync(source)) {
      const bytes = await download(item.url, source);
      console.log(`Downloaded ${item.file} (${Math.round(bytes / 1024)} KB)`);
    } else {
      console.log(`Using cached ${item.file}`);
    }

    const bytes = resize(source, dest, 1920);
    console.log(`OK ${item.page} (${Math.round(bytes / 1024)} KB)`);
  } catch (err) {
    console.error(`FAIL ${item.page}: ${err.message}`);
    process.exitCode = 1;
  }
}

writeFileSync(
  join(sourceDir, 'ATTRIBUTION.md'),
  `# Blog & outlook hero images\n\nLicensed under the Unsplash License (https://unsplash.com/license).\nFree for commercial use; no attribution required.\n\n${sources.map((s) => `- ${s.page}: ${s.credit}`).join('\n')}\n`,
);
