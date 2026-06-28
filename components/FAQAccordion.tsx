"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { faqItems } from "@/lib/site";

export function FAQAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="grid gap-3">
      {faqItems.map((item, index) => {
        const active = open === index;
        return (
          <div key={item.question} className="rounded-sm border border-charcoal/10 bg-white">
            <button
              type="button"
              onClick={() => setOpen(active ? -1 : index)}
              className="flex w-full items-center justify-between gap-4 p-5 text-left text-lg font-black text-charcoal sm:p-6"
              aria-expanded={active}
            >
              {item.question}
              <Plus className={`h-5 w-5 shrink-0 text-forest transition ${active ? "rotate-45" : ""}`} aria-hidden="true" />
            </button>
            {active ? <p className="px-5 pb-5 text-base leading-8 text-charcoal/66 sm:px-6 sm:pb-6">{item.answer}</p> : null}
          </div>
        );
      })}
    </div>
  );
}
