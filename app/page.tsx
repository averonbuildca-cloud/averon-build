import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, CheckCircle2, HomeIcon } from "lucide-react";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { ContactForm } from "@/components/ContactForm";
import { MotionReveal } from "@/components/MotionReveal";
import { ServiceGrid } from "@/components/ServiceGrid";
import { company, localSeoKeywords, materialBrands, processSteps, projects, stats, testimonials, trustPoints } from "@/lib/site";

export const metadata: Metadata = {
  title: "Averon Build | Premium GTA Hardscape, Paving & Outdoor Construction",
  description: "Premium GTA contractor for interlock, pavers, asphalt paving, concrete flatwork, retaining walls, outdoor kitchens, pergolas, commercial hardscape, grading, excavation, and snow removal.",
  keywords: localSeoKeywords,
  openGraph: {
    title: "Averon Build | Premium Outdoor Construction Across the GTA",
    description: "High-end residential and commercial hardscape, paving, concrete, outdoor living, grading, excavation, and snow removal across Southern Ontario.",
    images: [{ url: "/images/residential-outdoor-living.png", width: 1600, height: 1200, alt: "Premium Averon Build outdoor living project" }]
  }
};

export default function Home() {
  return (
    <>
      <section className="relative min-h-screen overflow-hidden bg-charcoal text-white">
        <Image src="/images/residential-outdoor-living.png" alt="Luxury GTA outdoor living construction by Averon Build" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 image-shade" />
        <div className="container relative flex min-h-screen items-end px-5 pb-16 pt-36 sm:px-8 lg:px-12 lg:pb-24">
          <MotionReveal>
            <div className="max-w-6xl">
              <p className="text-xs font-black uppercase text-white/70">Greater Toronto Area / Southern Ontario</p>
              <h1 className="mt-5 display-xl">Premium Outdoor Construction Across the GTA</h1>
              <p className="mt-6 max-w-3xl text-lg leading-8 text-white/78 sm:text-xl">
                High-end interlock, paving, concrete, retaining walls, outdoor kitchens, pergolas, commercial hardscape construction, grading, excavation, and snow removal.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary">Request a Quote</Link>
                <Link href="/projects" className="btn-secondary">View Projects</Link>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <section className="border-y border-charcoal/10 bg-white px-5 py-5 sm:px-8 lg:px-12">
        <div className="container grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {trustPoints.map((point) => (
            <div key={point} className="flex items-center gap-3 rounded-sm bg-stone px-4 py-4">
              <CheckCircle2 className="h-5 w-5 text-forest" aria-hidden="true" />
              <span className="text-sm font-black uppercase text-charcoal">{point}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-pad bg-stone">
        <div className="container">
          <MotionReveal>
            <div className="max-w-4xl">
              <p className="eyebrow">Core Services</p>
              <h2 className="mt-4 display-lg">Exterior construction with the finish of a design studio and the discipline of a serious contractor.</h2>
              <p className="mt-6 body-lg">Averon Build is positioned for projects where appearance, preparation, drainage, schedule, and durability all matter.</p>
            </div>
          </MotionReveal>
          <div className="mt-12">
            <ServiceGrid compact />
          </div>
        </div>
      </section>

      <section className="section-pad bg-charcoal text-white">
        <div className="container">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <MotionReveal>
              <p className="text-xs font-black uppercase text-white/52">Featured Work</p>
              <h2 className="mt-4 max-w-3xl text-4xl font-black sm:text-6xl">Cinematic project finishes for residential and commercial properties.</h2>
            </MotionReveal>
            <Link href="/projects" className="btn-secondary self-start lg:self-end">View All Projects</Link>
          </div>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {projects.slice(0, 3).map((project, index) => (
              <MotionReveal key={project.title} delay={index * 0.06}>
                <article className="group overflow-hidden rounded-sm border border-white/10 bg-white/5">
                  <div className="relative h-80 overflow-hidden">
                    <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                  <div className="p-6">
                    <p className="text-xs font-black uppercase text-moss">{project.category} / {project.location}</p>
                    <h3 className="mt-3 text-2xl font-black">{project.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-white/68">{project.detail}</p>
                  </div>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <MotionReveal>
            <p className="eyebrow">Before / After</p>
            <h2 className="mt-4 display-lg">The value is in the transformation and the construction behind it.</h2>
            <p className="mt-6 body-lg">Use the slider to compare a dated outdoor space with a premium interlock patio, retaining planters, outdoor kitchen, pergola, lighting, and corrected grades.</p>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <BeforeAfterSlider />
          </MotionReveal>
        </div>
      </section>

      <section className="section-pad bg-stone">
        <div className="container grid gap-6 lg:grid-cols-2">
          <MotionReveal>
            <Link href="/commercial" className="group relative block min-h-[560px] overflow-hidden rounded-sm bg-charcoal p-8 text-white sm:p-10">
              <Image src="/images/commercial-hardscape.png" alt="Commercial hardscape construction" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-50 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/50 to-transparent" />
              <div className="relative flex h-full flex-col justify-end">
                <Building2 className="h-10 w-10 text-moss" aria-hidden="true" />
                <h2 className="mt-5 text-4xl font-black sm:text-5xl">Commercial Capabilities</h2>
                <p className="mt-5 max-w-xl leading-8 text-white/76">Hardscape, paving, grading, concrete, and winter access support for managed properties, builders, commercial sites, and multi-unit assets.</p>
                <span className="mt-8 inline-flex items-center text-sm font-black uppercase">Explore Commercial <ArrowRight className="ml-2 h-4 w-4" /></span>
              </div>
            </Link>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Link href="/residential" className="group relative block min-h-[560px] overflow-hidden rounded-sm bg-charcoal p-8 text-white sm:p-10">
              <Image src="/images/residential-outdoor-living.png" alt="Residential outdoor living construction" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover opacity-55 transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-transparent" />
              <div className="relative flex h-full flex-col justify-end">
                <HomeIcon className="h-10 w-10 text-moss" aria-hidden="true" />
                <h2 className="mt-5 text-4xl font-black sm:text-5xl">Residential Outdoor Living</h2>
                <p className="mt-5 max-w-xl leading-8 text-white/76">Driveways, patios, retaining walls, outdoor kitchens, pergolas, and complete spaces built for daily use and lasting curb appeal.</p>
                <span className="mt-8 inline-flex items-center text-sm font-black uppercase">Explore Residential <ArrowRight className="ml-2 h-4 w-4" /></span>
              </div>
            </Link>
          </MotionReveal>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container">
          <MotionReveal>
            <p className="eyebrow">Process</p>
            <h2 className="mt-4 max-w-4xl display-lg">A cleaner path from first conversation to final walkthrough.</h2>
          </MotionReveal>
          <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {processSteps.map((step, index) => (
              <MotionReveal key={step.title} delay={index * 0.05}>
                <div className="h-full rounded-sm border border-charcoal/10 bg-stone p-6">
                  <step.icon className="h-8 w-8 text-forest" aria-hidden="true" />
                  <p className="mt-8 text-xs font-black uppercase text-charcoal/38">0{index + 1}</p>
                  <h3 className="mt-3 text-2xl font-black text-charcoal">{step.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-charcoal/66">{step.text}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-5 py-14 text-white sm:px-8 lg:px-12">
        <div className="container grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="text-xs font-black uppercase text-white/50">Materials & Brands</p>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">Premium products. Proper installation.</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {materialBrands.map((brand) => (
              <div key={brand} className="rounded-sm border border-white/10 bg-white/5 p-5 text-center text-sm font-black uppercase">{brand}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-stone">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <MotionReveal>
            <p className="eyebrow">Proof Points</p>
            <h2 className="mt-4 display-lg">Built to earn trust before the first machine arrives.</h2>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-sm bg-white p-5">
                  <p className="text-3xl font-black text-forest">{stat.value}</p>
                  <p className="mt-2 text-xs font-black uppercase text-charcoal/48">{stat.label}</p>
                </div>
              ))}
            </div>
          </MotionReveal>
          <div className="grid gap-4">
            {testimonials.map((testimonial, index) => (
              <MotionReveal key={testimonial.area} delay={index * 0.05}>
                <figure className="rounded-sm bg-white p-6">
                  <blockquote className="text-lg leading-8 text-charcoal/76">"{testimonial.quote}"</blockquote>
                  <figcaption className="mt-5 text-sm font-black text-charcoal">{testimonial.name} <span className="font-medium text-charcoal/48">/ {testimonial.area}</span></figcaption>
                </figure>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white" id="quote">
        <div className="container grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <MotionReveal>
            <p className="eyebrow">Request a Quote</p>
            <h2 className="mt-4 display-lg">Tell us what you want to build.</h2>
            <p className="mt-6 body-lg">Averon Build serves Toronto, Markham, Richmond Hill, Aurora, Vaughan, North York, Scarborough, Mississauga, Oakville, and surrounding Southern Ontario communities.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href={company.phoneHref} className="btn-dark">{company.phone}</a>
              <a href={company.emailHref} className="btn-primary">{company.email}</a>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <ContactForm />
          </MotionReveal>
        </div>
      </section>
    </>
  );
}
