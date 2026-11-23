import type { ReactNode } from "react";
import { Reveal, SplitWords } from "./Reveal";

export function PageHero({ eyebrow, title, accent, intro, children }: { eyebrow: string; title: string; accent?: string; intro?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 md:pb-24 md:pt-48">
      <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary" /> {eyebrow}
          </p>
        </Reveal>
        <h1 className="text-display max-w-6xl">
          <SplitWords text={title} />
          {accent && <SplitWords text={accent} className="text-primary italic" baseDelay={title.split(" ").length * 70} />}
        </h1>
        {intro && (
          <Reveal delay={300}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground md:text-xl">{intro}</p>
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
