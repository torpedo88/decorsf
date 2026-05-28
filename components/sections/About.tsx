"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { stats } from "@/lib/data";

export function About() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-6 py-28 sm:py-36">
      <div className="grid items-center gap-14 lg:grid-cols-2">
        {/* framed brand mark */}
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-3 rounded-[2rem] border border-[var(--color-line)]" />
            <div className="overflow-hidden rounded-[1.6rem] border border-[var(--color-line)] shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
              <Image
                src="/logo.jpg"
                alt="Decor SF — gold crest with crown and DSF monogram"
                width={900}
                height={600}
                className="h-auto w-full"
                priority={false}
              />
            </div>
          </div>
        </Reveal>

        <div>
          <SectionHeading
            eyebrow="Our Story"
            title="Crafted with"
            accent="intention"
            blurb="Decor SF began with a simple belief — that a room can hold a feeling. For over a decade we've designed celebrations where every detail, from the first candle to the final petal, carries meaning."
          />

          <Reveal delay={0.1}>
            <p className="mt-6 font-body text-base leading-relaxed text-sand">
              Our in-house team of designers, florists and lighting artists works
              hand-in-hand with you, transforming venues into immersive worlds
              your guests will never forget.
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div>
                  <div className="font-display text-3xl font-semibold text-gold-grad sm:text-4xl">
                    {s.value}
                  </div>
                  <div className="mt-1 font-body text-[0.72rem] uppercase tracking-[0.18em] text-muted">
                    {s.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
