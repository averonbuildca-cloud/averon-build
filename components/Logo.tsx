import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="group inline-flex items-center gap-3" aria-label="Averon Build home">
      <span className="flex h-11 w-11 items-center justify-center rounded-sm bg-forest text-lg font-black text-white transition group-hover:bg-charcoal">
        AB
      </span>
      <span className="leading-none">
        <span className="block text-lg font-black uppercase text-charcoal">Averon</span>
        <span className="block text-xs font-bold uppercase text-forest">Build</span>
      </span>
    </Link>
  );
}
