"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/data";

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-1" aria-label={`${n} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={16}
          aria-hidden="true"
          className={i < n ? "text-gold-bright" : "text-muted"}
          fill={i < n ? "currentColor" : "none"}
        />
      ))}
    </div>
  );
}

export function Reviews() {
  const [i, setI] = useState(0);
  const go = (d: number) => setI((p) => (p + d + reviews.length) % reviews.length);
  const r = reviews[i];

  return (
    <section id="reviews" className="relative mx-auto max-w-5xl px-6 py-28 sm:py-36">
      <SectionHeading
        center
        eyebrow="Kind Words"
        title="Loved by our"
        accent="clients"
      />

      <div className="relative mt-14">
        <Quote
          size={56}
          aria-hidden="true"
          className="mx-auto mb-6 text-gold opacity-40"
        />

        <div className="min-h-[220px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <p className="mx-auto max-w-2xl font-display text-xl font-medium italic leading-relaxed text-ivory sm:text-2xl">
                “{r.quote}”
              </p>
              <div className="mt-8 flex flex-col items-center gap-3">
                <Stars n={r.rating} />
                <div>
                  <div className="font-body text-sm font-medium text-gold-bright">
                    {r.name}
                  </div>
                  <div className="font-body text-[0.78rem] tracking-wide text-muted">
                    {r.event}
                  </div>
                </div>
              </div>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-gold transition-colors hover:border-[var(--color-gold)] hover:text-gold-bright"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="flex gap-2">
            {reviews.map((_, d) => (
              <button
                key={d}
                onClick={() => setI(d)}
                aria-label={`Go to review ${d + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  d === i ? "w-7 bg-[var(--color-gold)]" : "w-1.5 bg-[var(--color-muted)]"
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => go(1)}
            aria-label="Next review"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-line)] text-gold transition-colors hover:border-[var(--color-gold)] hover:text-gold-bright"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
