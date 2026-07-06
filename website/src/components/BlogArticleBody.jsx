import { FileDown } from 'lucide-react';

function ListBlock({ ordered, items }) {
  const Tag = ordered ? 'ol' : 'ul';
  const listClass = ordered
    ? 'list-decimal space-y-4 pl-6 text-navy-800/80'
    : 'list-disc space-y-3 pl-6 text-navy-800/80';

  return (
    <Tag className={`my-8 ${listClass}`}>
      {items.map((item) => (
        <li key={item.slice(0, 48)} className="leading-relaxed text-base sm:text-lg">
          {item}
        </li>
      ))}
    </Tag>
  );
}

export default function BlogArticleBody({ post }) {
  const body = post.sections?.length ? post.sections : post.content.split('\n\n').map((text) => ({ type: 'paragraph', text }));

  return (
    <>
      {post.pdf && (
        <a
          href={post.pdf}
          target="_blank"
          rel="noopener noreferrer"
          className="mb-10 inline-flex items-center gap-2 rounded-full border border-navy-900/10 bg-cream-50 px-5 py-2.5 text-sm font-medium text-navy-900 transition-colors hover:border-gold-400 hover:text-gold-600"
        >
          <FileDown className="h-4 w-4" />
          Download full report (PDF)
        </a>
      )}

      <div className="blog-article space-y-2">
        {body.map((block, index) => {
          if (block.type === 'quote') {
            return (
              <blockquote
                key={`quote-${index}`}
                className="my-10 border-l-4 border-gold-400 bg-cream-50 px-6 py-5 not-italic"
              >
                <p className="font-serif text-xl leading-relaxed text-navy-900 sm:text-2xl">
                  &ldquo;{block.text}&rdquo;
                </p>
                {block.author && (
                  <footer className="mt-4 text-sm font-medium text-navy-800/60">&mdash; {block.author}</footer>
                )}
              </blockquote>
            );
          }

          if (block.type === 'heading') {
            return (
              <h2
                key={`heading-${index}`}
                className="pt-8 font-serif text-2xl text-navy-900 first:pt-0 sm:text-3xl"
              >
                {block.text}
              </h2>
            );
          }

          if (block.type === 'list') {
            return <ListBlock key={`list-${index}`} ordered={block.ordered} items={block.items} />;
          }

          if (block.type === 'signature') {
            return (
              <p key={`sig-${index}`} className="mt-10 border-t border-navy-900/10 pt-6 text-sm italic text-navy-800/60">
                {block.text}
              </p>
            );
          }

          return (
            <p key={`p-${index}`} className="text-base leading-relaxed text-navy-800/80 sm:text-lg sm:leading-relaxed">
              {block.text}
            </p>
          );
        })}
      </div>
    </>
  );
}
