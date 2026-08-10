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
  { name: 'The Reserve at Spanish Lake', location: 'St. Louis, MO', type: 'Multifamily', units: 75, yearBuilt: 1985, acquired: 'January 2019', sold: 'October 2020', irr: '70.6%', period: 'Jan 2019 – Oct 2020', image: propertyAssets.spanishLake },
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
  title: 'Founder & Chief Executive Officer',
  credentials: 'CFA, CPA',
  image: teamAssets.craig,
  paragraphs: [
    'Craig Berger is the Founder and Chief Executive Officer of Avid Realty Partners, where he oversees corporate strategy, capital formation, acquisitions, asset management, and investor relations. Since founding Avid Realty Partners in 2015, Craig has led the acquisition of approximately 2,500 multifamily apartment and hotel units representing more than $300 million in total acquisition value across high-growth markets throughout the United States. Under his leadership, the firm has successfully completed seven full-cycle investments, generating a weighted average project-level internal rate of return (IRR) of approximately 25%.',
    'Prior to founding Avid, Craig spent more than a decade on Wall Street as a nationally recognized equity research analyst covering the global semiconductor industry. He held senior research positions at Smith Barney Citigroup and FBR Capital Markets, where he advised many of the world\'s leading institutional investors, including hedge funds, mutual funds, and pension managers. Craig earned multiple industry awards for his research and became a frequent CNBC contributor, appearing more than 75 times as an expert on technology markets and the semiconductor industry. Previous to Wall Street, Craig held several corporate finance roles at Intel Corporation.',
    'Craig is both a Chartered Financial Analyst (CFA) charterholder and a Certified Public Accountant (CPA, inactive status), bringing a disciplined institutional investment approach to capital allocation, underwriting, risk management, and long-term value creation across Avid\'s real estate and insurance platforms.',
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
    'Mary Tucker serves as Chief Financial Officer of Avid Realty Partners, where she oversees corporate finance, property and partnership accounting, financial reporting, human resources, risk management, and operational controls. She plays a key leadership role in strengthening the firm\'s financial infrastructure while supporting acquisitions, asset management, and long-term strategic growth.',
    'Mary brings nearly two decades of executive leadership experience across conventional and affordable multifamily housing, construction, development, tax credit communities, and property management. Prior to joining Avid Realty Partners in 2022, she served as Chief Operations Executive and previously Chief Financial Officer and Chief Operating Officer of KBK National Real Estate Development & Property Management, where she led finance, accounting, operations, and organizational development initiatives. She also founded Executive Elite Consulting, advising real estate companies and nonprofit organizations on financial management, governance, organizational strategy, and operational excellence. In addition, Mary has served as an adjunct accounting professor, reflecting her passion for developing future business leaders.',
    'Throughout her career, Mary has developed expertise in financial operations, internal controls, process improvement, and organizational leadership. She is recognized for implementing scalable operating procedures, developing key performance metrics, building high-performing teams, and creating financial systems that support disciplined growth and operational excellence.',
    'Mary earned a Bachelor of Science in Accounting and an MBA in Healthcare Administration from Ohio University. She also completed doctoral studies in Strategic Leadership at Liberty University. She resides in the Columbus, Ohio area with her husband and family and enjoys golf and community involvement.',
  ],
};

export const eddyBoudiwanBio = {
  name: 'Eddy Boudiwan',
  title: 'Partner & Head of Asset Management',
  image: teamAssets.eddyBoudiwan,
  imagePosition: '50% 30%',
  imageScale: 1.4,
  paragraphs: [
    'Eddy Boudiwan joined Avid Realty Partners in 2023 and serves as Partner and Head of Asset Management. He is responsible for asset management, portfolio strategy, operational execution, capital improvements, and investment performance across the firm\'s multifamily portfolio. Eddy works closely with acquisitions, property management teams, and capital partners to maximize operating performance and long-term investor returns.',
    'Eddy brings more than 20 years of institutional real estate experience spanning acquisitions, dispositions, asset management, and operations across both private and publicly traded real estate platforms. Throughout his career, he has participated in the investment and management of more than $2 billion of real estate assets, including approximately 6,000 apartment units and over 500,000 square feet of commercial properties.',
    'Prior to joining Avid, Eddy served as President & Chief Operating Officer, Real Estate Operations – USA, and previously Head of Multifamily Investments & Asset Management at Firm Capital, a diversified real estate investment platform with more than $5 billion of assets under management. In those roles, he oversaw a U.S. multifamily portfolio approaching $1 billion across numerous markets, led multidisciplinary operating teams, and directed asset management, property management, acquisitions, financing, and capital improvement initiatives.',
    'Eddy is recognized for his disciplined operating approach, detailed asset management expertise, and ability to improve property performance through strategic planning, operational execution, and data-driven decision making. His experience across acquisitions, capital markets, and day-to-day property operations provides Avid with a comprehensive perspective on creating long-term value for investors.',
  ],
};

