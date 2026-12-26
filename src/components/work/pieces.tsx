import type { CaseStudy } from '@/resources/caseStudies';
import ArmScene from './ArmScene';
import Counter from './Counter';
import Queue from './Queue';

/** The moving picture of each piece of work, and the ground it stands on. */
export const pieces = {
  'multi-tenant-platform': { ground: 'bg-ink on-dark', Picture: Queue },
  'document-pipeline': { ground: 'bg-white', Picture: Counter },
  'digits-health': { ground: 'bg-steel', Picture: ArmScene },
} as const satisfies Record<CaseStudy['slug'], unknown>;
