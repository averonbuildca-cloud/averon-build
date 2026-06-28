import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageHero } from "@/components/PageHero";
import { localSeoKeywords, pageDescription } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: pageDescription("Frequently asked questions"),
  keywords: ["Averon Build FAQ", "GTA interlock questions", "hardscape contractor insurance", ...localSeoKeywords],
  openGraph: {
    title: "Averon Build FAQ",
    description: "Answers about service area, insurance, residential work, commercial hardscape, materials, and quote requests.",
    images: [{ url: "/images/averon-hardscape-hero.png", width: 1600, height: 1200, alt: "Averon Build FAQ" }]
  }
};

export default function FAQPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Clear answers before the site visit."
        description="Common questions about Averon Build's service area, insurance, residential and commercial capabilities, materials, and quote process."
      />
      <section className="section-pad bg-stone">
        <div className="container max-w-4xl">
          <FAQAccordion />
        </div>
      </section>
      <CTA />
    </>
  );
}
