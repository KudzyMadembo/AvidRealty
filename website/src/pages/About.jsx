import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { aboutOverview, images } from '../data/content';

export default function About() {
  return (
    <>
      <PageHero title={aboutOverview.title} subtitle="About Us" image={images.about} />
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="space-y-6 leading-relaxed text-navy-800/75">
            {aboutOverview.intro.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="font-serif text-2xl text-navy-900">{aboutOverview.differentiators.heading}</h2>
          <div className="mt-8 space-y-6 leading-relaxed text-navy-800/75">
            {aboutOverview.differentiators.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
