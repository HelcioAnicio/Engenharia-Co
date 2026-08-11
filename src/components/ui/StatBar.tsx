import { FiCheckCircle } from "react-icons/fi";
import { Container } from "./Container";
import { site } from "@/data/site";

export function StatBar() {
  const stats = [
    { value: site.stats.projects, label: "Projetos entregues" },
    { value: site.stats.years, label: "Anos de atuação" },
    { value: site.stats.worksValue, label: "Em obras acompanhadas" },
  ];

  return (
    <section className="border-y border-border bg-surface-alt py-10 sm:py-12">
      <Container>
        <div className="grid grid-cols-2 gap-6 divide-y divide-border sm:grid-cols-4 sm:gap-8 sm:divide-y-0 sm:divide-x">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1 pt-6 first:pt-0 sm:pt-0 sm:pl-8 sm:first:pl-0">
              <span className="font-heading text-3xl font-bold text-primary sm:text-4xl">{stat.value}</span>
              <span className="text-xs font-bold uppercase tracking-wider text-secondary">{stat.label}</span>
            </div>
          ))}
          <div className="flex flex-col gap-1 pt-6 sm:pt-0 sm:pl-8">
            <span className="font-heading text-3xl font-bold text-primary sm:text-4xl">{site.stats.artCoverage}</span>
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-accent-dark">
              <FiCheckCircle aria-hidden />
              Com ART emitida
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
