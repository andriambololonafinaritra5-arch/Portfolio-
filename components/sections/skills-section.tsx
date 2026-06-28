import { skillGroups } from "@/lib/portfolio-data"

export function SkillsSection() {
  return (
    <section id="competences" aria-label="Compétences" className="scroll-mt-24">
      <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground">
        Compétences
      </h2>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-border bg-card/60 p-5"
          >
            <h3 className="mb-4 text-sm font-semibold text-foreground">
              {group.category}
            </h3>
            <ul className="flex flex-col gap-3">
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="font-medium text-muted-foreground">
                      {skill.name}
                    </span>
                    <span className="font-mono text-primary">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
