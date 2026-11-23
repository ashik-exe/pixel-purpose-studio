import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { CtaBlock } from "@/components/site/CtaBlock";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CATEGORIES, PROJECTS, type Category } from "@/lib/site-data";

type WorkSearch = { project?: string };

export const Route = createFileRoute("/work")({
  validateSearch: (search: Record<string, unknown>): WorkSearch =>
    typeof search["project"] === "string" ? { project: search["project"] } : {},
  head: () => ({
    meta: [
      { title: "Work — Selected Projects | Formant" },
      { name: "description", content: "Websites, online stores, web apps and brands designed and built by Formant — with the results they delivered." },
      { property: "og:title", content: "Work — Formant Web Studio" },
      { property: "og:description", content: "A selection of Formant's websites, stores, web apps and brand identities, with real results." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  const { project } = Route.useSearch();
  const navigate = useNavigate({ from: "/work" });
  const [filter, setFilter] = useState<"All" | Category>("All");

  const list = useMemo(() => (filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter)), [filter]);
  const active = PROJECTS.find((p) => p.id === project) ?? null;

  const openProject = (id: string | undefined) =>
    navigate({ search: id ? { project: id } : {}, replace: true, resetScroll: false });

  return (
    <>
      <PageHero
        eyebrow="Selected work 2024 — 2026"
        title="Work that"
        accent="moves the needle."
        intro="A few of the brands we've helped launch, grow and stand out. Click any project for the full story."
      >
        <div className="mt-12 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Button key={c} variant="chip" size="pill" data-active={filter === c} onClick={() => setFilter(c)}>
              {c}
              <span className="font-mono text-[10px] opacity-60">
                {c === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.category === c).length}
              </span>
            </Button>
          ))}
        </div>
      </PageHero>

      <section className="pb-24 md:pb-36">
        <div className="container-x columns-1 gap-6 sm:columns-2 lg:columns-3 [&>*]:mb-6">
          {list.map((p, i) => (
            <Reveal key={`${filter}-${p.id}`} delay={(i % 3) * 100} className="break-inside-avoid">
              <button onClick={() => openProject(p.id)} data-cursor="View" className="group block w-full text-left">
                <div className={`relative overflow-hidden rounded-3xl bg-surface ${p.tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}>
                  <img src={p.image} alt={`${p.title} project`} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-scrim via-transparent to-transparent p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    <p className="text-foreground">{p.tagline}</p>
                  </div>
                  <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 font-mono text-xs uppercase tracking-wider backdrop-blur">{p.category}</span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <h3 className="font-display text-2xl font-semibold tracking-tight transition-colors group-hover:text-primary">{p.title}</h3>
                  <span className="font-mono text-sm text-muted-foreground">{p.year}</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <Dialog open={!!active} onOpenChange={(o) => !o && openProject(undefined)}>
        <DialogContent className="block max-h-[92vh] max-w-5xl overflow-y-auto [&>button]:z-10 [&>button]:flex [&>button]:h-10 [&>button]:w-10 [&>button]:items-center [&>button]:justify-center [&>button]:rounded-full [&>button]:bg-background/80 [&>button]:opacity-100 [&>button]:backdrop-blur rounded-3xl border-border bg-background p-0 sm:rounded-3xl">
          {active && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img src={active.image} alt={`${active.title} hero`} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="-mt-16 relative p-6 md:-mt-24 md:p-12">
                <p className="eyebrow">{active.client} · {active.year}</p>
                <DialogTitle className="mt-3 font-display text-4xl font-bold tracking-tight md:text-6xl">{active.title}</DialogTitle>
                <DialogDescription className="mt-3 text-lg text-muted-foreground">{active.tagline}</DialogDescription>
                <div className="mt-5 flex flex-wrap gap-2">
                  {active.services.map((s) => (
                    <span key={s} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{s}</span>
                  ))}
                </div>

                <div className="mt-10 grid gap-8 md:grid-cols-2">
                  <div>
                    <p className="eyebrow mb-3 text-primary">The challenge</p>
                    <p className="text-foreground/90">{active.challenge}</p>
                  </div>
                  <div>
                    <p className="eyebrow mb-3 text-primary">Our solution</p>
                    <p className="text-foreground/90">{active.solution}</p>
                  </div>
                </div>

                <div className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-border bg-border">
                  {active.results.map((r) => (
                    <div key={r.label} className="bg-surface p-4 md:p-6">
                      <p className="font-display text-2xl font-bold tracking-tight text-primary md:text-5xl">{r.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground md:text-sm">{r.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10">
                  <Button asChild variant="hero" size="xl">
                    <a href={active.link} target="_blank" rel="noreferrer">
                      Visit live site <ArrowUpRight />
                    </a>
                  </Button>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      <CtaBlock />
    </>
  );
}
