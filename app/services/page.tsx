import type { Metadata } from "next";
import Link from "next/link";
import { CTA } from "@/components/CTA";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { localSeoKeywords, pageDescription, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description: pageDescription("Services"),
  keywords: ["interlock and paver installation", "asphalt paving GTA", "concrete flatwork Toronto", "commercial hardscape construction", ...localSeoKeywords],
  openGraph: {
    title: "Averon Build Services",
    description: "Premium residential and commercial exterior construction services across the GTA.",
    images: [{ url: "/images/averon-hardscape-hero.png", width: 1600, height: 1200, alt: "Averon Build hardscape services" }]
  }
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Hardscape, paving, concrete, outdoor living, and site construction."
        description="Averon Build handles premium residential and commercial exterior scopes with careful planning, proper base construction, clean detailing, and professional execution."
      />
      <section className="section-pad bg-stone">
        <div className="container grid gap-5">
          {services.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.03}>
              <article id={service.slug} className="grid gap-8 rounded-sm border border-charcoal/10 bg-white p-6 sm:p-8 lg:grid-cols-[0.35fr_0.65fr] lg:items-center">
                <div>
                  <p className="text-xs font-black uppercase text-forest">0{index + 1} / {service.category}</p>
                  <service.icon className="mt-7 h-11 w-11 text-forest" aria-hidden="true" />
                  <h2 className="mt-5 text-3xl font-black text-charcoal">{service.title}</h2>
                </div>
                <div>
                  <p className="text-lg leading-8 text-charcoal/72">{service.description}</p>
                  <p className="mt-5 text-base leading-8 text-charcoal/58">{service.outcome}</p>
                  <Link href="/contact" className="mt-7 inline-flex text-sm font-black uppercase text-forest hover:text-charcoal">
                    Request a quote for {service.title}
                  </Link>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>
      <CTA />
    </>
  );
}
