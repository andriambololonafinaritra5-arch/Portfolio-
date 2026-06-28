import { Award } from "lucide-react"
import { certifications, education } from "@/lib/portfolio-data"

export function EducationSection() {
  return (
    <section id="formation" aria-label="Formation" className="scroll-mt-24">
      <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground">
        Formation
      </h2>

      <ol className="flex flex-col gap-4">
        {education.map((item) => (
          <li key={item.degree}>
            <div className="group rounded-xl border border-transparent p-4 transition-colors hover:border-border hover:bg-card/60 lg:grid lg:grid-cols-8 lg:gap-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground lg:col-span-2 lg:mb-0">
                {item.period}
              </p>
              <div className="lg:col-span-6">
                <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary text-pretty">
                  {item.degree}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-primary/90">
                  {item.school}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
                  {item.description}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {item.topics.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mb-4 mt-10 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-foreground">
        <Award className="h-4 w-4 text-primary" />
        Certifications
      </h3>

      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert) => (
          <li
            key={cert.title}
            className="rounded-xl border border-border bg-card/60 p-5"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">
              {cert.issuer}
            </p>
            <h4 className="mt-1 font-semibold text-foreground text-pretty">
              {cert.title}
            </h4>
            <ul className="mt-3 flex flex-col gap-1.5">
              {cert.details.map((detail) => (
                <li
                  key={detail}
                  className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {detail}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  )
}
