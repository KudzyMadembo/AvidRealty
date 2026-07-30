import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileDown, Clock, Calendar, User, ArrowLeft, FileText } from 'lucide-react';
import { asset } from '../data/assets';
import OptimizedImage from './OptimizedImage';

function resolveImageSrc(src) {
  if (!src) return '';
  if (String(src).startsWith('http')) return src;
  return asset(String(src).replace(/^\//, ''));
}

function TopTenList({ items }) {
  return (
    <ol className="my-10 grid gap-4 sm:grid-cols-2">
      {items.map((item, i) => (
        <li
          key={item.slice(0, 48)}
          className="relative flex gap-4 rounded-2xl border border-navy-900/8 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400/15 font-serif text-lg font-semibold text-gold-600">
            {i + 1}
          </span>
          <p className="text-sm leading-relaxed text-navy-800/85 sm:text-base">{item}</p>
        </li>
      ))}
    </ol>
  );
}

function ListBlock({ ordered, items, premium }) {
  if (ordered && premium) return <TopTenList items={items} />;

  const Tag = ordered ? 'ol' : 'ul';
  const listClass = ordered
    ? 'list-decimal space-y-4 pl-6 marker:font-semibold marker:text-gold-500'
    : 'list-disc space-y-3 pl-6 marker:text-gold-500';

  return (
    <Tag className={`my-8 ${listClass} text-navy-800/80`}>
      {items.map((item) => (
        <li key={item.slice(0, 48)} className="leading-relaxed text-base sm:text-lg">
          {item}
        </li>
      ))}
    </Tag>
  );
}

function isTopTenContext(sections, index) {
  for (let i = index - 1; i >= Math.max(0, index - 3); i -= 1) {
    if (sections[i]?.type === 'heading' && /Top 10 List/i.test(sections[i].text)) return true;
  }
  return false;
}

export default function BlogArticleBody({ post }) {
  const [showPdf, setShowPdf] = useState(false);
  const isPdf = Boolean(post.pdf);
  const teaser = post.teaserParagraphs?.length
    ? post.teaserParagraphs
    : (post.sections ?? [])
        .filter((s) => s.type === 'paragraph' && s.text?.trim())
        .map((s) => s.text.trim())
        .slice(0, 2);

  const body = isPdf
    ? []
    : post.sections?.length
      ? post.sections
      : post.content.split('\n\n').map((text) => ({ type: 'paragraph', text }));

  return (
    <div className="blog-article">
      {isPdf && (
        <>
          {teaser.length > 0 && (
            <div className="mb-10 space-y-4 border-b border-navy-900/10 pb-10">
              {teaser.map((p) => (
                <p key={p.slice(0, 48)} className="text-base leading-[1.85] text-navy-800/80 sm:text-lg sm:leading-[1.85]">
                  {p}
                </p>
              ))}
            </div>
          )}

          <div className="mb-8 rounded-2xl border border-gold-400/25 bg-gradient-to-br from-navy-950 via-navy-900 to-navy-950 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/15">
                <FileText className="h-6 w-6 text-gold-400" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-400">Full Report</p>
                <p className="mt-1 font-serif text-xl text-white sm:text-2xl">Charts, graphs &amp; complete analysis</p>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-white/60">
                  Open the PDF for the full outlook with scorecards, charts, and market data.
                </p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:mt-0 sm:flex-row">
              <a
                href={post.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-gold-500"
              >
                <FileDown className="h-4 w-4" />
                Open PDF
              </a>
              <button
                type="button"
                onClick={() => setShowPdf((v) => !v)}
                className="hidden shrink-0 items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 md:inline-flex"
              >
                {showPdf ? 'Hide preview' : 'Preview in page'}
              </button>
            </div>
          </div>

          {showPdf && (
            <div className="mb-8 hidden overflow-hidden rounded-2xl border border-navy-900/10 bg-white shadow-sm md:block">
              <iframe
                title={`${post.title} PDF`}
                src={`${post.pdf}#view=FitH`}
                className="h-[75vh] w-full min-h-[520px]"
                loading="lazy"
              />
            </div>
          )}
        </>
      )}

      {!isPdf && (
        <div className="space-y-1">
          {body.map((block, index) => {
            if (block.type === 'quote') {
              return (
                <blockquote
                  key={`quote-${index}`}
                  className="relative my-12 overflow-hidden rounded-2xl bg-cream-50 px-8 py-10 sm:px-10"
                >
                  <div className="absolute left-0 top-0 h-full w-1 bg-gold-400" aria-hidden />
                  <p className="font-serif text-2xl leading-snug text-navy-900 sm:text-3xl sm:leading-snug">
                    &ldquo;{block.text}&rdquo;
                  </p>
                  {block.author && (
                    <footer className="mt-6 text-sm font-medium uppercase tracking-wider text-navy-800/50">
                      &mdash; {block.author}
                    </footer>
                  )}
                </blockquote>
              );
            }

            if (block.type === 'heading') {
              const isMajor = /Top 10|Scorecard|Status Check|Root Causes|Interest Rates|What does this mean/i.test(block.text);
              return (
                <h2
                  key={`heading-${index}`}
                  className={`font-serif text-navy-900 ${
                    isMajor
                      ? 'mt-14 border-b border-gold-400/30 pb-4 text-2xl sm:mt-16 sm:text-3xl'
                      : 'pt-10 text-xl sm:text-2xl'
                  } ${index === 0 ? '!mt-0' : ''}`}
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === 'list') {
              const premium = block.ordered && block.items.length >= 8 && isTopTenContext(body, index);
              return (
                <ListBlock
                  key={`list-${index}`}
                  ordered={block.ordered}
                  items={block.items}
                  premium={premium}
                />
              );
            }

            if (block.type === 'image' && block.src) {
              return (
                <figure key={`img-${index}`} className="my-10 overflow-hidden rounded-2xl border border-navy-900/10 bg-cream-100 shadow-sm">
                  <OptimizedImage
                    src={resolveImageSrc(block.src)}
                    alt={block.alt || ''}
                    imgClassName="w-full object-cover object-center"
                    width={1200}
                    height={750}
                    sizes="(max-width: 768px) 100vw, 768px"
                  />
                  {block.alt && (
                    <figcaption className="border-t border-navy-900/6 bg-white px-5 py-3 text-sm text-navy-800/55">
                      {block.alt}
                    </figcaption>
                  )}
                </figure>
              );
            }

            if (block.type === 'signature') {
              return (
                <p key={`sig-${index}`} className="mt-12 border-t border-navy-900/10 pt-8 text-sm italic text-navy-800/55">
                  {block.text}
                </p>
              );
            }

            return (
              <p
                key={`p-${index}`}
                className="py-2 text-base leading-[1.85] text-navy-800/80 sm:text-lg sm:leading-[1.85]"
              >
                {block.text}
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function BlogArticleHero({ post }) {
  return (
    <section className="relative min-h-[46svh] overflow-hidden bg-navy-950 sm:min-h-[52vh]">
      <OptimizedImage
        src={post.image}
        alt=""
        className="absolute inset-0"
        imgClassName="h-full w-full object-cover object-center"
        loading="eager"
        fetchPriority="high"
        width={1600}
        height={900}
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/80 to-navy-900/40" />
      <div className="relative mx-auto flex min-h-[46svh] max-w-4xl flex-col justify-end px-4 pb-10 pt-24 sm:min-h-[52vh] sm:px-6 sm:pb-16 sm:pt-28">
        <Link
          to="/blog"
          className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-medium text-white/70 transition-colors hover:text-gold-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-400">{post.category}</p>
        <h1 className="mt-3 font-serif text-3xl leading-tight text-white sm:text-4xl lg:text-5xl">{post.title}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/65">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4 text-gold-400/80" />
            {post.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <User className="h-4 w-4 text-gold-400/80" />
            {post.author}
          </span>
          {post.readMinutes && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-gold-400/80" />
              {post.readMinutes} min read
            </span>
          )}
        </div>
        {post.excerpt && (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{post.excerpt}</p>
        )}
      </div>
    </section>
  );
}
