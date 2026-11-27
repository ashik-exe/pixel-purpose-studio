import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "./Logo";
import { Magnetic } from "./Magnetic";
import { ThemeToggle } from "./ThemeToggle";
import { NAV, STUDIO } from "@/lib/site-data";

const MAIN_NAV = NAV.filter((n) => n.to !== "/contact");

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-border bg-background/70 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Logo />
          <nav className="hidden items-center gap-1 rounded-full border border-border bg-surface/60 p-1 backdrop-blur md:flex">
            {MAIN_NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground data-[status=active]:bg-foreground data-[status=active]:text-background"
                activeOptions={{ exact: true }}
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden md:block">
            <Magnetic>
              <Button asChild variant="hero" size="pill" className="data-[status=active]:shadow-glow">
                <Link to="/contact" data-cursor="Say hi">
                  Contact <ArrowUpRight />
                </Link>
              </Button>
            </Magnetic>
          </div>
          <button
            onClick={() => setOpen((o) => !o)}
            className="relative z-[70] flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-border-strong md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            <span className={`h-px w-5 bg-foreground transition-transform duration-500 ${open ? "translate-y-[3.5px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-foreground transition-transform duration-500 ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`} />
          </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[45] flex flex-col bg-background transition-[clip-path] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:hidden ${
          open ? "[clip-path:circle(150%_at_100%_0)]" : "pointer-events-none [clip-path:circle(0%_at_100%_0)]"
        }`}
      >
        <div className="container-x flex flex-1 flex-col justify-center gap-2 pt-20">
          {NAV.map((n, i) => (
            <Link
              key={n.to}
              to={n.to}
              className="font-display text-5xl font-bold tracking-tight text-foreground/90 transition-colors data-[status=active]:text-primary"
              activeOptions={{ exact: true }}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {n.label}
            </Link>
          ))}
        </div>
        <div className="container-x space-y-4 pb-10">
          <a href={`mailto:${STUDIO.email}`} className="block text-lg text-muted-foreground">
            {STUDIO.email}
          </a>
          <Button asChild variant="hero" size="xl" className="w-full">
            <Link to="/contact">
              Start a project <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </div>
    </>
  );
}
