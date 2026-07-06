import { useState } from 'react';
import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import TeamBioModal from '../components/TeamBioModal';
import { TeamCard } from '../components/Cards';
import { team, images } from '../data/content';

export default function Team() {
  const [activeBio, setActiveBio] = useState(null);

  return (
    <>
      <PageHero title="Meet The Avid Team" image={images.team} />
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <p className="leading-relaxed text-navy-800/70">
            Avid Realty Partners&apos; management team has an incredible depth and breadth of professional experience across Real Estate, Wall Street, Fortune 500 operations, Professional Services, and more. Our collective variety of viewpoints is critical to identifying and unlocking value from our investments.
          </p>
        </div>
      </section>
      <section className="pb-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="mb-12 text-center font-serif text-2xl text-navy-900">Meet the Avid Team</h2>
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((m) => (
              <TeamCard key={m.name} member={m} onSelect={setActiveBio} />
            ))}
          </div>
        </div>
      </section>
      {activeBio && <TeamBioModal bio={activeBio} onClose={() => setActiveBio(null)} />}
      <Newsletter />
    </>
  );
}
