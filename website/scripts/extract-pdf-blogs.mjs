import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PDFParse } from 'pdf-parse';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const blogDir = join(root, 'public', 'blogs');
const outFile = join(root, 'src', 'data', 'blogPosts.js');

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function parseFilename(file) {
  const base = file.replace(/\.pdf$/i, '').replace(/\s*Avid Realty Partners\s*$/i, '').trim();
  const dateMatch = base.match(/- (\d{1,2})-(\d{1,2})-(\d{2,4})$/);
  let title = base;
  let isoDate = '2024-01-01';
  let displayDate = 'January 1, 2024';

  if (dateMatch) {
    title = base.slice(0, dateMatch.index).trim();
    const [, mm, dd, yy] = dateMatch;
    const year = yy.length === 2 ? 2000 + Number(yy) : Number(yy);
    const month = Number(mm);
    const day = Number(dd);
    isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    displayDate = `${MONTHS[month - 1]} ${day}, ${year}`;
  }

  title = title
    .replace(/\bmid-Year\b/i, 'Mid-Year')
    .replace(/\bmid year\b/i, 'Mid-Year')
    .replace(/\bUpdate\b$/i, 'Outlook');

  const slug = title
    .toLowerCase()
    .replace(/['']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);

  return { title, slug, isoDate, displayDate, pdf: `/blogs/${file}` };
}

