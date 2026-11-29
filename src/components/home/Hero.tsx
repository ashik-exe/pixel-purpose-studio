import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/site/Magnetic";
import { PROJECTS } from "@/lib/site-data";

const SPEED = 40; // px per second
const MAX_TILT = 38; // degrees at the screen edges

export function Hero() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Dhaka" }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden pb-10 pt-32 md:pt-40">
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(70%_60%_at_50%_20%,black,transparent)]" aria-hidden />
      <div className="container-x relative">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 md:mb-14">
          <span className="eyebrow flex items-center gap-2 rounded-full border border-border-strong px-4 py-2">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" /> Formant studio · Web design & development
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow" suppressHydrationWarning>Dhaka / {time || "--:--"}</span>
            <span className="eyebrow flex items-center gap-2 rounded-full border border-border-strong px-4 py-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" /> Available for projects
            </span>
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <h1 className="font-display text-[clamp(2.75rem,7vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.04em] lg:col-span-7">
            <span className="block">Formant builds</span>
            <span className="block italic text-primary">websites that work.</span>
          </h1>
          <div className="lg:col-span-5 lg:pt-3">
            <p className="max-w-md text-lg text-muted-foreground md:text-xl">
              A small, focused studio. We design, build and maintain fast, bold websites and digital products for brands that refuse to blend in.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Magnetic>
                <Button asChild variant="hero" size="lg">
                  <Link to="/contact">Start a project <ArrowUpRight /></Link>
                </Button>
              </Magnetic>
              <Magnetic>
                <Button asChild variant="line" size="lg">
                  <Link to="/work">See our work <ArrowUpRight /></Link>
                </Button>
              </Magnetic>
            </div>
            <div className="mt-8 flex justify-between border-t border-border pt-4">
              <span className="eyebrow">Independent studio</span>
              <span className="eyebrow">Est. 2018 · 240+ launches</span>
            </div>
          </div>
        </div>
      </div>

      <CardLoop />
    </section>
  );
}

function CardLoop() {
  const items = [...PROJECTS, ...PROJECTS];
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [autoplay, setAutoplay] = useState(true);
  const playing = useRef(true);
  const hovered = useRef(false);

  useEffect(() => {
    playing.current = autoplay;
  }, [autoplay]);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) setAutoplay(false);
    let offset = 0;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const track = trackRef.current;
      const wrap = wrapRef.current;
      if (track && wrap) {
        const half = track.scrollWidth / 2;
        if (playing.current && !hovered.current) offset = (offset + SPEED * dt) % half;
        track.style.transform = `translate3d(${-offset}px,0,0)`;
        const vw = wrap.clientWidth;
        const center = vw / 2;
        for (const card of Array.from(track.children) as HTMLElement[]) {
          const r = card.offsetLeft - offset + card.offsetWidth / 2;
          const n = Math.max(-1, Math.min(1, (r - center) / center));
          const inner = card.firstElementChild as HTMLElement | null;
          if (inner) inner.style.transform = `rotateY(${-n * MAX_TILT}deg) scale(${1 - Math.abs(n) * 0.08})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="relative mt-16 md:mt-20">
      <div
        ref={wrapRef}
        className="overflow-hidden py-10 [perspective:1400px] [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
        onMouseEnter={() => (hovered.current = true)}
        onMouseLeave={() => (hovered.current = false)}
        data-cursor="View"
      >
        <div ref={trackRef} className="flex w-max gap-6 will-change-transform [transform-style:preserve-3d] md:gap-10">
          {items.map((p, i) => (
            <Link key={`${p.id}-${i}`} to="/work" search={{ project: p.id }} className="block w-[260px] shrink-0 md:w-[380px]" aria-hidden={i >= PROJECTS.length} tabIndex={i >= PROJECTS.length ? -1 : 0}>
              <div className="group relative aspect-[16/11] overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_30px_60px_-25px_color-mix(in_oklab,var(--background)_80%,black)] transition-shadow">
                <img src={p.image} alt={`${p.title} — ${p.tagline}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <span className="absolute bottom-3 left-3 rounded-full bg-background/85 px-3 py-1 font-mono text-[11px] uppercase tracking-wider backdrop-blur">{p.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setAutoplay((a) => !a)}
        aria-pressed={autoplay}
        className="absolute bottom-0 right-5 flex items-center gap-2 rounded-full border border-border-strong bg-background/80 px-4 py-2 font-mono text-xs backdrop-blur transition-colors hover:border-primary md:right-10"
      >
        {autoplay ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />} Autoplay · {autoplay ? "On" : "Off"}
      </button>
    </div>
  );
}
