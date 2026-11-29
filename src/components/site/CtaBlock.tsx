import { Link } from "@tanstack/react-router";
import { ArrowRight, MousePointer2 } from "lucide-react";
import { FOUNDERS, STUDIO } from "@/lib/site-data";
import { Magnetic } from "./Magnetic";
import { Reveal } from "./Reveal";

export function CtaBlock() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-14 text-primary-foreground md:px-16 md:py-20">
            <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1360 430" preserveAspectRatio="none" aria-hidden>
              <path d="M660 0 C 760 180, 1000 170, 1360 100" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="4" />
              <path d="M680 0 C 900 120, 1150 70, 1330 0" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2" strokeDasharray="6 8" />
              <path d="M850 430 C 920 330, 1150 320, 1360 420" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="4" />
            </svg>
            <div className="relative grid items-center gap-12 lg:grid-cols-[1fr_auto]">
              <div>
                <p className="mb-6 font-mono text-xs font-semibold uppercase tracking-[0.2em]">Start here</p>
                <h2 className="font-display text-5xl font-bold leading-[1.02] tracking-tight md:text-7xl">
                  Tell us what
                  <br />
                  you need built
                </h2>
                <Magnetic strength={0.3}>
                  <a
                    href={`https://wa.me/${STUDIO.whatsapp}`}
                    target="_blank"
                    rel="noreferrer"
                    className="group mt-10 inline-flex items-center gap-2 rounded-full bg-primary-foreground px-6 py-3.5 font-semibold text-primary transition-transform hover:scale-105"
                  >
                    Chat on WhatsApp
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </Magnetic>
              </div>
              <div className="w-full max-w-md rounded-3xl bg-card p-8 text-card-foreground shadow-2xl lg:w-[26rem]">
                <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                  <span className="relative flex h-3 w-3 items-center justify-center rounded-full border border-muted-foreground">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
                  </span>
                  Available for project
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex -space-x-3">
                    {FOUNDERS.map((f) => (
                      <img key={f.name} src={f.image} alt={f.name} className="h-11 w-11 rounded-full border-2 border-card bg-muted object-cover" />
                    ))}
                  </div>
                  <span className="text-muted-foreground">+</span>
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-sm font-semibold text-background">You</span>
                  <span className="ml-auto flex items-center gap-1">
                    <MousePointer2 className="h-3.5 w-3.5 fill-foreground" />
                    <span className="rounded-full bg-foreground px-3 py-1 font-mono text-[10px] font-bold uppercase text-background">Our team</span>
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold">Quick 15-minute call</h3>
                <p className="mt-1 text-sm text-muted-foreground">Pick a time that works for you.</p>
                <Link
                  to="/contact"
                  className="group mt-7 flex items-center justify-between rounded-xl bg-primary px-6 py-3.5 font-semibold text-primary-foreground transition-shadow hover:shadow-glow"
                >
                  <span className="flex-1 text-center">Book a free call</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