export const luisHernandezBio = {
  name: 'Luis Hernandez',
  title: 'Chief Acquisitions Officer',
  credentials: 'MBA',
  image: teamAssets.luisHernandez,
  imagePosition: '42% 32%',
  imageScale: 1.4,
  paragraphs: [
    'Luis Hernandez joined Avid Realty Partners in 2020 and serves as Chief Acquisitions Officer. He leads the firm\'s acquisitions platform, overseeing investment sourcing, underwriting, due diligence, transaction execution, and acquisition strategy across multifamily and other commercial real estate investments. Working closely with the executive team, Luis evaluates hundreds of investment opportunities annually while directing underwriting standards and investment committee analyses for prospective acquisitions.',
    'Since joining Avid, Luis has played a central role in the acquisition and disposition of institutional-quality multifamily assets across the United States. He has helped lead the underwriting of more than 600 investment opportunities each year and has managed the execution of acquisitions totaling approximately $215 million in value, along with dispositions exceeding $80 million. His responsibilities span financial modeling, market analysis, debt evaluation, due diligence, contract negotiations, and closing coordination, while also supporting portfolio asset management and strategic planning. Public company announcements have highlighted Luis as a key member of Avid\'s acquisition team on several significant transactions.',
    'Luis combines a technical engineering background with institutional-quality financial analysis, allowing him to evaluate investment opportunities from both quantitative and operational perspectives. Prior to joining Avid, he developed experience in engineering and project-oriented disciplines that continue to inform his analytical approach to real estate investing. He earned an MBA from Nicholls State University and a Bachelor of Science in Civil Engineering from Louisiana State University (LSU).',
  ],
};

export const omarMorenoBio = {
  name: 'Omar Moreno',
  title: 'Senior Acquisition Analyst',
  image: teamAssets.omarMoreno,
  paragraphs: [
    'Omar Moreno joined Avid Realty Partners in 2022 and serves as Senior Acquisition Analyst. He is responsible for sourcing, underwriting, and evaluating multifamily apartment and commercial real estate investment opportunities across the United States. Working closely with the acquisitions team, Omar performs financial modeling, market analysis, debt evaluation, due diligence, and investment underwriting, helping identify attractive opportunities and support the firm\'s disciplined investment process.',
    'Prior to joining Avid, Omar built more than 17 years of experience in commercial banking, corporate finance, equipment leasing, and investment analysis. He held finance and lending roles with Banco Multiva, Banco Santander, CHG Meridian, and Financiamiento Integral, where he developed expertise in credit analysis, commercial underwriting, financial structuring, and portfolio management across a broad range of industries. His institutional finance background provides valuable perspective in evaluating both the operational and financial characteristics of prospective investments.',
    'Omar earned a Bachelor of Business Administration from Universidad de Las Américas in Mexico City and completed Harvard Business School Online\'s Business Management specialization through ProMéxico. He combines strong financial discipline, analytical rigor, and attention to detail with a collaborative approach that supports Avid Realty Partners\' acquisition and investment strategy.',
  ],
};

export const jeffFeldmanBio = {
  name: 'Jeffrey Feldman',
  title: 'Vice President – Asset Management & Property Operations',
  image: teamAssets.jeffFeldman,
  imagePosition: '50% 8%',
  paragraphs: [
    'Jeffrey Feldman joined Avid Realty Partners in 2020 and leads the firm\'s asset management and property operations initiatives throughout the Midwest portfolio. Working closely with the executive team, Jeff is responsible for executing business plans designed to improve property performance, enhance resident satisfaction, and maximize long-term asset value. His responsibilities include capital improvement projects, renovations, maintenance operations, staffing, regulatory compliance, vendor management, budgeting, and day-to-day operational oversight.',
    'Since joining Avid, Jeff has played an integral role in the acquisition, repositioning, and management of the firm\'s St. Louis portfolio. Together with Avid\'s leadership team, he has helped oversee the renovation and operational improvement of more than 300 apartment units and single-family rental homes, implementing value-add capital programs, improving operational efficiencies, strengthening resident experience, and driving meaningful increases in occupancy, cash flow, and long-term property value.',
    'Jeff brings a practical, hands-on management style developed through leadership roles spanning operations, accounting, sales, and customer service. He is recognized for his ability to solve operational challenges, lead on-site teams, manage construction and renovation projects, and execute complex business plans with discipline and attention to detail. His focus on operational excellence and accountability makes him an important contributor to Avid Realty Partners\' investment and asset management platform.',
  ],
};

