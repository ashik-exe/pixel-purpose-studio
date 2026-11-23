import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/home/Hero";
import { ClientMarquee } from "@/components/home/ClientMarquee";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { Stats } from "@/components/home/Stats";
import { Testimonials } from "@/components/home/Testimonials";
import { CtaBlock } from "@/components/site/CtaBlock";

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
      <ClientMarquee />
      <ServicesPreview />
      <FeaturedCarousel />
      <Stats />
      <Testimonials />
      <CtaBlock />
    </>
  );
}
