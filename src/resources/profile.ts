// Single source of facts for the site. Every number here is confirmed; do not add unconfirmed ones.
// `currentPlatform` and `earlierWork` must not appear next to an employer's name.

export type Role = {
  title: string;
  org: string;
  period: string;
  current: boolean;
};

export type Figure = {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
  source: string;
};

export type CaseStudy = {
  slug: 'document-pipeline' | 'multi-tenant-platform' | 'applied-ai';
  title: string;
  summary: string;
  meta: string;
};

export const profile = {
  name: 'Darshan Patel',
  role: 'Head of Technology',
  company: 'Focus FS',
  city: 'St.\u00A0John\'s',
  region: 'Newfoundland and Labrador',
  country: 'Canada',
  email: 'work.idarshan18@gmail.com',
  url: 'https://www.idarshan18.com',
  photo: '/images/avatar_main.webp',
};

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/idarshan18/' },
  { label: 'GitHub', href: 'https://github.com/idarshan181' },
  { label: 'X', href: 'https://twitter.com/idarshan18' },
];

export const roles: Role[] = [
  { title: 'Head of Technology', org: 'Focus FS', period: 'Sep 2026 – now', current: true },
  { title: 'Research Assistant', org: 'Western University', period: 'Jun 2025 – now', current: true },
  { title: 'Product and Tech Lead', org: 'Focus FS', period: 'Jul – Sep 2026', current: false },
  { title: 'Full Stack Developer', org: 'Focus FS', period: 'Apr 2025 – Jun 2026', current: false },
];

export const currentPlatform = {
  organizations: 20,
  users: 600,
  facts: [
    'Owned technical direction and delivery',
    'Led a module from MVP to production',
    'Cut CI build time by about 30% by reprofiling the build and fixing the cache restore',
    'Designed the service architecture that moves read-heavy traffic off the core API',
    'Set security and authentication standards',
    'Stabilized background notification services',
    'Mentors engineers',
  ],
};

export const earlierWork = {
  facts: [
    'Document and assessment pipeline that handled 13 million assessments in 3 days with 30,000 concurrent scans',
    'Admin platform for 50+ organizations and 2,500+ users',
    'Interactive content that raised usage by 80%',
    'Automated reports to 10,000+ parents through the WhatsApp API',
    'About 30% lower cloud cost with AWS, Docker and serverless',
    '4 cross-platform apps',
  ],
};

export const research = {
  org: 'Western University',
  facts: [
    'Hand joint assessment platform',
    'Data analytics and machine learning',
    'Clinical performance validation',
  ],
};

export const education = [
  { degree: 'MASc, Computer Engineering', school: 'Memorial University', period: '2023 – 2025' },
  { degree: 'B.Tech, Information Technology', school: 'Nirma University', period: '2016 – 2020' },
];

export const certifications = ['AWS Certified Cloud Practitioner'];

export const publications = ['Equitable Access to Intelligent Tutoring Systems Through Paper-Digital Integration'];

export const proof: Figure[] = [
  { value: 13, suffix: 'M', label: 'assessments processed in 3 days', source: 'Assessment pipeline' },
  { value: 30_000, label: 'concurrent scans', source: 'Same pipeline' },
  { value: 70, suffix: '+', label: 'organizations on platforms I built or led', source: 'Current and earlier work, combined' },
  { prefix: '~', value: 30, suffix: '%', label: 'cut in cloud cost, and again in CI build time', source: 'Two separate projects' },
];

export const principles = [
  {
    title: 'Stay with it until it ships',
    body: 'I own the technical direction and the delivery. One module went from MVP to production with me leading it.',
  },
  {
    title: 'Measure before changing',
    body: 'I reprofiled our CI build and fixed its cache restore. Build time dropped by about 30%.',
  },
  {
    title: 'Mentor and keep building',
    body: 'I mentor engineers, set the security and authentication standards, and still write code.',
  },
];

export const caseStudies: CaseStudy[] = [
  {
    slug: 'document-pipeline',
    title: '13 million assessments in 3 days',
    summary: 'A document and assessment processing pipeline that handled 30,000 concurrent scans.',
    meta: 'Document pipeline',
  },
  {
    slug: 'multi-tenant-platform',
    title: 'One platform for 20+ organizations',
    summary: 'I own technical direction and delivery for 600+ users, and designed the services that move read-heavy traffic off the core API.',
    meta: 'Multi-tenant platform',
  },
  {
    slug: 'applied-ai',
    title: 'Hand joint assessment for clinical research',
    summary: 'A Western University research platform that uses data analytics and machine learning, with clinical performance validation.',
    meta: 'Applied AI',
  },
];
