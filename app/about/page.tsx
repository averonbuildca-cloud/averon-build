import type { Metadata } from "next";
import { CheckCircle2 } from "lucide-react";
import { CTA } from "@/components/CTA";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { company, localSeoKeywords, pageDescription, stats, trustPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: pageDescription("About Averon Build"),
  keywords: ["Averon Build GTA contractor", "premium landscape construction Toronto", "insured hardscape contractor", ...localSeoKeywords],
  openGraph: {
    title: "About Averon Build",
    description: "A premium GTA outdoor construction company for residential and commercial hardscape, paving, concrete, and outdoor living projects.",
    images: [{ url: "/images/averon-hardscape-hero.png", width: 1600, height: 1200, alt: "Averon Build hardscape construction" }]
  }
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Averon Build"
        title="A serious outdoor construction company for serious properties."
        description="Averon Build serves homeowners, builders, property managers, and commercial clients across the Greater Toronto Area and Southern Ontario."
      />
      <section className="section-pad bg-white">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <p className="eyebrow">Who We Are</p>
            <h2 className="mt-4 display-lg">Premium presentation backed by practical construction discipline.</h2>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="grid gap-6 text-base leading-8 text-charcoal/68">
              <p>
                {company.name} provides premium hardscape, paving, concrete, excavation, outdoor living, and winter property support across {company.location}. The company is built for clients who expect a clean process, durable preparation, and a finished exterior that raises the standard of the property.
              </p>
              <p>
                Whether the work is a private driveway, a complete backyard environment, a commercial entrance, or a managed property paving scope, Averon Build plans around access, drainage, elevations, material choice, and the long-term performance of the installation.
              </p>
            </div>
          </MotionReveal>
        </div>
      </section>
      <section className="section-pad bg-stone">
        <div className="container grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <MotionReveal key={stat.label} delay={index * 0.04}>
              <div className="rounded-sm bg-white p-6">
                <p className="text-4xl font-black text-forest">{stat.value}</p>
                <p className="mt-3 text-sm font-black uppercase text-charcoal/52">{stat.label}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
        <div className="container mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div key={point} className="rounded-sm bg-charcoal p-6 text-white">
              <CheckCircle2 className="h-8 w-8 text-moss" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-black">{point}</h3>
            </div>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
