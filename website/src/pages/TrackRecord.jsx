import PageHero from '../components/PageHero';
import StatsBar from '../components/StatsBar';
import Newsletter from '../components/Newsletter';
import { trackRecordStats, trackRecordDeals, otherExits, images } from '../data/content';

function DealCards({ deals }) {
  return (
    <div className="grid gap-4 md:hidden">
      {deals.map((d) => (
        <article key={d.name} className="rounded-2xl border border-navy-900/10 bg-white p-5 shadow-sm">
          <h3 className="font-serif text-lg text-navy-900">{d.name}</h3>
          <p className="mt-1 text-sm text-navy-800/55">{d.type}</p>
          <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
            <div>
              <dt className="text-navy-800/45">IRR</dt>
              <dd className="font-semibold text-gold-500">{d.irr}</dd>
            </div>
            <div>
              <dt className="text-navy-800/45">Multiple</dt>
              <dd className="font-medium">{d.multiple}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-navy-800/45">Period</dt>
              <dd className="text-navy-800/70">{d.period}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>
  );
}

function DealTable({ deals }) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[720px] text-left text-lg sm:text-xl">
        <thead>
          <tr className="border-b border-navy-900/10 text-base uppercase tracking-wider text-navy-800/50 sm:text-lg">
            <th className="pb-5 pr-6">Property</th>
            <th className="pb-5 pr-6">Type</th>
            <th className="pb-5 pr-6">IRR</th>
            <th className="pb-5 pr-6">Multiple</th>
            <th className="pb-5">Period</th>
          </tr>
        </thead>
        <tbody>
          {deals.map((d) => (
            <tr key={d.name} className="border-b border-navy-900/5">
              <td className="py-5 pr-6 font-medium">{d.name}</td>
              <td className="py-5 pr-6 text-navy-800/60">{d.type}</td>
              <td className="py-5 pr-6 font-semibold text-gold-500">{d.irr}</td>
              <td className="py-5 pr-6">{d.multiple}</td>
              <td className="py-5 text-navy-800/60">{d.period}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TrackRecord() {
  return (
    <>
      <PageHero title="Track Record" subtitle="Profits with a Purpose" image={images.trackRecord} />
      <section className="py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="text-lg leading-relaxed text-navy-800/75">
            Avid Realty Partners has completed seven full-cycle multifamily dispositions while creating safe, secure housing for Residents across sunbelt and Midwest markets.
          </p>
        </div>
      </section>
      <StatsBar stats={trackRecordStats} dark />
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <h2 className="mb-8 font-serif text-3xl text-navy-900 sm:mb-10 sm:text-4xl">Notable Multifamily Exits</h2>
          <DealCards deals={trackRecordDeals} />
          <DealTable deals={trackRecordDeals} />
        </div>
      </section>
      {otherExits.length > 0 && (
        <section className="bg-cream-100 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="mb-5 font-serif text-3xl text-navy-900 sm:text-4xl">Additional Historical Exits</h2>
            <p className="mb-8 max-w-3xl text-lg leading-relaxed text-navy-800/65 sm:mb-10 sm:text-xl">
              Prior investments outside of Avid&apos;s core multifamily strategy, including retail and hospitality assets.
            </p>
            <DealCards deals={otherExits} />
            <DealTable deals={otherExits} />
          </div>
        </section>
      )}
      <Newsletter />
    </>
  );
}
