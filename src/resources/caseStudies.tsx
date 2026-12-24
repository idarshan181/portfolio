import type { CaseStudy } from './profile';

import { Decisions } from '@/components/work/Bits';
import { PipelineDiagram, PlatformDiagram, ResearchDiagram } from '@/components/work/Diagrams';
import { projects } from './projects';

type Section = { title: string; body: React.ReactNode };

export type CaseRecord = {
  /** One line for the /work index. */
  part: string;
  facts: [label: string, value: string][];
  factsNote?: string;
  diagram: React.ReactNode;
  sections: Section[];
};

// Same rule as profile.ts: no employer name in the pipeline and platform records.
export const caseRecords: Record<CaseStudy['slug'], CaseRecord> = {
  'document-pipeline': {
    part: 'I worked on the APIs and the processing pipelines',
    facts: [
      ['Average per second', 'About 50'],
      ['Average per hour', '180,000'],
      ['Average per day', '4.3 million'],
      ['My role', 'Full-stack developer'],
    ],
    factsNote: 'Averages worked out from the 3-day total, rounded',
    diagram: <PipelineDiagram />,
    sections: [
      {
        title: 'Situation',
        body: <p>Assessments came in as scanned documents. Each one had to be read and turned into a structured result.</p>,
      },
      {
        title: 'What made it hard',
        body: <p>Volume and concurrency came together. The whole load was 13 million assessments, and 30,000 scans were in progress at the same time.</p>,
      },
      {
        title: 'What I did',
        body: <p>I developed APIs and AI-driven pipelines that automated the PDF processing.</p>,
      },
      {
        title: 'Result',
        body: <p>The pipeline finished all 13 million in 3 days.</p>,
      },
      {
        title: 'My role',
        body: <p>I was a full-stack developer. I wrote code, guided architecture decisions and mentored junior engineers.</p>,
      },
      {
        title: 'Other work from earlier roles',
        body: (
          <Decisions
            items={[
              ['Cloud cost', 'About 30% lower with AWS, Docker and serverless. This was separate from the pipeline.'],
              ['Reports for parents', 'Automated reports to 10,000+ parents through the WhatsApp API.'],
              ['Interactive content', 'Usage went up by 80%.'],
              ['Apps', 'I worked on 4 cross-platform apps.'],
            ]}
          />
        ),
      },
    ],
  },
  'multi-tenant-platform': {
    part: 'I led one module to production, set the security standards and cut CI build time',
    facts: [
      ['Organizations', '20+'],
      ['Users', '600+'],
      ['CI build time', 'About 30% lower'],
      ['My role', 'Technical direction and delivery'],
    ],
    diagram: <PlatformDiagram />,
    sections: [
      {
        title: 'Situation',
        body: <p>More than 20 organizations and 600 users share one platform.</p>,
      },
      {
        title: 'What made it hard',
        body: <p>The design had to take read-heavy traffic off the core API. The background notification services were not stable, and CI builds were slower than they needed to be.</p>,
      },
      {
        title: 'What I did',
        body: (
          <Decisions
            items={[
              ['Move the reads out', 'I designed the service architecture that takes read-heavy traffic off the core API.'],
              ['Take one module all the way', 'I led it from MVP to production.'],
              ['Profile the build before changing it', 'I reprofiled the CI build and fixed the cache restore.'],
              ['Set the security baseline', 'I set the security and authentication standards for the platform.'],
              ['Settle the background work', 'I stabilized the background notification services.'],
            ]}
          />
        ),
      },
      {
        title: 'Result',
        body: (
          <>
            <p>The module is in production, the notification services are stable, and the CI build takes about 30% less time.</p>
            <dl className="mt-6 grid max-w-[440px] gap-3 text-sm">
              <div className="grid grid-cols-[56px_1fr] items-center gap-x-4">
                <dt className="text-faint">Before</dt>
                <dd className="flex items-center gap-3">
                  <span className="h-3 w-[75%] bg-foreground/30" aria-hidden />
                  100%
                </dd>
              </div>
              <div className="grid grid-cols-[56px_1fr] items-center gap-x-4">
                <dt className="text-faint">After</dt>
                <dd className="flex items-center gap-3">
                  <span className="h-3 w-[52.5%] bg-primary" aria-hidden />
                  About 70%
                </dd>
              </div>
            </dl>
            <p className="mt-3 text-sm text-faint">CI build time relative to where it started</p>
          </>
        ),
      },
      {
        title: 'My role',
        body: <p>I own the technical direction and the delivery, and I mentor the engineers. I still write code.</p>,
      },
      {
        title: 'What I brought to it',
        body: <p>In an earlier role I built an admin platform for 50+ organizations and 2,500+ users, so I had already worked on software that many organizations share.</p>,
      },
    ],
  },
  'applied-ai': {
    part: 'I support development and validate performance',
    facts: [
      ['Where', 'Western University'],
      ['Since', 'June 2025'],
      ['Status', 'Ongoing'],
      ['My role', 'Research assistant, part-time'],
    ],
    diagram: <ResearchDiagram />,
    sections: [
      {
        title: 'Situation',
        body: <p>Researchers at Western University are building a platform that assesses hand joints with data analytics and machine learning.</p>,
      },
      {
        title: 'What made it hard',
        body: <p>A clinical assessment has to be accurate and reliable, so the platform needs performance validation as well as working software.</p>,
      },
      {
        title: 'What I did, and my role',
        body: <p>I am a part-time research assistant. I support the development of the platform and run performance validation, which is used to improve the accuracy and reliability of the assessments.</p>,
      },
      {
        title: 'Result',
        body: <p>The research is ongoing, so I have no clinical results to report here.</p>,
      },
    ],
  },
};

export type LabProject = {
  id: string;
  name: string;
  description: string;
  stack: string;
  image?: { light: string; dark?: string };
  code?: string;
  demo?: string;
  demoLabel?: string;
};

const linksFor = (id: string) => {
  const project = projects.find(p => p.id === id);
  return { code: project?.github, demo: project?.demo };
};

export const lab: LabProject[] = [
  {
    id: 'cognitive-search-backend',
    name: 'Tax Scout',
    description: 'Answers questions about Canadian tax law from retrieved documents',
    stack: 'Python, FastAPI, Weaviate, an LLM, Docker',
    image: { light: '/images/projects/Tax-Scout.webp' },
    ...linksFor('cognitive-search-backend'),
    demoLabel: 'Site', // It opens a marketing page, not a working demo.
  },
  {
    id: 'faceblur-server',
    name: 'FaceBlur',
    description: 'Blurs faces in uploaded video and detects hand landmarks',
    stack: 'Python, FastAPI, OpenCV, YOLO, Docker',
    ...linksFor('faceblur-server'),
  },
  {
    id: 'linksnip',
    name: 'LinkSnip',
    description: 'Shortens links, with user accounts and link analytics',
    stack: 'Next.js, TypeScript, PostgreSQL',
    image: { light: '/images/projects/LinkSnip-light.avif', dark: '/images/projects/LinkSnip-dark.avif' },
    demo: linksFor('linksnip').demo, // The GitHub repository is not public.
  },
  {
    id: 'expense-tracker-mun',
    name: 'Expense Tracker MUN',
    description: 'Tracks income and expenses, and shows spending by category',
    stack: 'Next.js, TypeScript, PostgreSQL, Prisma, NextAuth',
    image: { light: '/images/projects/Expense-Tracker-MUN-light.webp' },
    ...linksFor('expense-tracker-mun'),
  },
];
