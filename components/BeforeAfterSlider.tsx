"use client";

import Image from "next/image";
import { useState } from "react";

export function BeforeAfterSlider() {
  const [position, setPosition] = useState(55);

  return (
    <div className="overflow-hidden rounded-sm border border-white/10 bg-charcoal shadow-premium">
      <div className="relative aspect-[4/3] sm:aspect-[16/9]">
        <Image src="/images/backyard-after.png" alt="After premium Averon Build backyard renovation" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image src="/images/backyard-before.png" alt="Before backyard renovation" fill sizes="(min-width: 1024px) 900px, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_30px_rgba(0,0,0,0.5)]" style={{ left: `${position}%` }} />
        <div className="absolute left-4 top-4 rounded-sm bg-black/70 px-3 py-2 text-xs font-black uppercase text-white">Before</div>
        <div className="absolute right-4 top-4 rounded-sm bg-forest/90 px-3 py-2 text-xs font-black uppercase text-white">After</div>
        <input
          aria-label="Compare before and after project images"
          className="absolute inset-x-6 bottom-6 h-2 cursor-ew-resize accent-white"
          type="range"
          min="8"
          max="92"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
    </div>
  );
}
