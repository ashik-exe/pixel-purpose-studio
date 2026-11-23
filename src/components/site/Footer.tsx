import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { STUDIO } from "@/lib/site-data";
import { Logo } from "./Logo";

const FOOT_NAV = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About & Contact" },
] as const;

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border pt-20">
      <div className="container-x grid gap-12 pb-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-muted-foreground">
            An independent web studio designing, building and caring for websites that move businesses forward.
          </p>
          <a href={`mailto:${STUDIO.email}`} className="link-underline mt-8 inline-block font-display text-2xl font-semibold md:text-3xl">
            {STUDIO.email}
          </a>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Sitemap</p>
          <ul className="space-y-2">
            {FOOT_NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="link-underline text-foreground/80 hover:text-foreground">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="eyebrow mb-4">Social</p>
          <ul className="space-y-2">
            {STUDIO.socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-1 text-foreground/80 hover:text-foreground">
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <p className="eyebrow mb-4">Studio</p>
          <p className="text-foreground/80">{STUDIO.address}</p>
          <p className="mt-2 text-foreground/80">{STUDIO.phone}</p>
          <p className="mt-6 inline-flex items-center gap-2 text-sm text-muted-foreground">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary" /> Taking new projects for Q1 2027
          </p>
        </div>
      </div>
      <div className="container-x select-none" aria-hidden>
        <p className="text-mega translate-y-[18%] text-center text-outline opacity-40">{STUDIO.name}</p>
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} {STUDIO.name} Studio. All rights reserved.</p>
          <p>Designed & built in Dhaka, for the world.</p>
        </div>
      </div>
    </footer>
  );
}
