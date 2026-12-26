// The one source of facts for the site. Every number is confirmed; do not add unconfirmed ones.
// Legal rule: an employer's name (Focus FS, PlayPower Labs) never stands beside an internal number,
// in visible text, metadata or structured data. `career` therefore holds no numbers except dates,
// and `strengths`, `scale` and caseStudies.ts name no employer.

export const profile = {
  name: 'Darshan Patel',
  /** How the site introduces me. My job and employer are facts for the career, /about and structured data. */
  title: 'Technical Leader',
  intro: 'designs systems, leads engineers and writes code across projects in finance, health and safety, and oil and gas',
  role: 'Head of Technology',
  company: 'Focus FS',
  companyUrl: 'https://focusfs.com',
  city: 'St.\u00A0John’s',
  region: 'Newfoundland and Labrador',
  country: 'Canada',
  email: 'work.idarshan18@gmail.com',
  url: 'https://www.idarshan18.com',
  /** A 580 by 580 cut-out. Show it at 560px or less. */
  photo: '/images/avatar_main.webp',
  calendar: 'https://cal.com/idarshan18/30min',
};

export const links = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/idarshan18/' },
  { label: 'GitHub', href: 'https://github.com/idarshan181' },
  { label: 'Twitter', href: 'https://twitter.com/idarshan18' },
];

export type Paint = 'white' | 'ink' | 'yellow';

export type CareerStep = {
  /** Year and month. Leave `to` out for a current role. */
  from: string;
  to?: string;
  title: string;
  org: string;
  period: string;
  kind: 'Study' | 'Work' | 'Research';
  line: string;
  /** On the front of its unit in the rack: the start, then a word or two. */
  plate: [start: string, label: string];
  /** The colour of its unit. */
  paint: Paint;
};

/** Oldest first. One unit in the rack for each entry, in components/scene/rack.ts. */
export const career: CareerStep[] = [
  {
    from: '2016',
    to: '2020',
    title: 'B.Tech, Information Technology',
    org: 'Nirma University',
    period: '2016 to 2020',
    kind: 'Study',
    line: 'My bachelor’s degree. I was also president of a student society in the IT department.',
    plate: ['2016', 'Bachelor’s'],
    paint: 'white',
  },
  {
    from: '2019-05',
    to: '2023-08',
    title: 'Full Stack Developer',
    org: 'PlayPower Labs',
    period: 'May 2019 to Aug 2023',
    kind: 'Work',
    line: 'I started before I finished my degree and stayed four years.',
    plate: ['May 2019', 'Developer'],
    paint: 'ink',
  },
  {
    from: '2023',
    to: '2025',
    title: 'MASc, Computer Engineering',
    org: 'Memorial University',
    period: '2023 to 2025',
    kind: 'Study',
    line: 'After four years as a developer I went back to study.',
    plate: ['2023', 'Master’s'],
    paint: 'white',
  },
  {
    from: '2025-04',
    to: '2026-06',
    title: 'Full Stack Developer',
    org: 'Focus FS',
    period: 'Apr 2025 to Jun 2026',
    kind: 'Work',
    line: 'I wrote code for the platform before I led it.',
    plate: ['Apr 2025', 'Developer'],
    paint: 'ink',
  },
  {
    from: '2025-06',
    to: '2026-09',
    title: 'Research Assistant, part time',
    org: 'Western University',
    period: 'Jun 2025 to Sep 2026',
    kind: 'Research',
    line: 'While I worked as a developer, I researched how to assess the way joints move, starting with the hand.',
    plate: ['Jun 2025', 'Research'],
    paint: 'white',
  },
  {
    from: '2026-07',
    to: '2026-09',
    title: 'Product and Tech Lead',
    org: 'Focus FS',
    period: 'Jul 2026 to Sep 2026',
    kind: 'Work',
    line: 'I led the product as well as the technology.',
    plate: ['Jul 2026', 'Tech lead'],
    paint: 'ink',
  },
  {
    from: '2026-09',
    title: 'Consultant, part time',
    org: 'Digits Health',
    period: 'Sep 2026 to now',
    kind: 'Research',
    line: 'I work on contract next to my main job, and run the clinical performance validation.',
    plate: ['Sep 2026', 'Consultant'],
    paint: 'white',
  },
  {
    from: '2026-09',
    title: 'Head of Technology',
    org: 'Focus FS',
    period: 'Sep 2026 to now',
    kind: 'Work',
    line: 'I set the architecture, own delivery, mentor the engineers and still write code.',
    plate: ['Now', 'Head of Tech'],
    paint: 'yellow',
  },
];

/** What I bring to a team: one module of the machine for each, with proof. No employer name here. */
export const strengths = [
  { id: 'solve', title: 'Solve', body: 'When something keeps breaking, I find the cause. Background notifications kept failing on our platform, so I fixed the services that send them. They are stable now.' },
  { id: 'deliver', title: 'Deliver', body: 'I see work through to the end. I took a major product module from first version to release, and I talk to clients myself to agree what we build and when.' },
  { id: 'protect', title: 'Protect', body: 'I keep shared systems safe. More than 20 organizations use our platform, and I set the rules for who can sign in and what each person can see and change.' },
  { id: 'teach', title: 'Teach', body: 'I help people get better. I lead a team of 10, bring new engineers up to speed myself and mentor everyone through code review.' },
  { id: 'build', title: 'Build', body: 'I still write code. Our builds were slow, so I profiled them and fixed how they restore their cache. They now take about 30% less time.' },
] as const;

/** Confirmed numbers, from the current platform and from earlier work. No employer name here. */
export const scale = {
  organizations: '70+',
  platform: { organizations: '20+', users: '600+' },
  adminPlatform: { organizations: '50+', users: '2,500+' },
  pipeline: { assessments: '13 million', days: 3, perSecond: 50, scans: '30,000' },
  earlier: 'For earlier teams I also sent automated reports to more than 10,000 parents on WhatsApp, built interactive content that raised usage by 80%, shipped 4 cross-platform apps and helped lower a cloud bill by about 30%.',
};

export const publication = {
  title: 'Equitable Access to Intelligent Tutoring Systems Through Paper-Digital Integration',
  venue: 'ITS 2022',
  about: 'a conference on intelligent tutoring systems',
  /** Date and authors as the preprint page at `href` gives them. */
  date: '2022-04-06',
  authors: ['Nirmal Patel', 'Mithilesh Thakkar', 'Bansri Rabadiya', 'Darshan Patel', 'Shrey Malvi', 'Aditya Sharma', 'Derek Lomas'],
  href: 'https://easychair.org/publications/preprint/gbGV',
};

export const certifications = ['AWS Certified Cloud Practitioner'];
