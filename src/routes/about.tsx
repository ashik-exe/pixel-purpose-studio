import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Counter } from "@/components/site/Counter";
import { Founders } from "@/components/site/Founders";
import { CtaBlock } from "@/components/site/CtaBlock";
import { STATS, VALUES } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Our Story, Values & Founders | Formant" },
      { name: "description", content: "How Formant started, the values behind every project, and the two co-founders who lead the studio." },
      { property: "og:title", content: "About Formant — Story, Values & Leadership" },
      { property: "og:description", content: "Meet Formant's co-founders and learn what the studio believes in." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About the studio" title="A small studio with" accent="big ambitions." />

      {/* Story */}
      <section className="pb-24 md:pb-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Reveal>
              <p className="eyebrow md:sticky md:top-32">(01) — Our story</p>
            </Reveal>
          </div>
          <div className="md:col-span-8">
            <Reveal>
              <p className="font-display text-2xl font-medium leading-tight tracking-tight md:text-4xl">
                Formant started in 2018 in a tiny Dhaka apartment with two laptops and one belief:{" "}
                <span className="text-primary">small businesses deserve world-class websites too.</span>
              </p>
            </Reveal>
            <Reveal delay={150}>
              <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
                Today we're a team of 18 designers, developers and strategists working with founders, scale-ups and established brands across four continents. We still work the same way —
                small senior teams, honest timelines, and an obsession with the details that make a website feel effortless.
              </p>
            </Reveal>
            <div className="mt-14 grid grid-cols-2 gap-8 border-t border-border pt-10 md:grid-cols-4">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 80}>
                  <p className="font-display text-4xl font-bold tracking-tighter md:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-border bg-surface py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-5">(02) — What we believe</p>
          </Reveal>
          <h2 className="text-display mb-14 max-w-4xl md:mb-20">
            <SplitWords text="Values we won't compromise." />
          </h2>
          <div className="grid gap-px overflow-hidden rounded-3xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 90} className="h-full">
                <div className="group flex h-full min-h-[260px] flex-col justify-between bg-surface p-7 transition-colors duration-500 hover:bg-background md:p-9">
                  <span className="font-display text-6xl font-bold text-outline transition-all duration-500 group-hover:text-outline-primary">0{i + 1}</span>
                  <div>
                    <h3 className="font-display text-2xl font-semibold tracking-tight">{v.title}</h3>
                    <p className="mt-3 text-muted-foreground">{v.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Founders eyebrow="(03) — Leadership" title="Led by two co-founders." />

      <CtaBlock />
    </>
  );
}
