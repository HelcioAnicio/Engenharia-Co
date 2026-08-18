import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";
import { UnsplashImage } from "@/components/ui/UnsplashImage";
import { Badge } from "@/components/ui/Badge";
import type { ProjectCase } from "@/data/projects";

export function ProjectCard({ project }: { project: ProjectCase }) {
  return (
    <Link
      href={`/projetos/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded border border-border bg-white transition-colors hover:border-primary"
    >
      <div className="relative h-56 overflow-hidden border-b border-border">
        <UnsplashImage
          photo={project.image}
          alt={project.title}
          fill
          sourceWidth={900}
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <Badge variant="dark" className="absolute left-4 top-4">
          {project.segment}
        </Badge>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="mb-1 text-xs font-bold uppercase tracking-wider text-secondary">
          {project.location} · {project.year}
        </p>
        <h3 className="mb-2 font-heading text-lg font-bold text-primary">{project.title}</h3>
        <p className="mb-6 flex-1 text-sm leading-relaxed text-ink-muted">{project.summary}</p>
        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-accent-dark">
          Ver case
          <FiArrowRight className="transition-transform group-hover:translate-x-1" aria-hidden />
        </span>
      </div>
    </Link>
  );
}
