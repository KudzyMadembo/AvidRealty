import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { images, whyAvidContent } from '../data/content';

export default function WhyAvid() {
  return (
    <>
      <PageHero title="Why Invest with Avid Realty Partners?" subtitle="Why Avid" image={images.whyAvid} />

      <section className="border-b border-navy-900/5 bg-cream-50 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="border-l-4 border-gold-400 pl-6 text-lg leading-relaxed text-navy-800/85 sm:text-xl sm:leading-relaxed">
            {whyAvidContent.strategicAdvantages}
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6">
          {whyAvidContent.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)} className="text-lg leading-relaxed text-navy-800/80">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="bg-cream-100 py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6">
          {whyAvidContent.pillars.map((pillar) => (
            <article
              key={pillar.title}
              className="rounded-2xl border border-navy-900/5 bg-white p-8 shadow-sm sm:p-10"
            >
              <h3 className="font-serif text-2xl text-navy-900 sm:text-[1.65rem]">{pillar.title}</h3>
              <p className="mt-5 text-lg leading-relaxed text-navy-800/75">{pillar.body}</p>
            </article>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}
