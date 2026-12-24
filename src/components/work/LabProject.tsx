import type { LabProject } from '@/resources/caseStudies';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { FaceBlurFigure } from './Diagrams';

// Decorative: the name and description sit right next to it.
export function LabImage({ project, sizes, className }: { project: LabProject; sizes: string; className?: string }) {
  const { image } = project;
  return (
    <div className={cn('relative overflow-hidden rounded-lg border bg-raised', className)}>
      {image
        ? (
            <>
              <Image src={image.light} alt="" fill sizes={sizes} className={cn('object-cover object-top', image.dark && 'dark:hidden')} />
              {image.dark && <Image src={image.dark} alt="" fill sizes={sizes} className="hidden object-cover object-top dark:block" />}
            </>
          )
        : <FaceBlurFigure className="absolute inset-0 size-full" />}
    </div>
  );
}

const linkClass = 'inline-flex h-11 min-w-11 items-center rounded-sm text-sm text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground';

export function LabLinks({ project, className }: { project: LabProject; className?: string }) {
  const demoLabel = project.demoLabel ?? 'Demo';
  return (
    <div className={cn('flex gap-5', className)}>
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} ${demoLabel.toLowerCase()}`} className={linkClass}>{demoLabel}</a>
      )}
      {project.code && (
        <a href={project.code} target="_blank" rel="noopener noreferrer" aria-label={`${project.name} code`} className={linkClass}>Code</a>
      )}
    </div>
  );
}
