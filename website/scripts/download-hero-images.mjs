import { existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const pub = join(root, 'public');
const heroDir = join(pub, 'hero');
const pages = join(pub, 'pages');

mkdirSync(heroDir, { recursive: true });
mkdirSync(pages, { recursive: true });

// Unsplash License: free for commercial use, no attribution required.
// https://unsplash.com/license
const heroSources = [
  {
    file: 'hero-acquisition.jpg',
    page: 'home-hero-1.jpg',
    url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — luxury apartment community',
  },
  {
    file: 'hero-execution.jpg',
    page: 'home-hero-3.jpg',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — city skyline',
  },
  {
    file: 'hero-cost-basis.jpg',
    page: 'home-hero-2.jpg',
    url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2400&q=85',
    credit: 'Unsplash — modern multifamily building',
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

for (const item of heroSources) {
  const source = join(heroDir, item.file);
  const dest = join(pages, item.page);

  try {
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

const attribution = `# Homepage hero images

Licensed under the Unsplash License (https://unsplash.com/license):
free for commercial and non-commercial use; no permission or attribution required.

| File | Source |
|------|--------|
${heroSources.map((h) => `| ${h.file} | ${h.credit} |`).join('\n')}
`;

writeFileSync(join(heroDir, 'ATTRIBUTION.md'), attribution);
console.log('Homepage hero images ready.');
