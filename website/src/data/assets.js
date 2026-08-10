export const asset = (path) => {
  const encoded = path.replace(/^\//, '').split('/').map(encodeURIComponent).join('/');
  return `${import.meta.env.BASE_URL}${encoded}`;
};

export const brandAssets = {
  logo: asset('logo.png'),
  favicon: asset('favicon.png'),
  hero: asset('hero.jpg'),
};

const portfolioDir = 'properties/Terrence Peekins row';

export const propertyAssets = {
  auxo: asset(`${portfolioDir}/auxo-at-memorial.jpg`),
  pearl: asset(`${portfolioDir}/pearl-at-midtown.jpg`),
  pines: asset(`${portfolioDir}/pines-at-woodcreek.jpg`),
  regency: asset(`${portfolioDir}/regency-st-louis.jpg`),
  reserve: asset('properties/The Reserve at Heritage/reserve-at-heritage.jpg'),
  spanishLake: asset('properties/The Reserve at Spanish Lake/reserve-at-spanish-lake.jpg'),
  terraces: asset(`${portfolioDir}/terraces-perkins-rowe.jpg`),
  woodglen: asset('properties/Woodglen Village/front 07-06-26.jpg'),
  broadmoor: asset('properties/Breadmore/broadmoor.jpg'),
};

export const pageAssets = {
  about: asset('pages/about.jpg'),
  whyAvid: asset('pages/why-avid.jpg'),
  investmentApproach: asset('pages/investment-approach.jpg'),
  trackRecord: asset('pages/track-record.jpg'),
  team: asset('pages/team.jpg'),
  portfolio: asset('pages/portfolio.jpg'),
  careers: asset('pages/careers.jpg'),
  thinkBig: asset('pages/think-big.jpg'),
  report: asset('pages/report.jpg'),
  webinar: asset('pages/webinar.jpg'),
  blog: asset('pages/blog.jpg'),
  blogOutlook2026: asset('pages/blog-outlook-2026.jpg'),
  blogOutlook2025: asset('pages/blog-outlook-2025.jpg'),
  blogOutlook2024Mid: asset('pages/blog-outlook-2024-mid.jpg'),
  blogOutlook2024: asset('pages/blog-outlook-2024.jpg'),
  news: asset('pages/news.jpg'),
  contact: asset('pages/contact.jpg'),
  research: asset('pages/research.jpg'),
  institutionalQualityAcquisitions: asset('pages/institutional-quality-acquisitions.jpg'),
  buyWellExecuteIntensively: asset('pages/buy-well-execute-intensively.jpg'),
  homePlatform: asset('pages/home-platform.jpg'),
  homeHero1: asset('pages/home-hero-1.jpg'),
  homeHero2: asset('pages/home-hero-2.jpg'),
  homeHero3: asset('pages/home-hero-3.jpg'),
};

export const teamAssets = {
  craig: asset('team/craig-berger.png'),
  craigLg: asset('team/craig-berger.png'),
  maryTucker: asset('team/mary-tucker.png'),
  eddyBoudiwan: asset('team/eddy-boudiwan.png'),
  luisHernandez: asset('team/luis-hernandez.png'),
  omarMoreno: asset('team/omar-moreno.jpg'),
  jeffFeldman: asset('team/jeff-feldman.png'),
  jamesMacqueen: asset('team/james-macqueen.png'),
  kudzaiMadembo: asset('team/kudzai-madembo.png'),
};

export const webinarAssets = {
  cash50k: asset('webinars/50k-cash.jpg'),
};
