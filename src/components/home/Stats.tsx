import { Counter } from "@/components/site/Counter";
import { Reveal } from "@/components/site/Reveal";
import { STATS } from "@/lib/site-data";

export function Stats() {
  return (
    <section className="border-y border-border">
      <div className="container-x grid grid-cols-2 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 100}
            className={`py-12 md:py-20 ${i % 2 === 1 ? "border-l border-border pl-6 md:pl-10" : ""} ${i >= 2 ? "border-t border-border lg:border-t-0" : ""} ${i === 2 ? "lg:border-l lg:pl-10" : ""}`}
          >
            <p className="font-display text-6xl font-bold tracking-tighter md:text-8xl">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="eyebrow mt-3">{s.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
