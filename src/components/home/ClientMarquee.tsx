import { Marquee } from "@/components/site/Marquee";
import { CLIENTS } from "@/lib/site-data";
import { Asterisk } from "lucide-react";

const STYLES = ["font-display font-bold", "font-sans italic font-semibold", "font-mono uppercase tracking-widest", "font-display font-medium tracking-tighter", "font-sans font-bold uppercase"];

export function ClientMarquee() {
  return (
    <section className="border-y border-border py-8 md:py-10">
      <p className="eyebrow container-x mb-6">Trusted by ambitious teams</p>
      <Marquee duration={35} className="[mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {CLIENTS.map((c, i) => (
          <span key={c} className="flex items-center gap-10 px-5 md:gap-16 md:px-8">
            <span className={`whitespace-nowrap text-2xl text-foreground/50 transition-colors hover:text-foreground md:text-4xl ${STYLES[i % STYLES.length]}`}>{c}</span>
            <Asterisk className="h-5 w-5 text-primary" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
