import Link from "next/link";
import { company, navItems, quickContact, services } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="container grid gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_0.8fr_1fr] lg:px-12">
        <div>
          <div className="inline-block bg-white p-3">
            <Logo />
          </div>
          <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
            Premium outdoor construction, hardscape installation, paving, concrete, and winter property support across the Greater Toronto Area.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase">Explore</h2>
          <div className="mt-5 grid gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/70 transition hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-black uppercase">Contact</h2>
          <div className="mt-5 grid gap-3">
            {quickContact.slice(0, 4).map((item) => (
              <a key={item.label} href={item.href} className="flex items-center gap-3 text-sm text-white/70 transition hover:text-white">
                <item.icon className="h-4 w-4 text-moss" aria-hidden="true" />
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-white/45 sm:px-8">
        <p>{new Date().getFullYear()} {company.name}. Serving {company.location}. Services include {services.slice(0, 4).map((service) => service.title).join(", ")}, and more.</p>
      </div>
    </footer>
  );
}