function shouldSkipLine(line) {
  if (!line.trim()) return true;
  if (/^--\s*\d+\s+of\s+\d+\s*--$/i.test(line)) return true;
  if (/^AVID REALTY PARTNERS Issue/i.test(line)) return true;
  if (/^AVID REALTY PARTNERS\s*\|/i.test(line)) return true;
  if (/^Avid Realty Partners\s*[–-]\s*(January|February|March|April|May|June|July|August|September|October|November|December)/i.test(line)) return true;
  if (/^AVID ANALYTICS/i.test(line)) return true;
  if (/^Avid\s*$/i.test(line)) return true;
  if (/^Analytics\s*$/i.test(line)) return true;
  if (/^cr\s*$/i.test(line)) return true;
  if (/^Issue\s+\d/i.test(line)) return true;
  if (/^Figure\s+\d+/i.test(line)) return true;
  if (/^Source:/i.test(line)) return true;
  if (/^Note:/i.test(line) && /graph|present value/i.test(line)) return true;
  if (/^SEO/i.test(line)) return true;
  if (/^Meta Description/i.test(line)) return true;
  if (/^Meta Keywords/i.test(line)) return true;
  if (/^WordPress/i.test(line)) return true;
  if (/^LinkedIn Post/i.test(line)) return true;
  if (/^Focus Keyword/i.test(line)) return true;
  if (/^#\w/.test(line)) return true;
  if (/^https?:\/\//i.test(line)) return true;
  if (/^[▪•●]\s*$/.test(line)) return true;
  if (/^[-+]?\d+(\.\d+)?%?$/.test(line.trim())) return true;
  if (/^[\d.%\s-]+$/.test(line) && line.length < 40) return true;
  if (/^\d{4}\s+\d{4}\s+\d{4}/.test(line)) return true;
  if (/^(Headline|Average of|Last \d|Annualized|Pricing Vs|Motor Vehicles|Farm Products|Animal Feeds|Dairy|Meats|Pharma|Industrial|Lumber|Steel|Crude|Gasoline|Rents|Avg Hourly|CPI)/i.test(line)) return true;
  return false;
}

function isQuoteAttribution(line) {
  return /^[―—-]\s*.+/.test(line.trim());
}

const HEADING_PATTERNS = [
  /^202\d Outlook Scorecard/i,
  /^2023 Outlook Scorecard:/i,
  /^202\d Economic and Multifamily Outlook.*Top 10 List/i,
  /^With 2024 now more than half over/i,
  /^Inflation Status Check:/i,
  /^Inflation: Much Progress Made/i,
  /^Inflation: The Battle is Won/i,
  /^Revisiting the Root Causes of Inflation/i,
  /^Background: Revisiting the Root Causes/i,
  /^Interest Rates Likely Going Lower/i,
  /^Uncle Sam['']s Finances are a Mess/i,
  /^What does this mean for real estate and multifamily trends/i,
  /^Thank you for reading/i,
  /^The Avid Realty Partners Team:/i,
  /^Avid Realty Partners Corporate Update/i,
  /^Corporate Update$/i,
];

function isStandaloneHeading(text) {
  const t = text.trim();
  if (t.length > 130 || t.length < 8) return false;
  return HEADING_PATTERNS.some((pattern) => pattern.test(t));
}

function isTopTenHeading(text) {
  return /^202\d Economic and Multifamily Outlook.*Top 10 List/i.test(text.trim());
}

function parseNumberedItem(line) {
  const match = line.match(/^([1-9]|10)\.(?!\d)\s*(.+)$/s);
  return match ? match[2].trim() : null;
}

function cleanInline(text) {
  return text
    .replace(/\s+/g, ' ')
    .replace(/#TheFed/g, 'The Fed')
    .replace(/\s+([,.;:!?])/g, '$1')
    .trim();
}

function formatHeading(text) {
  if (/^Corporate Update$/i.test(text.trim())) return 'Avid Realty Partners Corporate Update';
  return cleanInline(text);
}

function mergeLines(lines) {
  const merged = [];
  let current = '';

  const flush = () => {
    if (current.trim()) merged.push(current.trim());
    current = '';
  };

  for (let i = 0; i < lines.length; i += 1) {
    let line = lines[i];

    if (/Outlook Scorecard.*\bfrom$/i.test(line) && /^One Year Ago/i.test(lines[i + 1] ?? '')) {
      flush();
      merged.push(`${line} ${lines[i + 1]}`.trim());
      i += 1;
      continue;
    }

    if (
      parseNumberedItem(line)
      || /^[•▪●-]\s/.test(line)
      || /^----\s*Craig/i.test(line)
      || isQuoteAttribution(line)
      || isStandaloneHeading(line)
    ) {
      flush();
      merged.push(line);
      continue;
    }

    current = current ? `${current} ${line}` : line;
  }

  flush();
  return merged;
}

function normalizePdfText(rawText) {
  return rawText
    .replace(/\\n/g, '\n')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');
}

function parseSections(rawText) {
  const cutMarkers = [
    '\nSEO KEYWORDS',
    '\nSEO Keywords',
    '\nMeta Description',
    '\nWordPress Category',
    '\nLinkedIn Post Copy',
    '\nFocus Keyword',
  ];
  let text = normalizePdfText(rawText);
  for (const marker of cutMarkers) {
    const idx = text.indexOf(marker);
    if (idx > 500) text = text.slice(0, idx);
  }

  const lines = text
    .split('\n')
    .map((l) => l.replace(/\t+/g, ' ').trim())
    .filter((l) => !shouldSkipLine(l));

  const merged = mergeLines(lines);
  const sections = [];
  let quoteBuffer = '';

  const pushListItem = (text, ordered) => {
    const last = sections[sections.length - 1];
    if (last?.type === 'list' && last.ordered === ordered) {
      last.items.push(cleanInline(text));
      return;
    }
    sections.push({ type: 'list', ordered, items: [cleanInline(text)] });
  };

  for (let i = 0; i < merged.length; i += 1) {
    const line = merged[i];
    const next = merged[i + 1] ?? '';

    if (isQuoteAttribution(line)) {
      if (quoteBuffer) {
        sections.push({ type: 'quote', text: cleanInline(quoteBuffer), author: line.replace(/^[―—-]\s*/, '').trim() });
        quoteBuffer = '';
      } else {
        const quoteIdx = sections.length - 1;
        if (quoteIdx >= 0 && sections[quoteIdx].type === 'quote' && !sections[quoteIdx].author) {
          sections[quoteIdx].author = line.replace(/^[―—-]\s*/, '').trim();
        }
      }
      continue;
    }

    if (/^["“]/.test(line) && !quoteBuffer && sections.length === 0) {
      quoteBuffer = line.replace(/^[“"]/, '');
      if (/[”"]$/.test(line)) {
        sections.push({ type: 'quote', text: cleanInline(quoteBuffer.replace(/[”"]$/, '')), author: '' });
        quoteBuffer = '';
      }
      continue;
    }

    if (quoteBuffer) {
      quoteBuffer = `${quoteBuffer} ${line.replace(/[”"]$/g, '')}`;
      if (/[”"]$/.test(line) || isQuoteAttribution(next)) {
        if (!isQuoteAttribution(next)) {
          sections.push({ type: 'quote', text: cleanInline(quoteBuffer), author: '' });
          quoteBuffer = '';
        }
      }
      continue;
    }

    const bulletMatch = line.match(/^[•▪●-]\s+(.*)$/);
    if (bulletMatch) {
      pushListItem(bulletMatch[1], false);
      continue;
    }

    const numberedText = parseNumberedItem(line);
    if (numberedText) {
      pushListItem(numberedText, true);
      continue;
    }

    if (/^----\s*Craig/i.test(line)) {
      sections.push({ type: 'signature', text: cleanInline(line) });
      continue;
    }

    if (isStandaloneHeading(line)) {
      sections.push({ type: 'heading', text: formatHeading(line) });
      continue;
    }

    sections.push({ type: 'paragraph', text: cleanInline(line) });
  }

  return sections.filter((s) => {
    if (s.type === 'heading') return s.text.length > 5;
    if (s.type === 'paragraph') return s.text.length > 20;
    if (s.type === 'list') return s.items.length > 0;
    if (s.type === 'quote') return s.text.length > 10;
    return true;
  });
}

function isSectionHeadingBlock(section) {
  if (section.type === 'heading') return !isTopTenHeading(section.text);
  if (section.type === 'paragraph' && isStandaloneHeading(section.text)) return true;
  return false;
}

function consolidateTopTenList(sections) {
  const headingIdx = sections.findIndex(
    (s) => (s.type === 'heading' && isTopTenHeading(s.text))
      || (s.type === 'paragraph' && isTopTenHeading(s.text)),
  );
  if (headingIdx < 0) return sections;

  const headingSection = sections[headingIdx];
  const before = sections.slice(0, headingIdx);
  if (headingSection.type === 'paragraph') {
    const match = headingSection.text.match(/^(.*?Top 10 List:?)\s*(.*)$/is);
    if (match?.[1]) {
      before.push({ type: 'heading', text: cleanInline(match[1]) });
      if (match[2]?.trim()) before.push({ type: 'paragraph', text: cleanInline(match[2]) });
    } else {
      before.push({ type: 'heading', text: cleanInline(headingSection.text) });
    }
  } else {
    before.push(headingSection);
  }

  let idx = headingIdx + 1;
  const intro = sections[idx]?.type === 'paragraph' && !isStandaloneHeading(sections[idx].text)
    ? sections[idx]
    : null;
  if (intro) idx += 1;

  const items = [];
  while (idx < sections.length) {
    const s = sections[idx];
    if (isSectionHeadingBlock(s)) break;
    if (s.type === 'signature') break;
    if (s.type === 'list' && s.ordered) {
      items.push(...s.items);
      if (items.length >= 10) {
        idx += 1;
        break;
      }
    } else if (s.type === 'paragraph') {
      if (isStandaloneHeading(s.text)) break;
      if (items.length) {
        items[items.length - 1] = `${items[items.length - 1]} ${s.text}`.replace(/\s+/g, ' ').trim();
      } else {
        before.push(s);
      }
    } else if (s.type === 'list' && !s.ordered) {
      break;
    }
    idx += 1;
  }

  const consolidated = [...before];
  if (intro) consolidated.push(intro);
  if (items.length) {
    consolidated.push({ type: 'list', ordered: true, items: items.slice(0, 10) });
  }
  return [...consolidated, ...sections.slice(idx)];
}

function mergeConsecutiveLists(sections) {
  const out = [];
  for (let i = 0; i < sections.length; i += 1) {
    let s = sections[i];
    if (s.type !== 'list') {
      out.push(s);
      continue;
    }
    while (
      sections[i + 1]?.type === 'list'
      && sections[i + 1].ordered === s.ordered
      && !isSectionHeadingBlock(sections[i])
    ) {
      i += 1;
      s = { ...s, items: [...s.items, ...sections[i].items] };
    }
    out.push(s);
  }
  return out;
}

function normalizeSections(sections) {
  const out = [];

  for (let i = 0; i < sections.length; i += 1) {
    let s = sections[i];
    const next = sections[i + 1];

    if (s.type === 'paragraph' && /^Corporate Update\s+/i.test(s.text)) {
      const rest = s.text.replace(/^Corporate Update\s+/i, '');
      out.push({ type: 'heading', text: 'Avid Realty Partners Corporate Update' });
      out.push({ type: 'paragraph', text: cleanInline(rest) });
      continue;
    }

    if (s.type === 'paragraph' && /^Avid Realty Partners Corporate Update\s+/i.test(s.text)) {
      const rest = s.text.replace(/^Avid Realty Partners Corporate Update\s+/i, '');
      out.push({ type: 'heading', text: 'Avid Realty Partners Corporate Update' });
      out.push({ type: 'paragraph', text: cleanInline(rest) });
      continue;
    }

    if (s.type === 'paragraph' && /^202\d Outlook Scorecard/i.test(s.text)) {
      const idx = s.text.search(/\d{4} a wrap|One Year Ago\s+\d{4}/i);
      if (idx > 20) {
        out.push({ type: 'heading', text: cleanInline(s.text.slice(0, idx)) });
        out.push({ type: 'paragraph', text: cleanInline(s.text.slice(idx)) });
        continue;
      }
    }

    if (s.type === 'paragraph' && /^2023 Outlook Scorecard/i.test(s.text)) {
      const idx = s.text.search(/2023 a wrap/i);
      if (idx > 0) {
        out.push({ type: 'heading', text: cleanInline(s.text.slice(0, idx)) });
        out.push({ type: 'paragraph', text: cleanInline(s.text.slice(idx)) });
        continue;
      }
    }

    if (s.type === 'paragraph' && /Outlook Scorecard:/i.test(s.text) && !/^2023 Outlook Scorecard/i.test(s.text)) {
      const idx = s.text.search(/\d{4} a wrap/i);
      if (idx > 0) {
        out.push({ type: 'heading', text: cleanInline(s.text.slice(0, idx)) });
        out.push({ type: 'paragraph', text: cleanInline(s.text.slice(idx)) });
        continue;
      }
    }

    if (s.type === 'paragraph' && isTopTenHeading(s.text)) {
      const match = s.text.match(/^(.*?Top 10 List:?)\s*(.*)$/is);
      if (match?.[1]) {
        out.push({ type: 'heading', text: cleanInline(match[1]) });
        if (match[2]?.trim()) out.push({ type: 'paragraph', text: cleanInline(match[2]) });
        continue;
      }
    }

    if (s.type === 'paragraph' && isStandaloneHeading(s.text)) {
      out.push({ type: 'heading', text: formatHeading(s.text) });
      continue;
    }

    if (s.type === 'list' && s.items.length === 1 && next?.type === 'paragraph' && !isStandaloneHeading(next.text)) {
      s = {
        ...s,
        items: [`${s.items[0]} ${next.text}`.replace(/\s+/g, ' ').trim()],
      };
      i += 1;
    }

    out.push(s);
  }

  return consolidateTopTenList(mergeConsecutiveLists(out));
}

function buildExcerpt(sections) {
  const intro = sections.find((s) => s.type === 'paragraph' && s.text.length > 120);
  if (!intro) return '';
  const text = intro.text.slice(0, 260);
  return text.length < intro.text.length ? `${text}…` : text;
}

function buildPlainContent(sections) {
  return sections
    .map((s) => {
      if (s.type === 'heading') return s.text;
      if (s.type === 'paragraph') return s.text;
      if (s.type === 'quote') return `“${s.text}”${s.author ? ` — ${s.author}` : ''}`;
      if (s.type === 'list') return s.items.map((item, i) => (s.ordered ? `${i + 1}. ${item}` : `• ${item}`)).join('\n\n');
      if (s.type === 'signature') return s.text;
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

const files = readdirSync(blogDir).filter((f) => f.toLowerCase().endsWith('.pdf')).sort();
const posts = [];

for (const file of files) {
  const meta = parseFilename(file);
  const buf = readFileSync(join(blogDir, file));
  const parser = new PDFParse({ data: buf });
  const result = await parser.getText();
  await parser.destroy();

  const sections = normalizeSections(parseSections(result.text));
  if (sections.length < 3) {
    console.warn(`Skipping ${file}: insufficient content`);
    continue;
  }

  posts.push({
    slug: meta.slug,
    title: meta.title,
    author: 'Craig Berger',
    date: meta.displayDate,
    isoDate: meta.isoDate,
    category: 'Economic Insights',
    excerpt: buildExcerpt(sections),
    image: '/pages/blog.jpg',
    pdf: meta.pdf,
    sections,
    content: buildPlainContent(sections),
  });
}

posts.sort((a, b) => b.isoDate.localeCompare(a.isoDate));

const js = `// Auto-generated from public/blogs PDFs — run: npm run blogs
export const blogPostsFromAssets = ${JSON.stringify(posts, null, 2)};
`;

writeFileSync(outFile, js);
console.log(`Extracted ${posts.length} blog posts -> src/data/blogPosts.js`);
for (const p of posts) {
  const lists = p.sections.filter((s) => s.type === 'list');
  const headings = p.sections.filter((s) => s.type === 'heading').length;
  console.log(`  • ${p.title} (${p.date}) — ${p.sections.length} sections, ${headings} headings, lists: ${lists.map((l) => `${l.ordered ? 'ol' : 'ul'}${l.items.length}`).join(', ')}`);
}
