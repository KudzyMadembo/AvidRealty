/**
 * Compress and resize public images used by the live site (Pillow via Python).
 * Usage: node scripts/optimize-images.mjs
 */
import { existsSync, readdirSync, statSync, unlinkSync, writeFileSync, readFileSync } from 'node:fs';
import { dirname, extname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync, execSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const pub = join(root, 'public');
const pyScript = join(__dirname, '_optimize_one.py');

const TARGET_DIRS = [
  join(pub, 'pages'),
  join(pub, 'team'),
  join(pub, 'properties'),
  join(pub, 'webinars'),
];

const SINGLE_FILES = [
  join(pub, 'hero.jpg'),
  join(pub, 'logo.png'),
  join(pub, 'favicon.png'),
];

const REMOVE_DIRS = [
  join(pub, 'Portfolio'),
  join(pub, 'hero'),
  join(pub, 'blog-sources'),
];

const REMOVE_FILES = [
  join(pub, 'properties', 'The Reserve at Heritage', 'IMG_6265.JPG'),
  join(pub, 'properties', 'Breadmore', 'File Nov 18, 12 32 28 PM.jpeg'),
  join(pub, 'properties', 'Woodglen Village', 'Woodglen Village - Pic 4.jpg'),
];

function maxWidthFor(file) {
  const rel = relative(pub, file).replace(/\\/g, '/');
  if (rel.startsWith('pages/')) return 1600;
  if (rel.startsWith('team/')) return 480;
  if (rel.startsWith('properties/')) return 1200;
  if (rel.startsWith('webinars/')) return 1000;
  if (rel === 'favicon.png') return 128;
  if (rel === 'logo.png') return 840;
  return 1600;
}

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (/\.(jpe?g|png)$/i.test(name)) out.push(p);
  }
  return out;
}

function rmRecursive(dir) {
  if (!existsSync(dir)) return;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) rmRecursive(p);
    else unlinkSync(p);
  }
  try {
    execSync(`rmdir /s /q "${dir}"`, { stdio: 'ignore', shell: true });
  } catch {
    // ignore
  }
}

writeFileSync(
  pyScript,
  `from PIL import Image
import sys
from pathlib import Path

path = Path(sys.argv[1])
max_w = int(sys.argv[2])
img = Image.open(path)
img = img.convert("RGBA") if path.suffix.lower() == ".png" and img.mode in ("P", "LA") else img

if img.width > max_w:
    ratio = max_w / img.width
    img = img.resize((max_w, max(1, int(img.height * ratio))), Image.Resampling.LANCZOS)

ext = path.suffix.lower()
if ext in (".jpg", ".jpeg"):
    if img.mode in ("RGBA", "P"):
        img = img.convert("RGB")
    img.save(path, "JPEG", quality=78, optimize=True, progressive=True)
elif ext == ".png":
    img.save(path, "PNG", optimize=True)
else:
    img.save(path)
print(f"{path.name}:{img.size[0]}x{img.size[1]}")
`,
);

console.log('Removing unused public assets…');
for (const dir of REMOVE_DIRS) {
  if (existsSync(dir)) {
    rmRecursive(dir);
    console.log(`Removed dir: ${relative(pub, dir)}`);
  }
}
for (const file of REMOVE_FILES) {
  if (existsSync(file)) {
    unlinkSync(file);
    console.log(`Removed file: ${relative(pub, file)}`);
  }
}

console.log('\nOptimizing images…');
const files = [
  ...TARGET_DIRS.flatMap((d) => walk(d)),
  ...SINGLE_FILES.filter((f) => existsSync(f)),
];

let savedTotal = 0;
for (const file of files) {
  const before = statSync(file).size;
  const width = maxWidthFor(file);
  try {
    execFileSync('python', [pyScript, file, String(width)], { stdio: 'pipe' });
    const after = statSync(file).size;
    savedTotal += Math.max(0, before - after);
    const rel = relative(pub, file).replace(/\\/g, '/');
    console.log(`OK ${rel}  ${Math.round(before / 1024)}KB → ${Math.round(after / 1024)}KB`);
  } catch (err) {
    console.error(`FAIL ${relative(pub, file)}: ${err.stderr?.toString() || err.message}`);
  }
}

try {
  unlinkSync(pyScript);
} catch {
  // ignore
}

console.log(`\nDone. Optimized ${files.length} images. Saved ~${Math.round(savedTotal / 1024)}KB.`);
