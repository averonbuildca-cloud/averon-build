import type { Metadata } from "next";
import { CTA } from "@/components/CTA";
import { PageHero } from "@/components/PageHero";
import { ProjectFilter } from "@/components/ProjectFilter";
import { localSeoKeywords, pageDescription } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: pageDescription("Featured residential and commercial project portfolio"),
  keywords: ["GTA hardscape projects", "Toronto interlock portfolio", "commercial paving projects", ...localSeoKeywords],
  openGraph: {
    title: "Averon Build Projects",
    description: "Residential outdoor living, interlock, commercial hardscape, paving, and concrete projects across the GTA.",
    images: [{ url: "/images/commercial-hardscape.png", width: 1600, height: 1200, alt: "Averon Build commercial hardscape project" }]
  }
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Residential and commercial work with a sharper standard."
        description="Filter featured Averon Build projects by category and see the kind of exterior construction finish expected from a premium GTA contractor."
        image="/images/commercial-hardscape.png"
      />
      <section className="section-pad bg-stone">
        <div className="container">
          <ProjectFilter />
        </div>
      </section>
      <CTA />
    </>
  );
}
