import { Link } from "@tanstack/react-router";
import { useEffect, useRef, type CSSProperties } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Magnetic } from "@/components/site/Magnetic";

const LINES = [
  { words: ["We", "Build"], className: "" },
  { words: ["Websites"], className: "text-outline tracking-[-0.02em] md:pl-[12vw]" },
  { words: ["That", "Work."], className: "", accent: 1 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // Drives a --p (0..1) scroll progress var for the horizontal parallax on each line.
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const p = Math.min(1, Math.max(0, window.scrollY / el.offsetHeight));
        el.style.setProperty("--p", String(p));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  let wordIndex = 0;

  return (
    <section ref={ref} className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden md:justify-end pb-10 pt-28 md:pb-14" style={{ "--p": 0 } as CSSProperties}>
      <div className="bg-glow absolute -right-1/4 -top-1/4 h-[90vh] w-[90vh] rounded-full opacity-60 blur-3xl" aria-hidden />
      <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(60%_60%_at_70%_30%,black,transparent)]" aria-hidden />

      <div className="container-x relative">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 md:mb-12">
          <p className="eyebrow flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Independent web studio — Dhaka / Worldwide
          </p>
          <p className="eyebrow hidden md:block">Est. 2018 · 240+ launches</p>
        </div>

        <h1 className="text-mega" aria-label="We Build Websites That Work">
          {LINES.map((line, li) => (
            <span
              key={li}
              className={`block whitespace-nowrap will-change-transform ${line.className}`}
              style={{ transform: `translateX(calc(var(--p) * ${li % 2 === 0 ? -12 : 12}vw))` }}
              aria-hidden
            >
              {line.words.map((w, wi) => {
                const d = 150 + wordIndex++ * 110;
                return (
                  <span key={wi} className="mask-line">
                    <span className={`rise ${line.accent === wi ? "italic text-primary" : ""}`} style={{ "--d": `${d}ms` } as CSSProperties}>
                      {w}
                      {wi < line.words.length - 1 ? "\u00A0" : ""}
                    </span>
                  </span>
                );
              })}
              {li === 1 && (
                <span className="ml-4 inline-block align-middle md:ml-8">
                  <SpinBadge />
                </span>
              )}
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-8 border-t border-border pt-8 md:mt-14 md:grid-cols-12 md:items-end">
          <p className="max-w-md text-lg text-muted-foreground md:col-span-5 md:text-xl">
            We design, build and maintain bold websites and digital products for brands that refuse to blend in.
          </p>
          <div className="flex flex-wrap gap-3 md:col-span-7 md:justify-end">
            <Magnetic>
              <Button asChild variant="hero" size="xl">
                <Link to="/about" hash="contact">
                  Start a project <ArrowUpRight />
                </Link>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button asChild variant="line" size="xl">
                <Link to="/work">
                  See our work <ArrowDownRight />
                </Link>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

function SpinBadge() {
  return (
    <span className="relative inline-flex h-[0.8em] w-[0.8em] items-center justify-center">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text className="fill-foreground font-mono" style={{ fontSize: 10.5, letterSpacing: 2.2 }}>
          <textPath href="#circle">DESIGN · DEVELOP · LAUNCH · GROW ·</textPath>
        </text>
      </svg>
      <span className="h-[0.28em] w-[0.28em] rounded-full bg-primary" />
    </span>
  );
}
