import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { MotionReveal } from "@/components/MotionReveal";
import { PageHero } from "@/components/PageHero";
import { company, localSeoKeywords, pageDescription, quickContact, serviceCities } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: pageDescription("Quote requests and contact"),
  keywords: ["request construction quote GTA", "interlock quote Toronto", "commercial paving quote", ...localSeoKeywords],
  openGraph: {
    title: "Contact Averon Build",
    description: "Request a premium residential or commercial outdoor construction quote across the GTA.",
    images: [{ url: "/images/residential-outdoor-living.png", width: 1600, height: 1200, alt: "Averon Build quote request" }]
  }
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Request a quote for a premium residential or commercial exterior project."
        description="Send the address, service type, rough timing, and project notes. Averon Build will follow up with a clear next step."
        image="/images/residential-outdoor-living.png"
      />
      <section className="section-pad bg-stone">
        <div className="container grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
          <MotionReveal>
            <p className="eyebrow">Start Here</p>
            <h2 className="mt-4 display-lg">Talk to Averon Build.</h2>
            <p className="mt-6 body-lg">Call, email, or send the form with the project address and the services you need.</p>
            <div className="mt-8 grid gap-3">
              {quickContact.slice(0, 4).map((item) => (
                <a key={item.label} href={item.href} className="flex items-center gap-4 rounded-sm bg-white p-4 text-sm font-black text-charcoal transition hover:text-forest">
                  <item.icon className="h-5 w-5 text-forest" aria-hidden="true" />
                  {item.label}
                </a>
              ))}
            </div>
            <div className="mt-8 rounded-sm bg-white p-5">
              <p className="text-xs font-black uppercase text-charcoal/45">Service Area</p>
              <p className="mt-3 text-sm leading-7 text-charcoal/68">{serviceCities.join(", ")}, and surrounding Southern Ontario communities.</p>
            </div>
            <p className="mt-8 text-sm leading-7 text-charcoal/55">Direct contact: <a href={company.phoneHref} className="font-black text-forest">{company.phone}</a> or <a href={company.emailHref} className="font-black text-forest">{company.email}</a>.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <ContactForm />
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
