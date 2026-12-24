import { lab } from '@/resources/caseStudies';
import { LabImage, LabLinks } from './LabProject';

const [taxScout, faceBlur] = lab;

const items = [
  {
    project: taxScout,
    body: 'Search over Canadian tax law. Weaviate retrieves the passages that match a question, and an LLM writes the answer from them.',
  },
  {
    project: faceBlur,
    body: 'A server for private video. It finds the faces, blurs them, and can detect hand landmarks too.',
  },
];

export default function RelatedWork() {
  return (
    <section className="border-t pb-16 pt-12 md:pb-24 md:pt-16">
      <h2 className="text-3xl font-medium tracking-[-0.02em]">Related side projects</h2>
      <div className="mt-8 grid gap-x-8 gap-y-12 md:grid-cols-[7fr_5fr]">
        {items.map(({ project, body }, i) => (
          <div key={project.id}>
            <LabImage project={project} sizes={i ? '(min-width: 768px) 40vw, 100vw' : '(min-width: 768px) 56vw, 100vw'} className="h-52 rounded-2xl md:h-80" />
            <h3 className="mt-5 text-xl font-medium">{project.name}</h3>
            <p className="mt-2 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{body}</p>
            <p className="mt-2 text-sm text-faint">{project.stack}</p>
            <LabLinks project={project} className="mt-1" />
          </div>
        ))}
      </div>
    </section>
  );
}
