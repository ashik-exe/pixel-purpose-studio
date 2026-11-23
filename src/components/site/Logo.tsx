import { Link } from "@tanstack/react-router";
import { STUDIO } from "@/lib/site-data";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link to="/" className={`group inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight ${className}`} aria-label={`${STUDIO.name} home`}>
      <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-700 group-hover:rotate-[360deg]">
        <span className="h-2.5 w-2.5 rounded-full bg-primary-foreground" />
      </span>
      {STUDIO.name}
      <sup className="text-[10px] font-medium text-muted-foreground">®</sup>
    </Link>
  );
}
