import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, SplitWords } from "@/components/site/Reveal";
import { Magnetic } from "@/components/site/Magnetic";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { Button } from "@/components/ui/button";
import { STUDIO } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Start a Project | Formant" },
      { name: "description", content: "Tell Formant about your website, store or app with our quick inquiry form, or reach us on WhatsApp, email or phone." },
      { property: "og:title", content: "Contact Formant — Let's Build Something Great" },
      { property: "og:description", content: "Start a project with Formant: a 4-step inquiry form, WhatsApp chat, email, phone and our Dhaka studio location." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build"
        accent="something great."
        intro="Tell us a bit about your project and we'll reply within one business day with ideas and a ballpark quote."
      />

      <section id="contact" className="pb-24 md:pb-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow mb-5">Get in touch</p>
            </Reveal>
            <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
              <SplitWords text="Prefer to talk directly?" />
            </h2>
            <Reveal delay={200}>
              <p className="mt-5 max-w-md text-lg text-muted-foreground">Fill in the form, or reach us by email, phone or WhatsApp. We reply within one business day.</p>
            </Reveal>

            <Reveal delay={300} className="mt-10 space-y-4">
              <a href={`mailto:${STUDIO.email}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Mail className="h-5 w-5" />
                </span>
                <span className="link-underline font-display text-xl font-semibold md:text-2xl">{STUDIO.email}</span>
              </a>
              <a href={`tel:${STUDIO.phone.replace(/\s/g, "")}`} className="group flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                  <Phone className="h-5 w-5" />
                </span>
                <span className="text-lg">{STUDIO.phone}</span>
              </a>
              <p className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border-strong">
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="text-muted-foreground">{STUDIO.address}</span>
              </p>
            </Reveal>

            <Reveal delay={400} className="mt-10">
              <Magnetic>
                <Button asChild variant="hero" size="xl">
                  <a href={`https://wa.me/${STUDIO.whatsapp}?text=${encodeURIComponent("Hi Formant! I'd like to talk about a project.")}`} target="_blank" rel="noreferrer">
                    <MessageCircle /> Chat on WhatsApp
                  </a>
                </Button>
              </Magnetic>
              <div className="mt-8 flex flex-wrap gap-2">
                {STUDIO.socials.map((s) => (
                  <Button key={s.label} asChild variant="line" size="pill">
                    <a href={s.href} target="_blank" rel="noreferrer">
                      {s.label} <ArrowUpRight />
                    </a>
                  </Button>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={150}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>

        <div className="container-x mt-16 md:mt-24">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-border">
              <iframe
                title="Formant studio location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(STUDIO.mapQuery)}&z=15&output=embed`}
                className="map-dark h-[320px] w-full md:h-[440px]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute left-4 top-4 rounded-2xl bg-background/90 p-4 backdrop-blur md:left-6 md:top-6">
                <p className="eyebrow">Studio HQ</p>
                <p className="mt-1 font-display text-lg font-semibold">Gulshan 2, Dhaka</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
