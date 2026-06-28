import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/portfolio-data"

export function ProjectsSection() {
  return (
    <section id="projets" aria-label="Projets" className="scroll-mt-24">
      <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground">
        Projets
      </h2>

      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <a
            key={project.title}
            href={project.link}
            className="group flex flex-col rounded-xl border border-border bg-card/60 p-5 transition-colors hover:border-primary/50"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary text-pretty">
                {project.title}
                <ArrowUpRight className="ml-1 inline h-4 w-4 -translate-y-0.5 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-1 group-hover:text-primary" />
              </h3>
              <span className="shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {project.period}
              </span>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
              {project.description}
            </p>

            <span className="mt-4 inline-flex w-fit rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs font-semibold text-primary">
              {project.metric}
            </span>

            <ul className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </a>
        ))}
      </div>
    </section>
  )
}
