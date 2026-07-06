import { existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const pub = join(root, 'public');
const pages = join(pub, 'pages');
const properties = join(pub, 'properties');
const portfolio = join(properties, 'Terrence Peekins row');
const woodglen = join(properties, 'Woodglen Village');
const broadmoor = join(properties, 'Breadmore');
const webinars = join(pub, 'webinars');

mkdirSync(pages, { recursive: true });

function resize(input, output, width) {
  if (!existsSync(input)) {
    throw new Error(`Missing source image: ${input}`);
  }
  execSync(`npx --yes sharp-cli resize ${width} --input "${input}" --output "${output}"`, {
    stdio: 'pipe',
    cwd: root,
  });
  const size = statSync(output).size;
  if (size < 10000) throw new Error(`File too small (${size} bytes): ${output}`);
  return size;
}

// Page heroes sourced only from Avid-owned assets in public/ (properties, hero, webinars).
const pageSources = {
  'about.jpg': join(portfolio, 'terraces-perkins-rowe.jpg'),
  'why-avid.jpg': join(pub, 'hero.jpg'),
  'investment-approach.jpg': join(portfolio, 'pearl-at-midtown.jpg'),
  'track-record.jpg': join(woodglen, 'front 07-06-26.jpg'),
  'team.jpg': join(portfolio, 'pines-at-woodcreek.jpg'),
  'portfolio.jpg': join(portfolio, 'reserve-at-heritage.jpg'),
  'careers.jpg': join(portfolio, 'auxo-at-memorial.jpg'),
  'think-big.jpg': join(pub, 'hero.jpg'),
  'report.jpg': join(webinars, '50k-cash.jpg'),
  'webinar.jpg': join(webinars, '50k-cash.jpg'),
  'blog.jpg': join(portfolio, 'pearl-at-midtown.jpg'),
  'events.jpg': join(portfolio, 'terraces-perkins-rowe.jpg'),
  'news.jpg': join(pub, 'hero.jpg'),
  'videos.jpg': join(webinars, '50k-cash.jpg'),
  'contact.jpg': join(portfolio, 'pines-at-woodcreek.jpg'),
  'research.jpg': join(broadmoor, 'broadmoor.jpg'),
  'home-platform.jpg': join(portfolio, 'pearl-at-midtown.jpg'),
  'home-hero-1.jpg': join(portfolio, 'terraces-perkins-rowe.jpg'),
  'home-hero-2.jpg': join(portfolio, 'auxo-at-memorial.jpg'),
  'home-hero-3.jpg': join(portfolio, 'reserve-at-heritage.jpg'),
};

for (const [file, source] of Object.entries(pageSources)) {
  const dest = join(pages, file);
  try {
    const bytes = resize(source, dest, 1600);
    console.log(`OK ${file} (${Math.round(bytes / 1024)} KB) from ${source.replace(root + '\\', '').replace(root + '/', '')}`);
  } catch (err) {
    console.error(`FAIL ${file}: ${err.message}`);
    process.exitCode = 1;
  }
}

console.log('All page hero images rebuilt from Avid-owned assets.');
