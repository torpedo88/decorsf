"use client";

import {
  Heart,
  Building2,
  PartyPopper,
  Sparkles,
  Flower2,
  Lightbulb,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

const icons = [Heart, Building2, PartyPopper, Sparkles, Flower2, Lightbulb];

export function Services() {
  return (
    <section id="services" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <SectionHeading
        eyebrow="What We Create"
        title="Curated"
        accent="experiences"
        blurb="Every celebration is designed from a blank canvas — no two Decor SF events are ever the same."
      />

      <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={s.title} delay={i * 0.06}>
              <article className="group glass h-full rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-gold)]">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-line)] bg-[rgba(217,180,74,0.06)] text-gold transition-colors duration-300 group-hover:text-gold-bright">
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-medium text-ivory">
                  {s.title}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-sand">
                  {s.blurb}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[var(--color-line)] px-3 py-1 font-body text-[0.7rem] tracking-wide text-muted"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
