import { getProjects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function ProjectsSection() {
  return (
    <section id="proyectos" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        <p className="label-mono text-muted">Proyectos</p>
        <h2
          id="projects-title"
          className="mt-4 font-serif text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95]"
        >
          Lo que ya <em>construimos.</em>
        </h2>
        <p className="mt-6 max-w-xl text-muted">Páginas y aplicaciones que diseñamos y desarrollamos.</p>
        <div className="mt-14 grid gap-12 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-0">
          {getProjects().map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
        <p className="mt-8 text-sm text-muted">
          Las vistas de SHIR Beauty y Mis Finanzas son ilustrativas, con datos de ejemplo.
        </p>
      </div>
    </section>
  );
}
