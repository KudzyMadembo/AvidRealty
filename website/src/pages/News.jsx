import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { newsItems, images } from '../data/content';
import { ExternalLink } from 'lucide-react';

export default function News() {
  return (
    <>
      <PageHero title="News" subtitle="Media" image={images.news} />
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="space-y-0 divide-y divide-navy-900/10">
            {newsItems.map((item) => (
              <article key={item.id ?? item.title} className="py-8 first:pt-0">
                <time className="text-xs font-semibold uppercase tracking-wider text-gold-500">{item.date}</time>
                <h3 className="mt-2 font-serif text-xl text-navy-900">
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-start gap-2 hover:text-gold-600"
                    >
                      {item.title}
                      <ExternalLink className="mt-1 h-4 w-4 shrink-0 opacity-40 group-hover:opacity-100" />
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                {item.body && (
                  <p className="mt-3 text-base leading-relaxed text-navy-800/70">{item.body}</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
