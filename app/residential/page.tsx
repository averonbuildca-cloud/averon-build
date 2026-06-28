import type { Metadata } from "next";
import Image from "next/image";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { CTA } from "@/components/CTA";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { localSeoKeywords, pageDescription, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Residential",
  description: pageDescription("Residential outdoor living and hardscape construction"),
  keywords: ["luxury interlock driveway GTA", "Toronto outdoor kitchen contractor", "Vaughan pergola contractor", "Richmond Hill patio contractor", ...localSeoKeywords],
  openGraph: {
    title: "Residential Outdoor Construction | Averon Build",
    description: "Premium driveways, patios, outdoor kitchens, pergolas, retaining walls, and outdoor living projects across the GTA.",
    images: [{ url: "/images/residential-outdoor-living.png", width: 1600, height: 1200, alt: "Luxury residential outdoor living project" }]
  }
};

export default function ResidentialPage() {
  const residentialServices = services.filter((service) => service.category === "Residential");

  return (
    <>
      <PageHero
        eyebrow="Residential"
        title="Outdoor living spaces that feel designed, built, and finished."
        description="Averon Build creates premium driveways, patios, retaining walls, outdoor kitchens, pergolas, and backyard environments for GTA homeowners."
        image="/images/residential-outdoor-living.png"
      />
      <section className="section-pad bg-white">
        <div className="container grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <MotionReveal>
            <p className="eyebrow">Private Residences</p>
            <h2 className="mt-4 display-lg">From curb appeal to complete outdoor rooms.</h2>
            <p className="mt-6 body-lg">Residential work is planned around lifestyle, architecture, drainage, material selection, and long-term durability. The goal is a space that looks premium without becoming fragile.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm shadow-premium">
              <Image src="/images/residential-outdoor-living.png" alt="Residential outdoor living space" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </div>
          </MotionReveal>
        </div>
      </section>
      <section className="section-pad bg-stone">
        <div className="container grid gap-4 md:grid-cols-2">
          {residentialServices.map((service, index) => (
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
      <section className="section-pad bg-charcoal text-white">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <MotionReveal>
            <p className="text-xs font-black uppercase text-white/55">Transformation</p>
            <h2 className="mt-4 text-4xl font-black sm:text-6xl">Make the backyard match the house.</h2>
            <p className="mt-6 text-base leading-8 text-white/70">A high-end exterior should feel intentional from the first step outside.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <BeforeAfterSlider />
          </MotionReveal>
        </div>
      </section>
      <CTA />
    </>
  );
}
