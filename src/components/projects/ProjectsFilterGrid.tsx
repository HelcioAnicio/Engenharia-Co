"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/cn";
import type { ProjectCase } from "@/data/projects";

const SERVICE_FILTERS = ["Todos", "Projetos", "Laudos", "Gerenciamento"] as const;

export function ProjectsFilterGrid({ projects }: { projects: ProjectCase[] }) {
  const [serviceFilter, setServiceFilter] = useState<(typeof SERVICE_FILTERS)[number]>("Todos");
  const segments = useMemo(
    () => ["Todos", ...Array.from(new Set(projects.map((p) => p.segment)))],
    [projects]
  );
  const [segmentFilter, setSegmentFilter] = useState("Todos");

  const filtered = projects.filter((project) => {
    const matchesService = serviceFilter === "Todos" || project.serviceType === serviceFilter;
    const matchesSegment = segmentFilter === "Todos" || project.segment === segmentFilter;
    return matchesService && matchesSegment;
  });

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {SERVICE_FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setServiceFilter(filter)}
              className={cn(
                "rounded-sm border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors",
                serviceFilter === filter
                  ? "border-primary bg-primary text-white"
                  : "border-border bg-white text-ink-muted hover:border-primary hover:text-primary"
              )}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {segments.map((segment) => (
            <button
              key={segment}
              type="button"
              onClick={() => setSegmentFilter(segment)}
              className={cn(
                "rounded-sm border px-4 py-2 text-xs font-bold uppercase tracking-wide transition-colors",
                segmentFilter === segment
                  ? "border-accent bg-accent/10 text-accent-dark"
                  : "border-border bg-white text-ink-muted hover:border-accent hover:text-accent-dark"
              )}
            >
              {segment}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-muted">
          Nenhum projeto encontrado para esse filtro. Tente outra combinação.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
