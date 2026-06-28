import Image from "next/image";
import { MotionReveal } from "@/components/MotionReveal";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
};

export function PageHero({ eyebrow, title, description, image = "/images/averon-hardscape-hero.png" }: PageHeroProps) {
  return (
    <section className="relative min-h-[76vh] overflow-hidden bg-charcoal px-5 pb-20 pt-32 text-white sm:px-8 lg:px-12">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 image-shade" />
      <div className="container relative flex min-h-[calc(76vh-8rem)] items-end">
        <MotionReveal>
          <div className="max-w-5xl">
            <p className="text-xs font-black uppercase text-white/68">{eyebrow}</p>
            <h1 className="mt-5 display-lg">{title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/76">{description}</p>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