export const jamesMacqueenBio = {
  name: 'James H. MacQueen',
  title: 'Head of Business Development',
  credentials: 'MBA',
  image: teamAssets.jamesMacqueen,
  paragraphs: [
    'James MacQueen serves as Head of Business Development for Avid Realty Partners, leading the firm\'s strategic growth initiatives, business development, acquisitions sourcing, and relationships with investors, brokers, lenders, and operating partners nationwide.',
    'James brings more than 35 years of leadership experience across commercial real estate, banking, private equity, and asset management. Throughout his career, he has managed real estate portfolios exceeding $2 billion and held senior leadership positions with Nelson Partners, PEG Companies, Carter Validus, FirstMerit Bank, KeyBank Real Estate Capital, and GE Capital Real Estate. His experience spans acquisitions, asset management, lending, development, operations, and investment management.',
    'James earned a Bachelor of Arts in Economics and History from Duke University and an MBA in Finance and Real Estate from Rice University\'s Jones Graduate School of Business. He is based in Salt Lake City, Utah.',
  ],
};

export const kudzaiMademboBio = {
  name: 'Kudzai Madembo',
  title: 'Analyst – AI & Technology Integration',
  image: teamAssets.kudzaiMadembo,
  paragraphs: [
    'Kudzai Madembo joined Avid Realty Partners as an Analyst – AI & Technology Integration, where he supports the firm\'s adoption of artificial intelligence, data analytics, workflow automation, and technology-driven business processes. Working across multiple departments, Kudzai helps identify opportunities to improve operational efficiency, enhance decision-making, and develop technology solutions that support acquisitions, asset management, and corporate operations.',
    'Prior to joining Avid, Kudzai worked as a Full Stack Developer, designing and deploying web applications, developing databases, and delivering software solutions for startups and small businesses. His experience spans software development, cloud technologies, business intelligence, data visualization, and systems integration, with expertise in Python, JavaScript, SQL, Tableau, Power BI, AWS, and Oracle Cloud. He has also developed analytical projects involving algorithmic trading, predictive modeling, and financial data analysis.',
    'Kudzai is currently pursuing a Master of Science in Data Analytics and Visualization at Yeshiva University\'s Katz School of Science and Health and earned a Bachelor of Science (Honors) in Computer Science from the University of Zimbabwe. He is an AWS Certified Solutions Architect – Associate and a member of the Association for Computing Machinery (ACM).',
  ],
};

export const team = [
  { name: 'Craig Berger', title: 'Founder & Chief Executive Officer', image: teamAssets.craig, bio: craigBergerBio },
  { name: 'Mary Tucker', title: 'Chief Financial Officer', image: teamAssets.maryTucker, bio: maryTuckerBio },
  { name: 'Eddy Boudiwan', title: 'Partner & Head of Asset Management', image: teamAssets.eddyBoudiwan, imagePosition: '50% 30%', imageScale: 1.4, bio: eddyBoudiwanBio },
  { name: 'Luis Hernandez', title: 'Chief Acquisitions Officer', image: teamAssets.luisHernandez, imagePosition: '42% 32%', imageScale: 1.4, bio: luisHernandezBio },
  { name: 'James H. MacQueen', title: 'Head of Business Development', image: teamAssets.jamesMacqueen, bio: jamesMacqueenBio },
  { name: 'Jeffrey Feldman', title: 'Vice President – Asset Management & Property Operations', image: teamAssets.jeffFeldman, imagePosition: '50% 8%', bio: jeffFeldmanBio },
  { name: 'Omar Moreno', title: 'Senior Acquisition Analyst', image: teamAssets.omarMoreno, bio: omarMorenoBio },
  { name: 'Kudzai Madembo', title: 'Analyst – AI & Technology Integration', image: teamAssets.kudzaiMadembo, bio: kudzaiMademboBio },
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
  blocks: [
    {
      kicker: 'Who We Are',
      title: 'Institutional-Quality Acquisitions',
      body: aboutOverview.intro[1],
      image: pageAssets.institutionalQualityAcquisitions,
      imageAlt: 'Terraces at Perkins Rowe in Baton Rouge, Louisiana',
    },
    {
      kicker: 'How We Invest',
      title: 'Buy Well, Execute Intensively',
      body: aboutOverview.intro[2],
      image: pageAssets.buyWellExecuteIntensively,
      imageAlt: 'Pool and amenities at an Avid multifamily community',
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
