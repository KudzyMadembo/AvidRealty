import { asset, brandAssets, propertyAssets, pageAssets, teamAssets, webinarAssets } from './assets.js';
import { blogPostsFromAssets } from './blogPosts.js';
import newsData from '../content/news.json';
import cmsBlogsData from '../content/cms-blogs.json';

function cleanBlogContent(content) {
  const markers = [
    '\nSEO KEYWORDS:',
    '\nSEO Keywords:',
    '\nSEO Meta Description:',
    '\nMeta Description',
    '\n—\n\nFocus Keyword',
    '\nFocus Keyword:',
    '\nWordPress Category:',
    '\nLinkedIn Post Copy:',
    '\nMeta Post Copy:',
  ];
  let cleaned = content;
  for (const marker of markers) {
    const idx = cleaned.indexOf(marker);
    if (idx > 200) cleaned = cleaned.slice(0, idx);
  }
  return cleaned.trim();
}

const blogDates = {
  '2026-economic-and-multifamily-outlook': 'December 30, 2025',
  '2025-economic-and-multifamily-outlook': 'January 2, 2025',
  '2024-mid-year-economic-and-multifamily-outlook': 'July 14, 2024',
  '2024-economic-and-multifamily-outlook': 'December 27, 2023',
};

const blogImages = {
  '2026-economic-and-multifamily-outlook': pageAssets.blogOutlook2026,
  '2025-economic-and-multifamily-outlook': pageAssets.blogOutlook2025,
  '2024-mid-year-economic-and-multifamily-outlook': pageAssets.blogOutlook2024Mid,
  '2024-economic-and-multifamily-outlook': pageAssets.blogOutlook2024,
};

function estimateReadMinutes(text) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(5, Math.round(words / 220));
}

