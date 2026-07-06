import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { images, aboutOverview } from '../data/content';

export default function WhyAvid() {
  return (
    <>
      <PageHero title="Why Invest with Avid Realty Partners?" subtitle="Why Avid" image={images.whyAvid} />
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <p className="mx-auto max-w-3xl text-center text-lg text-navy-800/70">
            Avid offers a variety of strategic advantages: Seasoned management team; Institutional-quality asset management and operations; Alignment between sponsor and investors, with meaningful sponsor co-investment; Laser focus on buying assets at attractive cost bases; and Radical integrity with Transparency.
          </p>
          <div className="mx-auto mt-10 max-w-3xl space-y-6 leading-relaxed text-navy-800/75">
            {aboutOverview.differentiators.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-navy-900/5 bg-white p-10 shadow-sm">
              <h3 className="font-serif text-2xl text-navy-900">World Class Team</h3>
              <p className="mt-4 leading-relaxed text-navy-800/70">
                Avid Realty Partners is led by an experienced management team that has decades of experience in and out of the commercial real estate realm. Founder Craig Berger — a CPA, CFA, and former award-winning Wall Street equities analyst — has assembled an institutional leadership team that ran portfolios totaling billions of dollars and many thousands of multifamily units at both public (REIT) and private real estate investment firms. Our experienced leadership brings best-in-class analytics, underwriting, asset management, risk management, reporting, compliance, and more to commercial real estate investing — with more than $8M of Sponsor capital co-invested alongside our firm&apos;s Investor-Partners.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/5 bg-white p-10 shadow-sm">
              <h3 className="font-serif text-2xl text-navy-900">Buying Below Replacement Cost</h3>
              <p className="mt-4 leading-relaxed text-navy-800/70">
                Avid management believes there is currently a rare opportunity to acquire institutional-quality multifamily properties at low valuations well below replacement cost. These dynamics are driven by a massive post-Covid supply wave, choppier operational dynamics hitting top- and bottom-line results, the after-effects of a multifamily asset price bubble with many owners buying at peak valuations in 2020–2023, and refinance-related distress from elevated interest rates. All of these factors are combining to create discounted pricing on high-quality assets — a rare buying window that will likely only last for the next 24–36 months.
              </p>
            </div>
            <div className="rounded-2xl border border-navy-900/5 bg-white p-10 shadow-sm lg:col-span-2">
              <h3 className="font-serif text-2xl text-navy-900">Diversified Geographic Exposures with Sunbelt &amp; Midwest Focus</h3>
              <p className="mt-4 leading-relaxed text-navy-800/70">
                We are growing a portfolio with diversified geographic exposures. That said, we do tend to focus most intensively on high-growth sunbelt states — Texas, Florida, North Carolina, South Carolina, Georgia, Arizona — plus select Midwest markets including Ohio, Tennessee, Missouri, and Indiana. We are particularly active in supply-impacted metros such as Dallas, Austin, Phoenix, Orlando, and Charlotte, where refinance distress and peak-cycle acquisitions by other owners create compelling entry points for disciplined buyers.
              </p>
            </div>
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
