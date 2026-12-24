// Copy and records used only on /about. Shared facts stay in profile.ts.

export type CareerRole = {
  title: string;
  period: string;
  /** Year and month, 1 to 12. Leave `to` out for a current role. */
  from: [number, number];
  to?: [number, number];
};

export const story = [
  'I’m Head of Technology at Focus FS in St.\u00A0John’s. I joined in April 2025 as a full stack developer, became product and tech lead in July 2026, and took on this role that September.',
  'I started at PlayPower Labs in 2019 while studying information technology at Nirma University, and stayed until August 2023. Then I did a master’s in computer engineering at Memorial University.',
  'Since June 2025 I have also worked part time as a research assistant at Western University.',
];

export const spokenLanguages = 'I speak English, Hindi and Gujarati';

// Uses currentPlatform facts, so no employer may be named here.
export const leadership = [
  {
    title: 'Own the direction and the delivery',
    body: 'I choose the technical direction and I answer for shipping it. I led one module from MVP to production, and designed the service architecture that moves read-heavy traffic off our core API.',
  },
  {
    title: 'Measure before changing',
    body: 'I want to know where the time goes before I change anything. Reprofiling our CI build led to a fix in the cache restore, and build time dropped by about 30%.',
  },
  {
    title: 'Set the security standards',
    body: 'I set the standards for security and authentication on the platform.',
  },
  {
    title: 'Mentor in the daily work',
    body: 'I mentor engineers through code review and onboarding. I also still write code myself.',
  },
];

export const career: { org: string; roles: CareerRole[] }[] = [
  {
    org: 'Focus FS',
    roles: [
      { title: 'Head of Technology', period: 'Sep 2026 – now', from: [2026, 9] },
      { title: 'Product and Tech Lead', period: 'Jul – Sep 2026', from: [2026, 7], to: [2026, 9] },
      { title: 'Full Stack Developer', period: 'Apr 2025 – Jun 2026', from: [2025, 4], to: [2026, 6] },
    ],
  },
  {
    org: 'Western University',
    roles: [{ title: 'Research Assistant', period: 'Jun 2025 – now', from: [2025, 6] }],
  },
  {
    org: 'PlayPower Labs',
    roles: [{ title: 'Full Stack Developer', period: 'May 2019 – Aug 2023', from: [2019, 5], to: [2023, 8] }],
  },
];

// Explains the empty stretch in the career chart.
export const careerNote = 'Between PlayPower Labs and Focus FS I did a master’s at Memorial University, 2023 – 2025';

export const skills = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Python, Java' },
  { group: 'Product engineering', items: 'React, Next.js, Node.js, FastAPI' },
  { group: 'Data', items: 'PostgreSQL, MongoDB, Kafka' },
  { group: 'Cloud and delivery', items: 'AWS, Google Cloud, Terraform, Docker, Kubernetes, GitHub Actions' },
  { group: 'Machine learning', items: 'PyTorch, TensorFlow' },
];

export const community = [
  { title: 'President, ISTE Students’ Chapter', place: 'IT department, Nirma University', period: '2018 – 2019' },
  { title: 'Vice President, Infocrats', place: 'IT department, Nirma University', period: '2018 – 2019' },
];
