import Image from "next/image"
import { about, spokenLanguages } from "@/lib/portfolio-data"

export function AboutSection() {
  return (
    <section id="apropos" aria-label="À propos" className="scroll-mt-24">
      <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground lg:sr-only">
        À propos
      </h2>

      <div className="relative mb-8 overflow-hidden rounded-xl border border-border">
        <Image
          src="/illustrations/neural-network.png"
          alt="Illustration abstraite d'un réseau de neurones et de flux de données"
          width={1200}
          height={600}
          className="h-44 w-full object-cover sm:h-56"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      <div className="flex flex-col gap-4">
        {about.map((paragraph, i) => (
          <p key={i} className="leading-relaxed text-muted-foreground text-pretty">
            {paragraph}
          </p>
        ))}
      </div>

      <div className="mt-8">
        <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-foreground">
          Langues
        </h3>
        <ul className="flex flex-wrap gap-3">
          {spokenLanguages.map((lang) => (
            <li
              key={lang.name}
              className="rounded-lg border border-border bg-card/60 px-4 py-2"
            >
              <span className="text-sm font-semibold text-foreground">
                {lang.name}
              </span>
              <span className="ml-2 text-xs text-muted-foreground">
                {lang.level}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
