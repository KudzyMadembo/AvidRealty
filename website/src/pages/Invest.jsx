import { Quote } from 'lucide-react';
import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import LeadForm from '../components/LeadForm';
import { testimonials, investmentOpportunityTypes, images } from '../data/content';

export default function Invest() {
  return (
    <>
      <PageHero title="Invest With Us" subtitle="Partner With Avid" image={images.heroAlt} />
      <section className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-lg leading-relaxed text-navy-800/75">
            Founded and run by Craig Berger, an award winning Wall Street analyst and a CPA and CFA, Avid Realty Partners brings institutional analytics, top flight asset-level execution, and robust risk management to multifamily investing. With a targeted deployment into 20–40 multifamily acquisitions over the next few years, there is substantial opportunity for institutional investors to participate in a variety of highly profitable multifamily apartment deals.
          </p>
          <p className="mt-6 text-lg leading-relaxed text-navy-800/75">
            Current opportunities are shared privately with qualified investors. Contact our team to learn more.
          </p>
        </div>
      </section>
      <section className="pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
            <h2 className="order-1 font-serif text-2xl text-navy-900 lg:col-start-1 lg:row-start-1">
              Submit Your Contact Information
            </h2>
            <h2 className="order-3 font-serif text-2xl text-navy-900 lg:order-2 lg:col-start-2 lg:row-start-1">
              Why Investors Choose Avid
            </h2>
            <div className="order-2 lg:order-3 lg:col-start-1 lg:row-start-2">
              <LeadForm submitLabel="Submit" fields="investor" title={null} />
            </div>
            <ul className="order-4 space-y-3 text-sm text-navy-800/70 lg:col-start-2 lg:row-start-2">
              <li className="flex gap-2"><span className="text-gold-500">✓</span> More than a half dozen full-cycle multifamily exits;</li>
              <li className="flex gap-2"><span className="text-gold-500">✓</span> $300M+ in multifamily assets acquired;</li>
              <li className="flex gap-2"><span className="text-gold-500">✓</span> Deal-by-deal LP, promissory note, 1031, and fund options available;</li>
              <li className="flex gap-2"><span className="text-gold-500">✓</span> Exceptional cost basis transactions with transparency and regular investor updates;</li>
              <li className="flex gap-2"><span className="text-gold-500">✓</span> Extreme fee structure alignment between Sponsor and Investors;</li>
              <li className="flex gap-2"><span className="text-gold-500">✓</span> Radical Integrity and institutional risk management protocols embedded in all we do;</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-10 text-center font-serif text-2xl text-navy-900">Investment Products</h2>
          <p className="mx-auto mb-12 max-w-3xl text-center text-navy-800/70">
            Avid Realty Partners offers a variety of investment structures for qualified Investor-Partners, including:
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {investmentOpportunityTypes.map((item) => (
              <div key={item.label} className="rounded-2xl border border-navy-900/5 bg-white p-6 shadow-sm">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-gold-400">
                  {item.label}
                </span>
                <h3 className="mt-4 font-serif text-lg text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-serif text-3xl text-navy-900">Testimonials</h2>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t) => (
              <blockquote key={t.name} className="rounded-2xl border border-navy-900/5 bg-white p-8 shadow-sm">
                <Quote className="h-7 w-7 text-gold-400/50" />
                <p className="mt-4 text-sm leading-relaxed text-navy-800/70">&ldquo;{t.quote}&rdquo;</p>
                <footer className="mt-6 border-t border-navy-900/5 pt-4">
                  <div className="font-semibold text-navy-900">{t.name}</div>
                  <div className="text-xs text-navy-800/50">{t.role}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
