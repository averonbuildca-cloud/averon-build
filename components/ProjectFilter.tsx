"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/lib/site";

const filters = ["All", "Residential", "Commercial"];

export function ProjectFilter() {
  const [active, setActive] = useState("All");
  const visibleProjects = useMemo(() => (active === "All" ? projects : projects.filter((project) => project.category === active)), [active]);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`rounded-sm border px-4 py-2 text-xs font-black uppercase transition ${active === filter ? "border-forest bg-forest text-white" : "border-charcoal/15 bg-white text-charcoal/65 hover:border-forest hover:text-forest"}`}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {visibleProjects.map((project) => (
          <motion.article
            key={project.title}
            layout
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="group overflow-hidden rounded-sm border border-charcoal/10 bg-white"
          >
            <div className="relative h-80 overflow-hidden">
              <Image src={project.image} alt={project.title} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-black uppercase text-forest">{project.category} / {project.location}</p>
              <h2 className="mt-4 text-3xl font-black text-charcoal">{project.title}</h2>
              <p className="mt-4 text-sm leading-7 text-charcoal/66">{project.detail}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="rounded-sm bg-stone px-3 py-2 text-xs font-black uppercase text-charcoal/58">{tag}</span>
                ))}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
