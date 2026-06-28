import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { company } from "@/lib/site";

export function CTA() {
  return (
    <section className="relative overflow-hidden bg-charcoal px-5 py-20 text-white sm:px-8 lg:px-12">
      <Image src="/images/commercial-hardscape.png" alt="" fill sizes="100vw" className="object-cover opacity-35" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/88 to-charcoal/45" />
      <div className="container relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <MotionReveal>
          <p className="text-xs font-black uppercase text-white/60">Build with confidence</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-black leading-tight sm:text-6xl">Start with a serious quote for a serious exterior project.</h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/72">
            Send the address, project type, and timing. Averon Build will help define the scope, materials, construction sequence, and next steps.
          </p>
        </MotionReveal>
        <MotionReveal delay={0.1}>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <Link href="/contact" className="btn-primary bg-white text-charcoal hover:bg-forest hover:text-white">
              Request a Quote <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
            </Link>
            <a href={company.phoneHref} className="btn-secondary">
              <Phone className="mr-2 h-4 w-4" aria-hidden="true" /> {company.phone}
            </a>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
