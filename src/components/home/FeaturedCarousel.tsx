import { Link } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Magnetic } from "@/components/site/Magnetic";
import { PROJECTS } from "@/lib/site-data";

export function FeaturedCarousel() {
  const [emblaRef, api] = useEmblaCarousel({ align: "start", loop: true, dragFree: false });
  const [index, setIndex] = useState(0);
  const featured = PROJECTS.slice(0, 6);

  const onSelect = useCallback(() => {
    if (api) setIndex(api.selectedScrollSnap());
  }, [api]);
  useEffect(() => {
    if (!api) return;
    onSelect();
    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api, onSelect]);

  return (
    <section className="overflow-hidden py-24 md:py-36">
      <div className="container-x">
        <div className="mb-12 flex flex-col justify-between gap-6 md:mb-16 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">(02) — Selected work</p>
            </Reveal>
            <h2 className="text-display">
              <SplitWords text="Featured projects" />
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-muted-foreground">
              <span className="text-foreground">{String(index + 1).padStart(2, "0")}</span> / {String(featured.length).padStart(2, "0")}
            </span>
            <Magnetic>
              <button onClick={() => api?.scrollPrev()} aria-label="Previous project" className="flex h-14 w-14 items-center justify-center rounded-full border border-border-strong transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                <ArrowLeft className="h-5 w-5" />
              </button>
            </Magnetic>
            <Magnetic>
              <button onClick={() => api?.scrollNext()} aria-label="Next project" className="flex h-14 w-14 items-center justify-center rounded-full border border-border-strong transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground">
                <ArrowRight className="h-5 w-5" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>

      <div className="container-x">
        <div ref={emblaRef} className="overflow-visible" data-cursor="Drag">
          <div className="-ml-5 flex md:-ml-8">
            {featured.map((p) => (
              <div key={p.id} className="min-w-0 shrink-0 grow-0 basis-[88%] pl-5 sm:basis-[70%] md:basis-[55%] md:pl-8 lg:basis-[45%]">
                <Link to="/work" search={{ project: p.id }} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-surface">
                    <img src={p.image} alt={`${p.title} — ${p.tagline}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                    <span className="absolute left-4 top-4 rounded-full bg-background/80 px-3 py-1 font-mono text-xs uppercase tracking-wider backdrop-blur">{p.category}</span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-2xl font-semibold tracking-tight md:text-3xl">{p.title}</h3>
                      <p className="mt-1 text-muted-foreground">{p.tagline}</p>
                    </div>
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
