import { ArrowUpRight } from "lucide-react";
import { Reveal, SplitWords } from "./Reveal";
import { Button } from "@/components/ui/button";
import { FOUNDERS } from "@/lib/site-data";

export function Founders({ eyebrow, title = "The people behind Formant.", className = "" }: { eyebrow: string; title?: string; className?: string }) {
  return (
    <section className={`py-24 md:py-36 ${className}`}>
      <div className="container-x">
        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow mb-5">{eyebrow}</p>
            </Reveal>
            <h2 className="text-display">
              <SplitWords text={title} />
            </h2>
          </div>
          <Reveal delay={150} className="md:col-span-4">
            <p className="text-muted-foreground md:text-right">Two founders, hands-on in every project — from the first call to launch day and beyond.</p>
          </Reveal>
        </div>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          {FOUNDERS.map((f, i) => (
            <Reveal key={f.name} delay={i * 120} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-surface transition-colors duration-500 hover:border-primary/60" data-cursor="Hello">
                <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden bg-background">
                  <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_50%,black,transparent)]" aria-hidden />
                  <div className="bg-glow absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-60" aria-hidden />
                  <div className="relative aspect-square w-[62%] max-w-[340px] overflow-hidden rounded-full ring-1 ring-border-strong transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:ring-primary">
                    <img src={f.image} alt={`${f.name}, ${f.role} of Formant`} loading="lazy" className="h-full w-full scale-[1.06] object-cover" />
                  </div>
                  <span className="absolute left-5 top-5 rounded-full bg-background/85 px-3 py-1 font-mono text-xs uppercase tracking-wider backdrop-blur">{f.role}</span>
                  <span className="absolute bottom-4 right-5 font-display text-7xl font-bold text-outline transition-all duration-500 group-hover:text-outline-primary md:text-8xl">0{i + 1}</span>
                </div>
                <div className="flex flex-1 flex-col p-7 md:p-9">
                  <p className="eyebrow text-primary">{f.role} · {f.focus}</p>
                  <h3 className="mt-3 font-display text-3xl font-semibold tracking-tight md:text-4xl">{f.name}</h3>
                  <p className="mt-4 text-lg text-muted-foreground">{f.bio}</p>
                  <ul className="mt-6 flex flex-1 flex-wrap content-start gap-2">
                    {f.skills.map((sk) => (
                      <li key={sk} className="rounded-md border border-border-strong px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                        {sk}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-border pt-7">
                    {f.links.map((l) => (
                      <Button key={l.label} asChild variant="line" size="pill">
                        <a href={l.href} target="_blank" rel="noreferrer" aria-label={`${f.name} on ${l.label}`}>
                          {l.label} <ArrowUpRight />
                        </a>
                      </Button>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
