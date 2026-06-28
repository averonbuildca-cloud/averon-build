import type { Metadata } from "next";
import Image from "next/image";
import { CTA } from "@/components/CTA";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { localSeoKeywords, pageDescription, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Commercial",
  description: pageDescription("Commercial hardscape, paving, concrete, grading, excavation, and snow removal"),
  keywords: ["commercial hardscape GTA", "commercial asphalt paving Toronto", "property management snow removal", "commercial concrete contractor Mississauga", ...localSeoKeywords],
  openGraph: {
    title: "Commercial Hardscape Construction | Averon Build",
    description: "Commercial paving, concrete, grading, hardscape construction, and snow removal across the GTA and Southern Ontario.",
    images: [{ url: "/images/commercial-hardscape.png", width: 1600, height: 1200, alt: "Commercial hardscape and paving project" }]
  }
};

export default function CommercialPage() {
  const commercialServices = services.filter((service) => service.category === "Commercial");

  return (
    <>
      <PageHero
        eyebrow="Commercial"
        title="Exterior construction for properties that need reliable execution."
        description="Averon Build supports commercial hardscape, paving, concrete, grading, excavation, and snow removal for managed sites, builders, storefronts, plazas, and multi-unit properties."
        image="/images/commercial-hardscape.png"
      />
      <section className="section-pad bg-white">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <MotionReveal>
            <p className="eyebrow">Commercial Scope</p>
            <h2 className="mt-4 display-lg">Professional crews, clear phasing, and property-ready finishes.</h2>
            <p className="mt-6 body-lg">Commercial work needs site control, access planning, predictable communication, and finishes that support daily operations.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-premium">
              <Image src="/images/commercial-hardscape.png" alt="Commercial property entrance and paving" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </MotionReveal>
        </div>
      </section>
      <section className="section-pad bg-stone">
        <div className="container grid gap-4 md:grid-cols-2">
          {commercialServices.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.04}>
              <div className="h-full rounded-sm bg-white p-6">
                <service.icon className="h-9 w-9 text-forest" aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-black text-charcoal">{service.title}</h3>
                <p className="mt-4 text-sm leading-7 text-charcoal/66">{service.description}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
