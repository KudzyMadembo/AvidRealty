import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { images, aboutOverview, whyAvidPage, targetMarkets } from '../data/content';
import { Users, Building2, Handshake, Target, Shield, TrendingDown, MapPin } from 'lucide-react';

const icons = {
  users: Users,
  building: Building2,
  handshake: Handshake,
  target: Target,
  shield: Shield,
  trending: TrendingDown,
  map: MapPin,
};

export default function WhyAvid() {
  const { strategicAdvantages, pillars } = whyAvidPage;
  const { differentiators } = aboutOverview;

  return (
    <>
      <PageHero title="Why Invest with Avid Realty Partners?" subtitle="Why Avid" image={images.whyAvid} />

      {/* Strategic advantages */}
      <section className="bg-cream-100 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-3xl text-navy-900 sm:text-4xl">{strategicAdvantages.heading}</h2>
            <p className="mt-4 text-lg leading-relaxed text-navy-800/70">{strategicAdvantages.lead}</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {strategicAdvantages.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <div
                  key={item.title}
                  className="flex flex-col rounded-2xl border border-navy-900/5 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-semibold leading-snug text-navy-900">{item.title}</h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-navy-800/65">{item.description}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* What makes Avid different */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-serif text-3xl text-navy-900 sm:text-4xl">{differentiators.heading}</h2>
          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-2">
            {differentiators.paragraphs.map((paragraph, index) => (
              <blockquote
                key={paragraph.slice(0, 48)}
                className="relative rounded-2xl border border-navy-900/5 bg-white p-8 shadow-sm lg:p-10"
              >
                <div className="absolute left-0 top-8 h-16 w-1 rounded-r-full bg-gold-400 lg:top-10" aria-hidden />
                <p className="pl-4 text-base leading-relaxed text-navy-800/75 lg:text-lg">{paragraph}</p>
                <footer className="mt-6 pl-4 text-xs font-semibold uppercase tracking-wider text-navy-800/40">
                  {index === 0 ? 'Institutional Discipline' : 'Aligned Partnerships'}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Core pillars */}
      <section className="bg-navy-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="text-center font-serif text-3xl sm:text-4xl">How We Create Value</h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-white/60">
            Team depth, market timing, and geographic focus — the pillars of Avid&apos;s investment platform.
          </p>
          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = icons[pillar.icon];
              return (
                <article
                  key={pillar.title}
                  className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gold-400/15 text-gold-400">
                      <Icon className="h-6 w-6" />
                    </div>
                    {pillar.highlight && (
                      <span className="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold text-gold-400">
                        {pillar.highlight}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-6 font-serif text-xl leading-snug text-white">{pillar.title}</h3>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-white/70">{pillar.body}</p>
                  {pillar.showMarkets && (
                    <div className="mt-6 space-y-4 border-t border-white/10 pt-6">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-400/80">Sunbelt Focus</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {targetMarkets.sunbelt.map((market) => (
                            <span
                              key={market}
                              className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/80"
                            >
                              {market}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-400/80">Select Midwest</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {targetMarkets.midwest.map((market) => (
                            <span
                              key={market}
                              className="rounded-full bg-white/10 px-2.5 py-1 text-xs text-white/80"
                            >
                              {market}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-gold-400/80">Supply-Wave Metros</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                          {targetMarkets.supplyWave.map((market) => (
                            <span
                              key={market}
                              className="rounded-full bg-gold-400/20 px-2.5 py-1 text-xs font-medium text-gold-400"
                            >
                              {market}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
