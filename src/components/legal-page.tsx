import Link from "next/link";

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

interface LegalPageProps {
  eyebrow: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}

export function LegalPage({ eyebrow, title, intro, updated, sections }: LegalPageProps) {
  return (
    <main className="min-h-screen bg-midnight text-pearl">
      <section className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-br from-midnight via-midnight-soft to-midnight" />
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] bg-velvet/10 rounded-full blur-3xl" />
        <div className="grain" />
        <div className="container relative z-10 py-20 lg:py-28">
          <span className="inline-block eyebrow eyebrow--accent mb-4">{eyebrow}</span>
          <h1 className="display text-4xl lg:text-6xl font-light text-pearl mb-4">{title}</h1>
          <p className="text-pearl-muted max-w-2xl text-lg">{intro}</p>
          <p className="text-xs uppercase tracking-wider text-pearl-muted/60 mt-6">
            Last updated: {updated}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container max-w-4xl">
          <div className="space-y-8">
            {sections.map((section, i) => (
              <article
                key={section.heading}
                className="bg-midnight-soft/50 border border-border/50 rounded-2xl p-6 lg:p-8"
              >
                <h2 className="headline text-2xl mb-4 flex items-baseline gap-3">
                  <span className="text-velvet-light text-base font-medium">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.heading}
                </h2>
                {section.paragraphs?.map((p) => (
                  <p key={p} className="text-pearl-muted leading-relaxed mb-3 last:mb-0">
                    {p}
                  </p>
                ))}
                {section.items && (
                  <ul className="space-y-2 text-pearl-muted">
                    {section.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-velvet flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
          <div className="mt-10 text-sm text-pearl-muted/70">
            Questions?{" "}
            <Link href="/contact" className="text-velvet-light hover:text-velvet underline">
              Contact us
            </Link>
            .
          </div>
        </div>
      </section>
    </main>
  );
}
