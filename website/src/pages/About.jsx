import PageHero from '../components/PageHero';
import Newsletter from '../components/Newsletter';
import { aboutOverview, images } from '../data/content';

export default function About() {
  return (
    <>
      <PageHero title={aboutOverview.title} subtitle="About Us" image={images.about} />
      <Newsletter />
    </>
  );
}
