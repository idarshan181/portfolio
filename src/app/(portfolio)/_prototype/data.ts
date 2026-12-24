// PROTOTYPE: draft rewritten copy for the home redesign, built only from facts already in src/resources.
import { about, person } from '@/resources';
import { projects } from '@/resources/projects';

export const draft = {
  name: person.name,
  location: 'St. John\'s, Canada',
  email: 'work.idarshan18@gmail.com',
  statement: 'I build the systems behind products: APIs, data pipelines, and the interfaces people use every day.',
  now: [
    { org: 'Focus FS', role: 'Full-Stack Developer', since: '2025' },
    { org: 'Western University', role: 'Research Assistant, hand joint assessment platform', since: '2025' },
  ],
  proof: [
    { figure: '13M', label: 'assessments processed in 3 days by a PDF pipeline I built' },
    { figure: '2,500+', label: 'users across 50+ organizations on an admin portal I shipped' },
    { figure: '80%', label: 'more textbook usage after digitizing them into interactive PDFs' },
  ],
  links: [
    { label: 'GitHub', href: 'https://github.com/idarshan181' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/idarshan18/' },
    { label: 'X', href: 'https://twitter.com/idarshan18' },
  ],
  experience: about.work.experiences,
  education: about.studies.institutions,
  projects: projects.filter(p => p.id !== 'portfolio'),
};
