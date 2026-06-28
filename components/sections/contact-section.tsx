import { Mail, Phone } from "lucide-react"
import { profile } from "@/lib/portfolio-data"

export function ContactSection() {
  return (
    <section id="contact" aria-label="Contact" className="scroll-mt-24">
      <h2 className="mb-6 text-xs font-bold uppercase tracking-widest text-foreground">
        Contact
      </h2>

      <div className="rounded-xl border border-border bg-card/60 p-6 sm:p-8">
        <h3 className="text-xl font-bold text-foreground text-balance">
          Donnons vie à votre prochain projet
        </h3>
        <p className="mt-3 max-w-md leading-relaxed text-muted-foreground text-pretty">
          Vous avez un projet d&apos;application web, d&apos;intelligence
          artificielle ou de modélisation financière&nbsp;? Discutons de la
          manière dont je peux vous aider à le concrétiser.
        </p>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            <Mail className="h-4 w-4" />
            {profile.email}
          </a>
          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Phone className="h-4 w-4" />
            {profile.phone}
          </a>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          Basé à {profile.location} — disponible en télétravail et sur site.
        </p>
      </div>

      <p className="mt-12 text-xs text-muted-foreground">
        Conçu et développé par {profile.name}. Construit avec Next.js et Tailwind
        CSS.
      </p>
    </section>
  )
}
