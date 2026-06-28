"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";
import { company, navItems } from "@/lib/site";
import { Logo } from "@/components/Logo";

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div className="container glass flex h-[4.5rem] items-center justify-between rounded-sm px-4 sm:px-5 lg:px-6">
        <Logo />
        <nav className="hidden items-center gap-6 xl:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-black uppercase transition hover:text-forest ${active ? "text-forest" : "text-charcoal/68"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-3">
          <a href={company.phoneHref} className="hidden items-center gap-2 rounded-sm bg-charcoal px-4 py-3 text-sm font-black text-white transition hover:bg-forest md:inline-flex">
            <Phone className="h-4 w-4" aria-hidden="true" />
            {company.phone}
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-sm border border-charcoal/15 text-charcoal transition hover:border-forest hover:text-forest xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            <span className="sr-only">Toggle navigation</span>
          </button>
        </div>
      </div>
      {open ? (
        <div id="mobile-menu" className="container glass mt-2 grid rounded-sm p-3 xl:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-sm px-3 py-3 text-sm font-black uppercase text-charcoal/75 transition hover:bg-stone hover:text-forest"
            >
              {item.label}
            </Link>
          ))}
          <a href={company.phoneHref} className="btn-dark mt-2 w-full">
            Call {company.phone}
          </a>
        </div>
      ) : null}
    </header>
  );
}
