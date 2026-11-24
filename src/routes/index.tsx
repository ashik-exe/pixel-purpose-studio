import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { WhoWeWorkWith } from "@/components/home/WhoWeWorkWith";
import { Founders } from "@/components/site/Founders";
import { FaqSection } from "@/components/site/FaqSection";
import { CtaBlock } from "@/components/site/CtaBlock";
import { FAQS } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Formant — We Build Websites That Work" },
      { name: "description", content: "Formant is a web studio that designs, develops and maintains bold, high-performing websites, online stores and digital products." },
      { property: "og:title", content: "Formant — We Build Websites That Work" },
      { property: "og:description", content: "Web design, development, e-commerce, SEO and hosting from an independent studio in Dhaka, working worldwide." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <FeaturedCarousel />
      <Founders eyebrow="(03) — Leadership" title="Meet the founders." className="border-t border-border" />
      <WhoWeWorkWith />
      <FaqSection
        eyebrow="(05) — FAQ"
        title="Questions, answered."
        intro="Timelines, pricing, process and life after launch — here's what clients ask us most."
        items={FAQS}
      />
      <CtaBlock />
    </>
  );
}
