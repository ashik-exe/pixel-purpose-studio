import { Asterisk, Building2, Cloud, Coffee, HeartPulse, Rocket, ShoppingBag, type LucideIcon } from "lucide-react";
import { Marquee } from "@/components/site/Marquee";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { CLIENTS, INDUSTRIES } from "@/lib/site-data";

const ICONS: Record<(typeof INDUSTRIES)[number]["icon"], LucideIcon> = {
  rocket: Rocket,
  cloud: Cloud,
  bag: ShoppingBag,
  building: Building2,
  heart: HeartPulse,
  coffee: Coffee,
};

const STYLES = ["font-display font-bold", "font-sans italic font-semibold", "font-mono uppercase tracking-widest", "font-display font-medium tracking-tighter", "font-sans font-bold uppercase"];

export function WhoWeWorkWith() {
  return (
    <section className="border-y border-border bg-surface pt-24 md:pt-36">
      <div className="container-x">
        <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal>
              <p className="eyebrow mb-5">(04) — Who we work with</p>
            </Reveal>
            <h2 className="text-display">
              <SplitWords text="Built for teams that" />
              <SplitWords text="move fast." className="italic text-primary" baseDelay={200} />
            </h2>
          </div>
          <Reveal delay={150} className="md:col-span-4">
            <p className="text-muted-foreground md:text-right">From two-person startups to global brands — if you care about craft and results, we'll get along.</p>
          </Reveal>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.icon];
            return (
              <Reveal key={ind.title} delay={(i % 3) * 90} className="h-full">
                <div className="group flex h-full min-h-[220px] flex-col justify-between gap-8 bg-surface p-7 transition-colors duration-500 hover:bg-background md:p-9">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong transition-all duration-500 group-hover:-rotate-12 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">{ind.title}</h3>
                    <p className="mt-2 text-muted-foreground">{ind.text}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      <div className="mt-20 border-t border-border py-8 md:mt-28 md:py-10">
        <p className="eyebrow container-x mb-6">Trusted by ambitious teams</p>
        <Marquee duration={35} pauseOnHover className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          {CLIENTS.map((c, i) => (
            <span key={c} className="flex items-center gap-10 px-5 md:gap-16 md:px-8">
              <span className={`whitespace-nowrap text-2xl text-foreground/50 transition-colors hover:text-foreground md:text-4xl ${STYLES[i % STYLES.length]}`}>{c}</span>
              <Asterisk className="h-5 w-5 text-primary" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
