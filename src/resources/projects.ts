export type Project = {
  id: string;
  name: string;
  line: string;
  stack: string;
  /** Left out when there is no screenshot. */
  image?: { src: string; alt: string; width: number; height: number };
  links: { label: string; href: string }[];
};

/** The four side projects, in the order of the page. */
export const projects: Project[] = [
  {
    id: 'tax-scout',
    name: 'Tax Scout',
    line: 'Ask about Canadian tax law and it answers from the documents it finds.',
    stack: 'Python, FastAPI, Weaviate, an LLM, Docker',
    image: { src: '/images/projects/Tax-Scout.webp', alt: 'The Tax Scout home page: “Simplifying Canadian Tax Law Search”', width: 3024, height: 1646 },
    links: [{ label: 'Visit Tax Scout', href: 'https://cognitive-marketing-website.vercel.app/' }],
  },
  {
    id: 'linksnip',
    name: 'LinkSnip',
    line: 'A link shortener with accounts and analytics.',
    stack: 'Next.js, TypeScript, PostgreSQL',
    image: { src: '/images/projects/LinkSnip-light.avif', alt: 'The LinkSnip home page, with a box to paste a long link', width: 3024, height: 1640 },
    links: [{ label: 'Visit LinkSnip', href: 'https://linksnip.me/' }],
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    line: 'Income, spending and budgets on one dashboard.',
    stack: 'Next.js, TypeScript, PostgreSQL, Prisma, NextAuth',
    image: { src: '/images/projects/Expense-Tracker-MUN-light.webp', alt: 'The Expense Tracker dashboard: income, spending, recent transactions and two charts', width: 3024, height: 1954 },
    links: [
      { label: 'Visit Expense Tracker', href: 'https://expense-tracker-mun.vercel.app' },
      { label: 'Read the Expense Tracker code', href: 'https://github.com/idarshan181/ExpenseTracker-MUN' },
    ],
  },
  {
    id: 'faceblur',
    name: 'FaceBlur',
    line: 'Upload a video and it blurs the faces.',
    stack: 'Python, FastAPI, OpenCV, YOLO, Docker',
    links: [{ label: 'Read the FaceBlur code', href: 'https://github.com/idarshan181/faceblur-server-fastapi' }],
  },
];
