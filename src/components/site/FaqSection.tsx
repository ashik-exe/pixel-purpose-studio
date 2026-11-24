import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal, SplitWords } from "./Reveal";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function FaqSection({ eyebrow, title, intro, items }: { eyebrow: string; title: string; intro: string; items: readonly { q: string; a: string }[] }) {
  return (
    <section className="py-24 md:py-36">
      <div className="container-x grid gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow mb-5">{eyebrow}</p>
          </Reveal>
          <h2 className="text-display">
            <SplitWords text={title} />
          </h2>
          <Reveal delay={200}>
            <p className="mt-6 max-w-sm text-muted-foreground">{intro}</p>
            <Button asChild variant="line" size="pill" className="mt-8">
              <Link to="/contact">
                Ask us anything <ArrowUpRight />
              </Link>
            </Button>
          </Reveal>
        </div>
        <div className="md:col-span-7">
          <Accordion type="single" collapsible defaultValue="faq-0">
            {items.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`} className="border-border">
                <AccordionTrigger className="gap-6 py-6 text-left font-display text-lg font-semibold tracking-tight hover:no-underline hover:text-primary data-[state=open]:text-primary md:text-2xl [&>svg]:h-5 [&>svg]:w-5">
                  <span className="flex items-baseline gap-4">
                    <span className="font-mono text-xs font-normal text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                    {f.q}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="max-w-2xl pb-6 pl-9 text-base text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
