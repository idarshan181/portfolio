import ProjectCard from '@/components/work/ProjectCard';
import { projects } from '@/resources/projects';

export default function SideProjects() {
  return (
    <section aria-labelledby="projects-title" className="shell bg-white py-20 md:py-28">
      <h2 id="projects-title">Four side projects</h2>
      <div className="mt-10 grid gap-14 md:mt-14 md:grid-cols-2 md:gap-x-12 md:gap-y-20">
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}
