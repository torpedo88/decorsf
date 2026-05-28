"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/lib/data";

export function Portfolio() {
  const reduce = useReducedMotion();
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="portfolio" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="Past Work"
        title="The"
        accent="portfolio"
        blurb="A selection of recent celebrations. Filter by occasion to explore."
      />

      <div
        className="mt-12 flex flex-wrap gap-2"
        role="tablist"
        aria-label="Filter portfolio by category"
      >
        {categories.map((c) => (
          <button
            key={c}
            role="tab"
            aria-selected={filter === c}
            onClick={() => setFilter(c)}
            className={`rounded-full border px-5 py-2 font-body text-[0.8rem] tracking-wide transition-all duration-200 ${
              filter === c
                ? "border-[var(--color-gold)] bg-[rgba(217,180,74,0.12)] text-gold-bright"
                : "border-[var(--color-line)] text-sand hover:text-ivory"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((p, i) => (
            <motion.article
              key={p.title}
              layout
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              transition={{ duration: 0.45, delay: i * 0.04 }}
              className="group relative overflow-hidden rounded-3xl border border-[var(--color-line)]"
            >
              {/* placeholder visual */}
              <div
                className="relative aspect-[4/5] w-full"
                style={{
                  background: `linear-gradient(150deg, ${p.hue[0]}, ${p.hue[1]})`,
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,rgba(0,0,0,0.7),transparent)]" />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[linear-gradient(180deg,transparent,rgba(10,8,6,0.6))]" />

                <div className="absolute left-5 top-5 flex items-center gap-2">
                  <span className="rounded-full bg-[rgba(10,8,6,0.55)] px-3 py-1 font-brand text-[0.62rem] tracking-[0.25em] text-gold-bright backdrop-blur">
                    {p.category.toUpperCase()}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl font-medium text-ivory">
                    {p.title}
                  </h3>
                  <p className="mt-1 font-body text-[0.78rem] tracking-wide text-sand">
                    {p.location} · {p.year}
                  </p>
                  <p className="mt-3 max-h-0 overflow-hidden font-body text-sm text-sand/90 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                    {p.blurb}
                  </p>
                </div>

                <div className="absolute right-5 top-5 flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-[var(--color-line)] bg-[rgba(10,8,6,0.45)] text-gold opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <ArrowUpRight size={16} aria-hidden="true" />
                </div>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
