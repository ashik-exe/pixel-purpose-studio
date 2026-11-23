import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Plus } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SplitWords, useInView } from "@/components/site/Reveal";
import { TechIcon } from "@/components/site/TechIcon";
import { CtaBlock } from "@/components/site/CtaBlock";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FAQS, PROCESS, SERVICES, type Service } from "@/lib/site-data";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Web Design, Development, SEO & Hosting | Formant" },
      { name: "description", content: "Web design, development, e-commerce, UI/UX, SEO, hosting & maintenance and branding — with clear deliverables and starting prices." },
      { property: "og:title", content: "Services — Formant Web Studio" },
      { property: "og:description", content: "Seven services, one team. See deliverables, tech stack and starting prices for every Formant service." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  const [open, setOpen] = useState<string | null>(SERVICES[0]?.id ?? null);

  useEffect(() => {
    const id = window.location.hash.replace("#", "");
    if (id && SERVICES.some((s) => s.id === id)) {
      setOpen(id);
      setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to"
        accent="win online."
        intro="Seven disciplines under one roof. Pick one, or let us run the whole thing from strategy to launch and beyond."
      />

      <section className="pb-24 md:pb-36">
        <div className="container-x border-t border-border">
          {SERVICES.map((s, i) => (
            <Reveal key={s.id} delay={i * 50}>
              <ServiceCard service={s} open={open === s.id} onToggle={() => setOpen(open === s.id ? null : s.id)} />
            </Reveal>
          ))}
        </div>
      </section>

      <ProcessTimeline />

      <section className="py-24 md:py-36">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">FAQ</p>
            </Reveal>
            <h2 className="text-display">
              <SplitWords text="Questions, answered." />
            </h2>
            <Reveal delay={200}>
              <p className="mt-6 max-w-sm text-muted-foreground">Can't find what you're looking for? Send us a message — we reply within one business day.</p>
            </Reveal>
          </div>
          <div className="md:col-span-7">
            <Accordion type="single" collapsible defaultValue="faq-0">
              {FAQS.map((f, i) => (
                <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
                  <AccordionTrigger className="py-6 font-display text-lg font-semibold tracking-tight hover:no-underline hover:text-primary md:text-2xl [&>svg]:h-5 [&>svg]:w-5">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="max-w-2xl pb-6 text-base text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <CtaBlock />
    </>
  );
}

function ServiceCard({ service: s, open, onToggle }: { service: Service; open: boolean; onToggle: () => void }) {
  return (
    <article id={s.id} className="scroll-mt-24 border-b border-border">
      <button onClick={onToggle} aria-expanded={open} className="group flex w-full items-center gap-4 py-7 text-left md:gap-10 md:py-10">
        <span className="hidden w-12 font-mono text-sm text-muted-foreground md:block">{s.number}</span>
        <span className="flex-1">
          <span className={`block font-display text-3xl font-semibold tracking-tight transition-all duration-500 md:text-6xl ${open ? "text-primary" : "group-hover:translate-x-3"}`}>{s.title}</span>
          <span className="mt-2 block text-muted-foreground md:hidden">{s.short}</span>
        </span>
        <span className="hidden text-muted-foreground lg:block">{s.short}</span>
        <span className="hidden text-right md:block">
          <span className="eyebrow block">From</span>
          <span className="font-display text-xl font-semibold">{s.price}</span>
        </span>
        <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${open ? "rotate-45 border-primary bg-primary text-primary-foreground" : "border-border-strong"}`}>
          <Plus className="h-5 w-5" />
        </span>
      </button>
      <div className={`grid transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
        <div className="overflow-hidden">
          <div className="grid gap-8 pb-10 md:grid-cols-12 md:pl-[5.5rem]">
            <div className="md:col-span-4">
              <p className="text-lg text-foreground/90">{s.description}</p>
              <div className="mt-6 md:hidden">
                <span className="eyebrow block">Starting at</span>
                <span className="font-display text-3xl font-semibold text-primary">{s.price}</span>
              </div>
            </div>
            <div className="md:col-span-4">
              <p className="eyebrow mb-4">Deliverables</p>
              <ul className="space-y-2.5">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-3">
                    <Check className="h-4 w-4 shrink-0 text-primary" /> {d}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col justify-between gap-6 md:col-span-4">
              <div>
                <p className="eyebrow mb-4">Tech stack</p>
                <div className="flex flex-wrap gap-2">
                  {s.stack.map((t) => (
                    <TechIcon key={t.slug} tech={t} />
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-between gap-4 rounded-2xl border border-border bg-surface p-5">
                <div>
                  <span className="eyebrow block">Starting at</span>
                  <span className="font-display text-3xl font-semibold text-primary">{s.price}</span>
                </div>
                <Button asChild variant="hero" size="pill">
                  <Link to="/about" hash="contact">
                    Get a quote <ArrowUpRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function ProcessTimeline() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  return (
    <section className="relative overflow-hidden border-y border-border bg-surface py-24 md:py-36">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow mb-5">How we work</p>
        </Reveal>
        <h2 className="text-display mb-16 max-w-4xl md:mb-24">
          <SplitWords text="Four steps. Zero guesswork." />
        </h2>

        <div ref={ref} className="relative grid gap-12 md:grid-cols-4 md:gap-8">
          {/* connecting line */}
          <div className="absolute left-[1.4rem] top-0 h-full w-px bg-border md:left-0 md:top-[1.4rem] md:h-px md:w-full" aria-hidden>
            <div
              className={`h-full w-full origin-top bg-primary transition-transform duration-[2000ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:origin-left ${inView ? "scale-100" : "scale-y-0 md:scale-x-0 md:scale-y-100"}`}
            />
          </div>
          {PROCESS.map((p, i) => (
            <div
              key={p.step}
              className={`relative pl-16 transition-all duration-1000 md:pl-0 ${inView ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
              style={{ transitionDelay: `${300 + i * 250}ms` }}
            >
              <span className="absolute left-0 top-0 flex h-11 w-11 items-center justify-center rounded-full border border-primary bg-background font-mono text-sm text-primary md:relative">
                {p.step}
              </span>
              <h3 className="mt-0 font-display text-3xl font-semibold tracking-tight md:mt-8 md:text-4xl">
                {p.title}
                {i < PROCESS.length - 1 && <span className="ml-2 text-primary md:hidden">→</span>}
              </h3>
              <p className="mt-3 text-muted-foreground">{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
