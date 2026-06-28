import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { services } from "@/lib/site";

export function ServiceGrid({ compact = false }: { compact?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {services.map((service, index) => (
        <MotionReveal key={service.slug} delay={index * 0.04}>
          <Link href={`/services#${service.slug}`} className="group block h-full overflow-hidden rounded-sm border border-charcoal/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-forest/40 hover:shadow-premium">
            <div className="flex items-start justify-between gap-4">
              <service.icon className="h-9 w-9 text-forest" aria-hidden="true" />
              <ArrowUpRight className="h-5 w-5 text-charcoal/30 transition group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-forest" aria-hidden="true" />
            </div>
            <p className="mt-8 text-xs font-black uppercase text-charcoal/38">{service.category}</p>
            <h3 className="mt-3 text-2xl font-black leading-tight text-charcoal">{service.title}</h3>
            <p className="mt-4 text-sm leading-7 text-charcoal/65">{compact ? service.outcome : service.description}</p>
          </Link>
        </MotionReveal>
      ))}
    </div>
  );
}
