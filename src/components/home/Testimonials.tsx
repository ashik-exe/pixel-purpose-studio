import { Quote } from "lucide-react";
import { Marquee } from "@/components/site/Marquee";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { TESTIMONIALS } from "@/lib/site-data";

export function Testimonials() {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x mb-12 md:mb-16">
        <Reveal>
          <p className="eyebrow mb-5">(03) — Kind words</p>
        </Reveal>
        <h2 className="text-display max-w-4xl">
          <SplitWords text="Clients say it better." />
        </h2>
      </div>
      <Marquee duration={60} pauseOnHover>
        {TESTIMONIALS.map((t) => (
          <figure key={t.name} className="mx-3 flex w-[320px] shrink-0 flex-col justify-between rounded-3xl border border-border bg-surface p-7 transition-colors duration-500 hover:border-primary md:mx-4 md:w-[440px] md:p-9">
            <Quote className="h-8 w-8 text-primary" />
            <blockquote className="mt-6 font-display text-xl leading-snug tracking-tight md:text-2xl">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary font-display font-bold text-primary-foreground">
                {t.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <span>
                <span className="block font-medium">{t.name}</span>
                <span className="block text-sm text-muted-foreground">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
