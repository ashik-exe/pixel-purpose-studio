import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Magnetic } from "./Magnetic";
import { Reveal, SplitWords } from "./Reveal";

export function CtaBlock() {
  return (
    <section className="relative overflow-hidden py-28 md:py-40">
      <div className="bg-glow absolute inset-0 opacity-70" aria-hidden />
      <div className="container-x relative text-center">
        <Reveal>
          <p className="eyebrow mb-6">Got a project in mind?</p>
        </Reveal>
        <h2 className="text-mega">
          <SplitWords text="Let's Talk" />
        </h2>
        <Reveal delay={200} className="mt-12 flex justify-center">
          <Magnetic strength={0.5}>
            <Link
              to="/about"
              hash="contact"
              data-cursor="Say hi"
              className="group flex h-40 w-40 flex-col items-center justify-center gap-1 rounded-full bg-primary font-display text-lg font-semibold text-primary-foreground transition-all duration-500 hover:shadow-glow md:h-48 md:w-48 md:text-xl"
            >
              Start a project
              <ArrowUpRight className="h-6 w-6 transition-transform duration-500 group-hover:rotate-45" />
            </Link>
          </Magnetic>
        </Reveal>
      </div>
    </section>
  );
}
