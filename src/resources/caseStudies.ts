import { scale } from './profile';

// Same rule as profile.ts: no employer name in the platform and pipeline records.

export type CaseStudy = {
  slug: 'multi-tenant-platform' | 'document-pipeline' | 'digits-health';
  /** What it is, in two or three words. */
  name: string;
  title: string;
  /** One or two sentences, also the meta description. */
  summary: string;
  problem: string;
  /** What I did: the point, then a sentence about it. */
  did: [point: string, more?: string][];
  /** The result in one line, then the rest of it. */
  result: [line: string, more: string];
  /** Other work from the same years. */
  also?: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: 'multi-tenant-platform',
    name: 'Multi-tenant platform',
    title: 'One platform, 20+ organizations',
    summary: 'I lead this platform, which has more than 600 users. I decide how it is built, agree the work with clients and still write code.',
    problem: 'Some requests are heavy lookups that read a lot of data. When those go through the core API, every other request has to share it with them. Builds also took longer than they needed to, and background notifications were not stable.',
    did: [
      ['Heavy lookups have their own services', 'I designed the services that answer them, so the core API is free for the rest.'],
      ['Several projects at once', 'I lead them, and I agree with clients what we build and when. As technical lead I also took a major product module from MVP to production.'],
      ['Shorter builds', 'I profiled the build again and fixed its cache restore.'],
      ['Reliable notifications', 'Background notifications kept failing. I fixed the services that send them.'],
      ['Security standards for the whole platform', 'I set them. They cover how people sign in, how we confirm who they are, and what each of them can see and change.'],
      ['A team of 10', 'I lead it, mentor the engineers through code review and still write code.'],
    ],
    result: ['Builds take about 30% less time.', 'Background notifications are stable, and the product module is in production.'],
  },
  {
    slug: 'document-pipeline',
    name: 'Document pipeline',
    title: '13 million assessments in 3 days',
    summary: 'In an earlier job I worked on a pipeline that read scanned assessments and produced a result for each one.',
    problem: 'The assessments came in as scanned documents, and each one had to be read. There were 13 million of them, with 30,000 scans in progress at the same time.',
    did: [
      ['I worked on the APIs and the AI pipelines', 'They processed the scanned PDFs.'],
      ['I was a full stack developer on the team', 'I also helped with architecture decisions and mentored junior engineers.'],
    ],
    result: ['About 50 assessments every second, day and night.', 'That is the average over the 3 days it took to finish all 13 million.'],
    also: scale.earlier,
  },
  {
    slug: 'digits-health',
    name: 'Digits Health',
    title: 'Measuring movement, from shoulder to fingertips',
    summary: 'I work part time as a consultant on Digits Health. Before that I researched the same problem at Western University, starting with the hand.',
    problem: 'Digits Health assesses how joints move, with data analytics and machine learning. A shoulder does not move like a finger, so different joints get different exercises. A clinical assessment has to be accurate and reliable, and somebody has to check that it is.',
    did: [
      ['I run the clinical performance validation', 'It checks how accurate and reliable the assessments are.'],
      ['I joined Digits Health as a consultant', 'I work part time, on contract. The platform started with the hand. It now covers the wrist, elbow, shoulder and arm too.'],
      ['Before that, I researched the same problem', 'I was a part-time Research Assistant at Western University.'],
    ],
    result: ['The validation is still under way.', 'There are no results to share yet.'],
  },
];
