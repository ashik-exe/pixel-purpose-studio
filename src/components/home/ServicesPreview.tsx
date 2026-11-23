import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { SERVICES } from "@/lib/site-data";
import { Button } from "@/components/ui/button";

export function ServicesPreview() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x">
        <div className="mb-14 flex flex-col justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">(01) — What we do</p>
            </Reveal>
            <h2 className="text-display max-w-3xl">
              <SplitWords text="Everything your website needs." />
            </h2>
          </div>
          <Reveal delay={150}>
            <Button asChild variant="line" size="pill">
              <Link to="/services">
                All services <ArrowUpRight />
              </Link>
            </Button>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.slice(0, 6).map((s, i) => (
            <Reveal key={s.id} delay={(i % 3) * 90} className="h-full">
              <Link
                to="/services"
                hash={s.id}
                data-cursor="Explore"
                className="fill-sweep group flex h-full min-h-[300px] flex-col justify-between bg-background p-7 transition-colors duration-500 hover:text-primary-foreground md:min-h-[360px] md:p-9"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-sm text-muted-foreground transition-colors group-hover:text-primary-foreground/70">{s.number}</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-primary-foreground/30">
                    <ArrowUpRight className="h-5 w-5" />
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground transition-colors group-hover:text-primary-foreground/80">{s.short}</p>
                  <div className="grid grid-rows-[1fr] transition-all duration-500 md:grid-rows-[0fr] md:opacity-0 md:group-hover:grid-rows-[1fr] md:group-hover:opacity-100">
                    <p className="overflow-hidden pt-3 text-sm text-muted-foreground group-hover:text-primary-foreground/80">{s.description}</p>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
