import { createFileRoute } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Magnetic } from "@/components/site/Magnetic";
import { Counter } from "@/components/site/Counter";
import { InquiryForm } from "@/components/about/InquiryForm";
import { Button } from "@/components/ui/button";
import { STATS, STUDIO, TEAM, VALUES } from "@/lib/site-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About & Contact — Meet the Studio | Formant" },
      { name: "description", content: "Meet the Formant team, our story and values — and tell us about your project with our quick inquiry form." },
      { property: "og:title", content: "About & Contact — Formant Web Studio" },
      { property: "og:description", content: "The people behind Formant, what we believe in, and how to start a project with us." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  useEffect(() => {
    if (window.location.hash === "#contact") {
      setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 200);
    }
  }, []);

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

      {/* Team */}
      <section className="py-24 md:py-36">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow mb-5">(03) — The people</p>
          </Reveal>
          <h2 className="text-display mb-14 md:mb-20">
            <SplitWords text="Meet the crew." />
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((m, i) => (
              <Reveal key={m.name} delay={i * 100}>
                <article className="group" data-cursor="Hello">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-surface">
                    <img src={m.image} alt={`${m.name}, ${m.role}`} loading="lazy" className="h-full w-full object-cover grayscale transition-all duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-primary opacity-0 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-60" />
                    <div className="absolute inset-x-3 bottom-3 translate-y-[calc(100%+1rem)] rounded-2xl bg-background/90 p-4 text-sm backdrop-blur transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                      {m.bio}
                    </div>
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight">{m.name}</h3>
                  <p className="text-muted-foreground">{m.role}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-16 border-t border-border py-24 md:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">(04) — Start a project</p>
            </Reveal>
            <h2 className="text-display">
              <SplitWords text="Let's build" />
              <SplitWords text="something great." className="italic text-primary" baseDelay={140} />
            </h2>
            <Reveal delay={200}>
              <p className="mt-8 max-w-md text-lg text-muted-foreground">Tell us a bit about your project and we'll reply within one business day with ideas and a ballpark quote.</p>
            </Reveal>

            <Reveal delay={300} className="mt-10 space-y-4">
              <a href={`mailto:${STUDIO.email}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="link-underline font-display text-xl font-semibold md:text-2xl">{STUDIO.email}</span>
              </a>
              <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="text-lg">{STUDIO.phone}</span>
              </a>
              <p className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="text-muted-foreground">{STUDIO.address}</span>
              </p>
            </Reveal>

            <Reveal delay={400} className="mt-10">
              <Magnetic>
                <Button asChild variant="hero" size="xl">
                  <a href={`https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent("Hi Formant! I'd like to talk about a project.")}`} target="_blank" rel="noreferrer">
                    <MessageCircle /> Chat on WhatsApp
                  </a>
                </Button>
              </Magnetic>
              <div className="mt-8 flex flex-wrap gap-2">
                {STUDIO.socials.map((s) => (
                  <Button key={s.label} asChild variant="line" size="pill">
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label} <ArrowUpRight />
                    </a>
                  </Button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-16 md:mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Formant studio location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapQuery)}&z=15&output=embed`}
                className="map-dark h-[320px] w-full md:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute left-4 top-4 rounded-2xl bg-background/90 p-4 backdrop-blur md:left-6 md:top-6">
                <p className="eyebrow">Studio HQ</p>
                <p className="mt-1 font-display text-lg font-semibold">Gulshan 2, Dhaka</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
