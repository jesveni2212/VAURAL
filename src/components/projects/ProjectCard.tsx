import Image from "next/image";
import type { Project } from "@/types/project";
import { ProjectReferenceButton } from "./ProjectReferenceButton";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex flex-col border-t border-line pt-4 lg:row-span-6 lg:grid lg:grid-rows-subgrid lg:gap-y-0">
      <Image
        src={project.image.src}
        alt={project.image.alt}
        width={1280}
        height={800}
        sizes="(min-width: 1024px) 33vw, 100vw"
        className="aspect-[8/5] w-full rounded-xl object-cover"
      />
      <p className="label-mono mt-6 text-muted">{project.category}</p>
      <h3 className="mt-2 font-serif text-3xl">{project.name}</h3>
      <p className="mt-3 text-muted">{project.summary}</p>
      <p className="mt-4 text-sm text-muted">Diseño y desarrollo: VAURAL</p>
      <div className="mt-6 flex flex-col items-start gap-4">
        <ProjectReferenceButton project={project} />
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.linkLabel}: ${project.name}`}
          className="text-sm underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          {project.linkLabel} ↗
        </a>
      </div>
    </article>
  );
}