function resolveBlogImage(post) {
  if (blogImages[post.slug]) return blogImages[post.slug];
  if (!post.image) return pageAssets.blog;
  if (String(post.image).startsWith('http')) return post.image;
  return asset(String(post.image).replace(/^\//, ''));
}

function firstTwoParagraphsFromPost(post) {
  const fromSections = (post.sections ?? [])
    .filter((s) => s.type === 'paragraph' && s.text?.trim())
    .map((s) => s.text.trim())
    .slice(0, 2);
  if (fromSections.length) return fromSections;

  return String(post.content ?? '')
    .split(/\n\n+/)
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 2);
}

function enrichBlogPost(post) {
  const content = cleanBlogContent(post.content ?? buildPlainFromSections(post.sections));
  const isPdf = Boolean(post.pdf) || post.source === 'pdf';
  const teaserParagraphs = isPdf ? firstTwoParagraphsFromPost({ ...post, content }) : [];
  const excerpt = isPdf && teaserParagraphs.length
    ? teaserParagraphs.join('\n\n')
    : post.excerpt && post.excerpt.length > 40 && post.excerpt !== post.title
      ? post.excerpt
      : `${content.slice(0, 240).trim()}…`;
  return {
    ...post,
    date: blogDates[post.slug] ?? post.date,
    image: resolveBlogImage(post),
    pdf: post.pdf ? asset(String(post.pdf).replace(/^\//, '')) : undefined,
    excerpt,
    teaserParagraphs,
    content,
    readMinutes: post.readMinutes ?? estimateReadMinutes(content),
    source: post.source ?? (post.pdf ? 'pdf' : 'cms'),
  };
}

function buildPlainFromSections(sections = []) {
  return sections
    .map((s) => {
      if (s.type === 'heading') return s.text;
      if (s.type === 'paragraph') return s.text;
      if (s.type === 'quote') return `“${s.text}”${s.author ? ` — ${s.author}` : ''}`;
      if (s.type === 'list') return s.items.map((item, i) => (s.ordered ? `${i + 1}. ${item}` : `• ${item}`)).join('\n\n');
      return '';
    })
    .filter(Boolean)
    .join('\n\n');
}

export const blogPosts = [...blogPostsFromAssets, ...cmsBlogsData]
  .map(enrichBlogPost)
  .sort((a, b) => new Date(b.isoDate ?? b.date) - new Date(a.isoDate ?? a.date));

export const newsItems = [...newsData].sort(
  (a, b) => new Date(b.isoDate ?? b.date) - new Date(a.isoDate ?? a.date),
);

export const site = {
  name: 'Avid Realty Partners',
  tagline: 'Multifamily Real Estate Investment',
  phone: '212-540-4540',
  email: 'info@AvidRealtyPartners.com',
  address: '14 East 33rd Street, Suite 7s',
  city: 'New York, NY 10016',
  investorPortal: 'https://investors.appfolioim.com/avidrealtypartners/investor',
  social: {
    linkedin: 'https://www.linkedin.com/company/avidrealtypartners',
    facebook: 'https://www.facebook.com/AvidRealtyPartners',
    instagram: 'https://www.instagram.com/avidrealty/',
    youtube: 'https://www.youtube.com/@_avidrealtypartners',
    x: 'https://twitter.com/AvidRealty',
  },
  offices: ['Salt Lake City, UT', 'Montreal, CAN', 'Mexico City, MEX', 'Columbus, OH', 'Boston, MA', 'Houston, TX'],
};

export const images = {
  about: pageAssets.about,
  whyAvid: pageAssets.whyAvid,
  investmentApproach: pageAssets.investmentApproach,
  trackRecord: pageAssets.trackRecord,
  team: pageAssets.team,
  portfolio: pageAssets.portfolio,
  careers: pageAssets.careers,
  thinkBig: pageAssets.thinkBig,
  report: pageAssets.report,
  webinar: pageAssets.webinar,
  blog: pageAssets.blog,
  news: pageAssets.news,
  contact: pageAssets.contact,
  research: pageAssets.research,
  homePlatform: pageAssets.homePlatform,
  hero: pageAssets.homeHero1,
  heroAlt: pageAssets.homeHero2,
  pool: propertyAssets.auxo,
  building: pageAssets.homePlatform,
  interior: propertyAssets.pearl,
  analytics: pageAssets.homeHero3,
  skyline: pageAssets.about,
};

export const stats = [
  { value: '$300M+', label: 'Real Estate Assets Acquired' },
  { value: '2,500+', label: 'Multifamily Units Acquired' },
  { value: '$8M', label: 'Sponsor Co-Invested Capital' },
  { value: '$140M', label: 'Sold Assets — Full Cycle Deals' },
];

export const heroSlides = [
  {
    title: 'Proprietary and Highly Selective Acquisition Funnel',
    subtitle: 'Disciplined sourcing and underwriting across sunbelt and select Midwest multifamily markets',
    cta: 'Our Approach',
    link: '/investment-approach',
    image: pageAssets.homeHero1,
  },
  {
    title: 'Repeatable and Programmatic Acquisition Platform',
    subtitle: 'Relentless focus on asset-level execution',
    cta: 'View Portfolio',
    link: '/portfolio',
    image: pageAssets.homeHero3,
  },
  {
    title: 'Focused on Acquiring Assets at the Right Cost Basis',
    subtitle: '',
    cta: 'Our Approach',
    link: '/investment-approach',
    image: pageAssets.homeHero2,
  },
];

export const advantages = [
  {
    title: 'Immediate Deal Flow',
    description:
      "Avid's intensive sourcing process yields investors access to hundreds of screened multifamily deals and a highly selective acquisition funnel.",
    icon: 'chart',
  },
  {
    title: 'Minimal Organizational Burden',
    description:
      'Avid handles sourcing, underwriting, acquisition, debt finance, and all execution, asset management, reporting, tax, and compliance.',
    icon: 'briefcase',
  },
  {
    title: 'Attractive Cost Basis Deals',
    description:
      'Avid is focused on acquiring outstanding cost basis deals, always well below replacement cost.',
    icon: 'map',
  },
  {
    title: 'Downside Protection and Risk Management',
    description:
      'Avid employs multiple risk mitigation tools including agency financing, conservative leverage, strong asset selection, low cost basis, and intensive asset-level execution.',
    icon: 'shield',
  },
  {
    title: 'Significant Upside',
    description:
      'Avid reliably targets multifamily deals that deliver 18%–22% IRRs (gross) through market recovery, operational improvements, and hands-on ownership.',
    icon: 'trending',
  },
  {
    title: 'Ethics & Integrity',
    description:
      'We embed Radical Integrity into everything we do. We develop long-term relationships with Investor-Partners and maintain outstanding service levels.',
    icon: 'target',
  },
];

export const testimonials = [
  {
    quote:
      'As a 20-year real estate investor, my experience with Avid Realty Partners was among my most professional and profitable. Craig is a consummate relationship-builder, and a creative financial mind.',
    name: 'Marc A.',
    role: 'Equity Sales & Branding Expert — Investor',
  },
  {
    quote:
      'I strongly endorse working with Avid Realty Partners. The transparency the firm provides in its modeling and regular business updates is impressive. Forecasting has been conservative and they have over-delivered.',
    name: 'Lance M.',
    role: 'Resolute Capital Partners',
  },
  {
    quote:
      'Our firm has made several investments with Avid Realty Partners. Avid has represented their deals clearly and conservatively up front, and has delivered healthy tax benefits and robust total returns at exit.',
    name: 'Thomas M.',
    role: 'Principal & CIO — Investor',
  },
  {
    quote:
      'We greatly value the timely and in-depth updates we receive on a regular basis, but most of all we appreciate the results from the multiple projects in which we\'ve been involved.',
    name: 'Hal M.',
    role: 'Senior Business Analyst, Apple — Investor',
  },
  {
    quote:
      'I invested with Craig and the Avid Realty Partners team on a multifamily investment. Communication was regular and consistent, and the total return was amazing.',
    name: 'Peter B.',
    role: 'Alternative Investments Director — Investor',
  },
];

export const currentInvestments = [
  {
    name: 'Terraces at Perkins Rowe',
    location: 'Baton Rouge, LA',
    type: 'Multifamily',
    yearBuilt: 2007,
    units: 330,
    acquired: 'November 2022',
    investmentType: 'Limited Partnership',
    targetPeriod: '5 Years',
    minInvestment: '$100,000',
    targetIRR: '21.1%',
    image: propertyAssets.terraces,
  },
  {
    name: 'The Pearl at Midtown',
    location: 'Dallas, TX',
    type: 'Multifamily',
    yearBuilt: 1972,
    units: 213,
    acquired: 'October 2021',
    investmentType: 'Limited Partnership',
    targetPeriod: '5 Years',
    minInvestment: '$100,000',
    targetIRR: '19.4%',
    image: propertyAssets.pearl,
  },
  {
    name: 'Pines at Woodcreek',
    location: 'Baton Rouge, LA',
    type: 'Multifamily',
    yearBuilt: 2015,
    units: 226,
    acquired: 'July 2020',
    investmentType: 'Limited Partnership',
    targetPeriod: '5 Years',
    minInvestment: '$100,000',
    targetIRR: '22.9%',
    image: propertyAssets.pines,
  },
  {
    name: 'The Reserve at Heritage',
    location: 'St. Louis, MO',
    type: 'Multifamily',
    yearBuilt: 1985,
    units: 109,
    acquired: 'December 2019',
    investmentType: 'Limited Partnership',
    targetPeriod: '5 Years',
    minInvestment: '$100,000',
    targetIRR: '20.0%',
    image: propertyAssets.reserve,
  },
  {
    name: 'The Regency at St. Louis',
    location: 'St. Louis, MO',
    type: 'Multifamily',
    yearBuilt: 1972,
    units: 95,
    acquired: 'May 2015',
    investmentType: 'Limited Partnership',
    targetPeriod: '5 Years',
    minInvestment: '$100,000',
    targetIRR: '20.0%',
    image: propertyAssets.regency,
  },
];

export const exitedInvestments = [
  { name: 'Woodglen Village', location: 'Houston, TX', type: 'Multifamily', units: 250, yearBuilt: 2000, acquired: 'January 2020', sold: 'February 2022', irr: '28.0%', period: 'Jan 2020 – Feb 2022', image: propertyAssets.woodglen },
  { name: 'The Broadmoor', location: 'Houston, TX', type: 'Multifamily', units: 235, yearBuilt: 1984, acquired: 'February 2018', sold: 'April 2022', irr: '43.9%', period: 'Feb 2018 – Apr 2022', image: propertyAssets.broadmoor },
  { name: 'The Reserve at Spanish Lake', location: 'St. Louis, MO', type: 'Multifamily', units: 75, yearBuilt: 1985, acquired: 'January 2019', sold: 'October 2020', irr: '70.6%', period: 'Jan 2019 – Oct 2020', image: propertyAssets.regency },
];

export const otherExits = [
  { name: 'Carvana Orlando', type: 'Retail NNN', irr: '26.1%', multiple: '1.83x', period: 'Jun 2019 – Apr 2022' },
  { name: 'Marriott Aloft Hotel', type: 'Hotel Development', irr: '16.0%', multiple: '1.22x', period: 'May 2017 – Jan 2019' },
  { name: 'Ramada Inn Hotel', type: 'Hotel', irr: '30.2%', multiple: '1.90x', period: 'Mar 2016 – Oct 2019' },
];

export const trackRecordStats = [
  { value: '>6', label: 'Full-Cycle Exits' },
  { value: '$300M+', label: 'Assets Acquired' },
  { value: '2,500+', label: 'Units Acquired' },
];

export const trackRecordDeals = [
  { name: 'The Broadmoor', type: 'Multifamily', irr: '43.9%', multiple: '2.66x', period: 'Feb 2018 – Apr 2022' },
  { name: 'Woodglen Village', type: 'Multifamily', irr: '28.0%', multiple: '1.96x', period: 'Jan 2020 – Feb 2022' },
  { name: 'The Reserve at Spanish Lake', type: 'Multifamily', irr: '70.6%', multiple: '2.46x', period: 'Jan 2019 – Oct 2020' },
];

export const craigBergerBio = {
  name: 'Craig Berger',
  title: 'Founder & CEO',
  credentials: 'CFA, CPA',
  image: teamAssets.craig,
  paragraphs: [
    'Craig has been an active real estate investor for 15 years, and founded Avid Realty Partners in 2015 to deploy capital across Multifamily Apartment, Net Lease, and other assets. Avid Realty\'s portfolio includes the acquisition of 2,000 apartment and hotel doors in targeted growth markets across the US totaling over $300M of acquisition value. The firm has seven full-cycle exits with a weighted average 25% IRR across its exited deals.',
    'Before founding Avid Realty Partners, Craig spent more than a decade as a highly acclaimed semiconductor equity research analyst at Smith Barney Citigroup and FBR Capital Markets where he serviced leading hedge and mutual fund clients, won multiple awards, and was one of CNBC\'s go-to semiconductor market experts with over 75 TV appearances.',
    'In his free time, Craig enjoys spending time with family and friends, exercising in the gym, practicing yoga, eating at NYC\'s many fine restaurants, cooking, seeing live music, making music, traveling, scuba diving, and occasionally playing golf.',
  ],
  links: {
    linkedin: { label: 'LinkedIn here', href: 'https://www.linkedin.com/in/craig-berger1/' },
    cnbc: {
      label: 'CNBC here',
      href: 'https://www.cnbc.com/search/?query=%22craig%20berger%22%20&qsearchterm=%22craig%20berger%22%20',
    },
    afterParagraph: 1,
  },
};

export const maryTuckerBio = {
  name: 'Mary Tucker',
  title: 'Chief Financial Officer',
  image: teamAssets.maryTucker,
  paragraphs: [
    'Mary Tucker joined Avid Realty Partners in 2022. Mary is a passionate and driven senior executive in the multifamily real estate industry with nearly two decades of experience across conventional and affordable multifamily deals, including tax credit development projects. She has specialized in accounting and financial operations of construction, development, nonprofit and property management companies. Mary is an expert in creating and implementing SOPs and KPIs. As Chief Financial Officer, Mary\'s primary role is to oversee property and partnership accounting, corporate accounting & finance, human resources and risk management. She also supports the Avid Realty team by providing transformational leadership and coaching.',
    'Mary holds a BS in Accounting and an MBA in Healthcare Administration from Ohio University. She is pursuing a doctoral degree from Liberty University in Strategic Leadership, with an expected completion in 2023. Mary and her husband reside in Columbus OH, and have two sons Mike and Jordan. She enjoys golfing, and is active in her local LPGA amateur league.',
  ],
};

export const eddyBoudiwanBio = {
  name: 'Eddy Boudiwan',
  title: 'Executive Managing Director and Head of Real Estate',
  image: teamAssets.eddyBoudiwan,
  imagePosition: '50% 30%',
  imageScale: 1.4,
  paragraphs: [
    'Eddy Boudiwan joined Avid Realty Partners in 2023. As both a partner and employee, Eddy Boudiwan has performed a range of functions including Asset Management, Capital Markets, and others at private and publicly traded companies. Eddy Boudiwan is an action-oriented, results-driven leader with 20 years experience in Investments, divestitures, and Asset Management exceeding $2 Billion of assets spanning across 11,000 rental units & ~ 500,000 Square feet of Commercial Real Estate.',
    'In his previous role as Head of Multifamily at Firm Capital, a $4 Billion enterprise value Firm, Eddy led Equity and Debt investments across Private and Publicly traded funds. He oversaw a $1 Billion Real Estate Portfolio with Geographies in FL, GA, TX, NJ, CT, NY, MD, and cities in Canada including Toronto. Eddy direct managerial oversight of a Team consisting of 35 staff members and colleagues. Eddy\'s intensive focus on asset management execution and managing the minute details of running multifamily properties is evident to those who work with him and in looking at portfolio-level financial results.',
  ],
};

export const luisHernandezBio = {
  name: 'Luis Hernandez',
  title: 'Chief Acquisition Officer',
  image: teamAssets.luisHernandez,
  imagePosition: '42% 32%',
  imageScale: 1.4,
  paragraphs: [
    'Luis Hernandez joined Avid Realty Partners in 2020. Luis is head of acquisitions at Avid Realty Partners and is responsible for sourcing and underwriting multifamily apartment and other commercial realty deals. He regularly underwrites more than 600 multifamily apartment opportunities per year, oversees other team members\' underwriting, and is a legitimate expert in analyzing and acquiring multifamily apartment deals. Luis has also overseen and driven the closing process for four multifamily acquisitions totaling $215M of value, and three property dispositions totaling $80M of value. Luis supports company Principals by assisting with financial analysis, asset management duties, and a variety of other ad hoc tasks.',
    'Luis obtained his MBA from Nicholls State University, and his Bachelors in Civil Engineering from Louisiana State University. Luis currently resides with his Fiancé in Toronto Ontario. In his free time he enjoys hiking, exercising, reading, playing the guitar and exploring Canada.',
  ],
};

export const omarMorenoBio = {
  name: 'Omar Moreno',
  title: 'Acquisitions Analyst',
  image: teamAssets.omarMoreno,
  paragraphs: [
    'Omar Moreno joined Avid Realty Partners in 2022. Omar is a full-time Avid Realty Partners analyst responsible for sourcing and underwriting multifamily apartment and other commercial realty deals. His analytical skills, adaptability, discipline, and attention to detail enable topflight execution in sourcing new opportunities.',
    'Prior to Avid Realty Partners, Omar worked at firms including Banco Multiva, Banco Santander, CHG Meridian, and Financiamiento Integral. Omar graduated from the Universidad de Las Americas, AC (Mexico City) where he obtained his Bachelor of Business Administration degree. He also obtained an Online Business Management specialization from Harvard Business School sponsored by ProMexico (a governmental agency focused on Mexico\'s imports & exports).',
  ],
};

export const jeffFeldmanBio = {
  name: 'Jeffrey Feldman',
  title: 'Multifamily Operations & Asset Management',
  image: teamAssets.jeffFeldman,
  imagePosition: '50% 8%',
  paragraphs: [
    'Jeffrey Feldman joined Avid Realty Partners in 2020. Jeff focuses full-time on asset management for Avid Realty Partners where he wears many hats including overseeing renovations, maintenance operations, staffing, regulatory compliance, tenant relations, and others. Jeff, along with partner Craig Berger, have purchased three multifamily properties and a small portfolio of single family homes totaling over 300 units in St. Louis, MO. The team has improved and renovated these properties, repositioned the assets, and ramped cash flow while improving the living experience of our 500+ Residents.',
    'Outside of real estate, Jeff enjoys spending time with family, teaching skiing part time in the winter, gardening, swimming, and playing golf, among other activities.',
  ],
};

export const team = [
  { name: 'Craig Berger', title: 'Founder & Chief Executive Officer', image: teamAssets.craig, bio: craigBergerBio },
  { name: 'Mary Tucker', title: 'Chief Financial Officer', image: teamAssets.maryTucker, bio: maryTuckerBio },
  { name: 'Eddy Boudiwan', title: 'Executive Managing Director and Head of Real Estate', image: teamAssets.eddyBoudiwan, imagePosition: '50% 30%', imageScale: 1.4, bio: eddyBoudiwanBio },
  { name: 'Luis Hernandez', title: 'Chief Acquisition Officer', image: teamAssets.luisHernandez, imagePosition: '42% 32%', imageScale: 1.4, bio: luisHernandezBio },
  { name: 'Jeff Feldman', title: 'Multifamily Operations & Asset Management', image: teamAssets.jeffFeldman, imagePosition: '50% 8%', bio: jeffFeldmanBio },
  { name: 'Omar Moreno', title: 'Acquisitions Analyst', image: teamAssets.omarMoreno, bio: omarMorenoBio },
];

export const culturePillars = [
  {
    title: 'Radical Integrity',
    description:
      'Everything we do starts and ends with integrity. From how we treat Investor-Partners to maximizing Residents\' quality of life, integrity is our company bedrock.',
  },
  {
    title: 'Top Flight Property Execution',
    description:
      'Our value creation is enabled via top-flight property execution — maximizing Residents\' living experience, stronger revenues, and less turnover.',
  },
  {
    title: 'Value Identification & Creation',
    description:
      'We identify and create value through aggressive bidding, big-data insights, peak property performance, and rigorous risk management.',
  },
  {
    title: 'Compassion & Respect',
    description:
      'Compassion and respect are fundamental to how we treat Assets, Residents, Team Members, Investor Partners, and the communities we operate in.',
  },
];

export const researchItems = [
  { title: 'Fed Raises Rates', description: 'Analysis of Federal Reserve policy and its impact on multifamily valuations and cap rates.' },
  { title: 'Three Tenets', description: 'Core investment principles guiding Avid\'s approach to sunbelt multifamily acquisitions.' },
  { title: 'Three Trends', description: 'Key market trends shaping multifamily opportunity in secondary and tertiary growth markets.' },
];


export const aboutOverview = {
  title: 'About Avid Realty Partners',
  intro: [
    'Avid Realty Partners proudly provides safe and secure housing that positively impacts our Residents\' Quality of Life, while generating robust risk-adjusted returns for our Investor-Partners, as well as personal fulfillment and professional growth for our Team Members.',
    'Avid Realty Partners, real estate investment firm, is focused on acquiring institutional-quality apartment communities at compelling valuations throughout high-growth U.S. markets. We combine rigorous institutional underwriting, disciplined risk management, and hands-on operational execution to acquire assets with asymmetric risk-adjusted return potential. Since inception, Avid has acquired more than $300 million of real estate, purchased roughly 2,500 apartment units, and successfully completed more than a half dozen full-cycle dispositions with an average project-level IRR of more than 25%.',
    'Our investment philosophy is simple: generate exceptional returns by buying well and intensively executing at the asset level. Rather than pursuing transactions in every market cycle, we seek periods of market dislocation where pricing becomes disconnected from long-term intrinsic value. Today, we believe the multifamily sector presents one of the most attractive acquisition environments in more than a decade due to elevated interest rates, excess supply in select markets, refinancing pressures, and reverse liquidity trends in the marketplace. We combine disciplined acquisitions with thoughtful asset management, intensive operational improvements, and conservative financing to maximize long-term value while protecting investor capital.',
    'Currently, Avid has deal-by-deal Limited Partner opportunities, a high yielding private credit note, and other investment products to meet a variety of client needs and structures. With a target of 20–40 multifamily acquisitions over the next 36 months, Avid is leveraging our proprietary acquisition pipeline, extreme property-level execution, and institutional reporting processes to buy at low prices in today\'s distressed environment.',
  ],
  differentiators: {
    heading: 'What Makes Avid Different',
    paragraphs: [
      'Avid combines Wall Street-quality investment analysis with experienced real estate operations. Our leadership team brings decades of experience across acquisitions, asset management, accounting, capital markets, construction, and property operations, having collectively managed billions of dollars of multifamily real estate and thousands of apartment units. Every investment undergoes extensive financial modeling, market research, demographic analysis, operational due diligence, and downside stress testing before capital is committed.',
      'Equally important, our interests remain closely aligned with those of our investors. We typically invest meaningful sponsor capital alongside our partners, maintain institutional-quality reporting and transparency, and structure our economics so that the majority of our compensation is earned only after delivering strong investment performance. Our objective is not simply to acquire apartments—it is to build long-term partnerships by consistently delivering disciplined execution, protecting capital, and generating superior risk-adjusted returns across market cycles.',
    ],
  },
};

export const platformSection = {
  title: 'A Real Estate Investment Platform',
  lead: aboutOverview.intro[0],
  stats: [
    { value: '$300M+', label: 'Real Estate Acquired' },
    { value: '2,500+', label: 'Apartment Units' },
    { value: '25%+', label: 'Avg Exit IRR' },
  ],
  gallery: [
    { src: propertyAssets.reserve, alt: 'The Reserve at Heritage' },
    { src: propertyAssets.pearl, alt: 'Pearl at Midtown' },
    { src: propertyAssets.terraces, alt: 'Terraces at Perkins Rowe' },
    { src: propertyAssets.woodglen, alt: 'Woodglen Village' },
  ],
  blocks: [
    {
      kicker: 'Who We Are',
      title: 'Institutional-Quality Acquisitions',
      body: aboutOverview.intro[1],
      image: propertyAssets.reserve,
      imageAlt: 'Institutional-quality multifamily community',
    },
    {
      kicker: 'How We Invest',
      title: 'Buy Well, Execute Intensively',
      body: aboutOverview.intro[2],
      image: propertyAssets.pearl,
      imageAlt: 'Multifamily property in a high-growth market',
      reverse: true,
    },
    {
      kicker: 'Partner With Us',
      title: 'Investment Opportunities',
      body: aboutOverview.intro[3],
      image: propertyAssets.auxo,
      imageAlt: 'Avid Realty Partners portfolio property',
    },
  ],
};

export const whyAvidContent = {
  strategicAdvantages:
    'Avid offers a variety of strategic advantages: Seasoned management team; Institutional-quality asset management and operations; Alignment between sponsor and investors, with meaningful sponsor co-investment; Laser focus on buying assets at attractive cost bases; and Radical integrity with Transparency.',
  paragraphs: [
    'Avid combines Wall Street-quality investment analysis with experienced real estate operations. Our leadership team brings decades of experience across acquisitions, asset management, accounting, capital markets, construction, and property operations, having collectively managed billions of dollars of multifamily real estate and thousands of apartment units. Every investment undergoes extensive financial modeling, market research, demographic analysis, operational due diligence, and downside stress testing before capital is committed.',
    'Equally important, our interests remain closely aligned with those of our investors. We typically invest meaningful sponsor capital alongside our partners, maintain institutional-quality reporting and transparency, and structure our economics so that the majority of our compensation is earned only after delivering strong investment performance. Our objective is not simply to acquire apartments—it is to build long-term partnerships by consistently delivering disciplined execution, protecting capital, and generating superior risk-adjusted returns across market cycles.',
  ],
  pillars: [
    {
      title: 'World Class Team',
      body: 'Avid Realty Partners is led by an experienced management team that has decades of experience in and out of the commercial real estate realm. Founder Craig Berger — a CPA, CFA, and former award-winning Wall Street equities analyst — has assembled an institutional leadership team that ran portfolios totaling billions of dollars and many thousands of multifamily units at both public (REIT) and private real estate investment firms. Our experienced leadership brings best-in-class analytics, underwriting, asset management, risk management, reporting, compliance, and more to commercial real estate investing — with more than $8M of Sponsor capital co-invested alongside our firm\'s Investor-Partners.',
    },
    {
      title: 'Buying Below Replacement Cost',
      body: 'Avid management believes there is currently a rare opportunity to acquire institutional-quality multifamily properties at low valuations well below replacement cost. These dynamics are driven by a massive post-Covid supply wave, choppier operational dynamics hitting top- and bottom-line results, the after-effects of a multifamily asset price bubble with many owners buying at peak valuations in 2020–2023, and refinance-related distress from elevated interest rates. All of these factors are combining to create discounted pricing on high-quality assets — a rare buying window that will likely only last for the next 24–36 months.',
    },
    {
      title: 'Diversified Geographic Exposures with Sunbelt & Midwest Focus',
      body: 'We are growing a portfolio with diversified geographic exposures. That said, we do tend to focus most intensively on high-growth sunbelt states — Texas, Florida, North Carolina, South Carolina, Georgia, Arizona — plus select Midwest markets including Ohio, Tennessee, Missouri, and Indiana. We are particularly active in supply-impacted metros such as Dallas, Austin, Phoenix, Orlando, and Charlotte, where refinance distress and peak-cycle acquisitions by other owners create compelling entry points for disciplined buyers.',
    },
  ],
};

export const coreValues = [
  { title: 'Radical Integrity', description: 'Integrity is our most important company value — from Investor-Partners to Residents to how we underwrite every deal.' },
  { title: 'Institutional Discipline', description: 'Wall Street-grade analytics and risk management applied to every acquisition and asset management decision.' },
  { title: 'Resident-First Execution', description: 'Safe, secure, comfortable housing at a fair price creates the feedback loop that drives property performance.' },
  { title: 'Long-Term Partnership', description: 'We build enduring relationships with Investor-Partners from acquisition through exit.' },
];

export const investmentThesis = {
  headline: 'A Rare Buying Opportunity',
  summary:
    'Avid believes there is currently a rare opportunity to acquire institutional-quality multifamily properties below replacement cost, driven by a massive supply wave, owners who bought at peak 2020–2023 valuations, refinancing distress from elevated interest rates, and discounted pricing on high-quality assets.',
};

export const targetMarkets = {
  sunbelt: ['Texas', 'Florida', 'Arizona', 'Nevada', 'North Carolina', 'South Carolina', 'Georgia'],
  midwest: ['Ohio', 'Missouri', 'Indiana', 'Tennessee'],
  supplyWave: ['Austin', 'Dallas', 'Phoenix', 'Orlando', 'Charlotte'],
};

export const acquisitionCriteria = {
  demographics: 'Median household income generally above $65,000, with a preference for white-collar and grey-collar tenant bases.',
  propertyTypes: [
    { label: 'Core-Plus', description: 'Newer institutional assets, 2015–2026 vintage' },
    { label: 'Value-Add', description: '1980s–2000s vintage with operational upside' },
  ],
  holdPeriod: 'Typically 3–7 years, with most underwriting based on a 5-year hold.',
};

export const riskFramework = [
  'Conservative leverage with a preference for Agency debt (Fannie Mae / Freddie Mac)',
  'Fixed and/or capped debt structures',
  'Geographic and asset diversification across target markets',
  'Rigorous demographic and submarket screening',
  'Focus on acquiring assets at attractive cost bases',
  'Intensive asset-level execution',
];

export const investmentOpportunityTypes = [
  { label: 'A', title: 'Direct Investment in Existing Assets', description: 'Limited partnership opportunities in value-add multifamily properties across sunbelt growth markets.' },
  { label: 'B', title: 'Direct Investment in New Development', description: 'Participate in ground-up and adaptive reuse multifamily development projects.' },
  { label: 'C', title: 'Avid Realty Partners Promissory Note', description: 'High-yielding promissory note product for qualified investors seeking fixed-income exposure.' },
  { label: 'D', title: '1031 Exchange Opportunities', description: 'Tenant-in-Common (TIC) and DST structures for investors seeking tax-deferred exchange options.' },
  { label: 'E', title: 'Resolute Multifamily Fund I', description: 'Diversified fund vehicle providing exposure to Avid\'s multifamily acquisition pipeline.' },
];

export const webinarReplays = [
  {
    title: 'The Financial Toolbox: Accounting, Forecasting, And Technology In Multifamily Real Estate',
    description: 'Watch the webinar replay for a clear roadmap to success. From analyzing intricate accounting principles specific to real estate to evaluating risk and returns effectively, stay ahead with advanced forecasting techniques in a dynamic market.',
    image: webinarAssets.cash50k,
  },
  {
    title: 'Identifying Value: Sourcing And Underwriting To Create Maximum Value In Real Estate',
    description: 'Learn practical strategies to identify unique investment opportunities. Delve into sourcing deals and underwriting a real estate investment — crucial for both seasoned investors and those new to the field.',
    image: propertyAssets.auxo,
  },
  {
    title: 'What To Do With $50K In Cash – Saving Vs. Investing In Real Estate',
    description: 'Craig Berger explains why to invest $50K in real estate versus holding it in cash. Learn how to identify lucrative opportunities, understand risks, and mitigate them effectively.',
    image: webinarAssets.cash50k,
  },
];

export const thinkBigContent = {
  headline: 'Discover the Power of Thinking Big',
  subheadline: 'Navigating The US Real Estate Market: Opportunities and Risks',
  topics: [
    { title: 'Overview', description: 'Current trends, key drivers of growth, and regional differences investors should be aware of.' },
    { title: 'Benefits', description: 'Diversification, passive income potential, and capital appreciation for passive CRE investors.' },
    { title: 'Market Demand', description: 'Understanding demand drivers to seize opportunities and make informed decisions.' },
    { title: 'Predictions', description: 'Future of the real estate market — economy, interest rates, government policies, and social trends.' },
    { title: 'Opportunities', description: 'Finding and evaluating investments: working with GPs, due diligence, and key metrics.' },
    { title: 'Risks', description: 'Market volatility, financing risks, and unexpected expenses in commercial real estate.' },
  ],
  chapters: [
    'Overview Of The U.S Real Estate Market',
    'Market Demand Analysis & Trends',
    'Key Economic Indicators Affecting The Real Estate Market',
    'Benefits Of Investing In Real Estate vs. Other Assets',
    'Opportunities & Risk Mitigation',
    'Predictions Of The Real Estate Market',
    'Is Now The Time To Invest In Real Estate?',
  ],
};

export const reportContent = {
  headline: '2023 Mid-Market Outlook',
  subheadline: 'Assessing The Economy, Recession, & Multifamily Real Estate',
  topics: [
    { title: 'Inflation', description: 'Impact on the economy, triumphs, challenges, and root causes surrounding inflation.' },
    { title: 'Economic Assessment', description: 'Comprehensive analysis including recession risk evaluation and key economic indicators.' },
    { title: 'Job Market', description: 'Labor market state and implications for individuals and the broader economy.' },
    { title: 'Housing Landscape', description: 'Current U.S. housing trends, challenges, and market dynamics.' },
    { title: 'Multifamily Outlook', description: 'Market trends, occupancy rates, financing-related distress, risks, and rewards.' },
    { title: 'Buying Opportunities', description: 'Favorable conditions for investors in 2023 and 2024 with forward-looking perspective.' },
  ],
  chapters: [
    'Inflation: Our Victory With The Three-headed Monster',
    'Revisiting The Root Causes Of Inflation',
    'Interest Rates',
    'Assessing The Economy, A Recession, & The Stock Market',
    'Modest Recession And Job Losses In 2023',
    'Job Losses Are Accelerating',
    'Current Housing Situation In The U.S',
    'Multifamily Market To See Stress, More Buying Opportunities',
    'Multifamily Apartment Market Fundamentals',
    'Occupancy Rates',
    'Financing-related Distress In The Multifamily Market',
    'Conclusion: Buying Opportunities In 2023 And 2024',
  ],
};

export const navLinks = [
  { label: 'Home', path: '/' },
  {
    label: 'About',
    children: [
      { label: 'Why Avid Realty Partners', path: '/why-avid' },
      { label: 'Meet the Team', path: '/team' },
      { label: 'Investment Approach', path: '/investment-approach' },
      { label: 'Track Record', path: '/track-record' },
    ],
  },
  { label: 'Portfolio', path: '/portfolio' },
  {
    label: 'Media',
    children: [
      { label: 'News', path: '/news' },
      { label: 'Blog', path: '/blog' },
    ],
  },
  { label: 'Contact Us', path: '/contact' },
];
