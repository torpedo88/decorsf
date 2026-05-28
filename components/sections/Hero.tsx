"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Floating, {
  FloatingElement,
} from "@/components/ui/parallax-floating";

// Verified-existing Unsplash photos (elegant / event / floral). Swap with real
// Decor SF portfolio shots later.
const decorImages = [
  {
    url: "https://images.unsplash.com/photo-1689553079282-45df1b35741b?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Bride with a delicate flower crown",
  },
  {
    url: "https://images.unsplash.com/photo-1721968317938-cf8c60fccd1a?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Field of soft white florals",
  },
  {
    url: "https://images.unsplash.com/photo-1677338354108-223e807fb1bd?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Elegant table set with wine glasses and plates",
  },
  {
    url: "https://images.unsplash.com/photo-1562016600-ece13e8ba570?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Rippling crystal blue water detail",
  },
  {
    url: "https://images.unsplash.com/photo-1640680608781-2e4199dd1579?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Neon palm leaf on a vivid backdrop",
  },
  {
    url: "https://images.unsplash.com/photo-1726083085160-feeb4e1e5b00?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Celebration crowd in warm light",
  },
  {
    url: "https://images.unsplash.com/photo-1727341554370-80e0fe9ad082?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Fine monochrome portrait detail",
  },
  {
    url: "https://images.unsplash.com/photo-1624344965199-ed40391d20f2?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.0.3",
    alt: "Figure beneath an open blue sky",
  },
];

export function Hero() {
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate();

  useEffect(() => {
    if (reduce) return;
    animate("img", { opacity: [0, 1] }, { duration: 0.6, delay: stagger(0.12) });
  }, [animate, reduce]);

  return (
    <section
      id="home"
      ref={scope}
      className="relative flex min-h-dvh items-center justify-center overflow-hidden px-6"
    >
      {/* parallax floating gallery — drifts away from the cursor (sensitivity -1) */}
      <Floating sensitivity={reduce ? 0 : -1} className="z-10">
        <FloatingElement depth={0.5} className="top-[10%] left-[6%]">
          <img
            src={decorImages[0].url}
            alt={decorImages[0].alt}
            loading="eager"
            className="h-16 w-16 rounded-xl object-cover opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-24 md:w-24"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[12%] left-[28%]">
          <img
            src={decorImages[1].url}
            alt={decorImages[1].alt}
            className="h-20 w-20 rounded-xl object-cover opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-28 md:w-28"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[4%] left-[54%]">
          <img
            src={decorImages[2].url}
            alt={decorImages[2].alt}
            className="h-28 w-24 rounded-xl object-cover opacity-0 shadow-[0_14px_50px_rgba(0,0,0,0.6)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-52 md:w-40"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[2%] left-[83%]">
          <img
            src={decorImages[3].url}
            alt={decorImages[3].alt}
            className="h-24 w-24 rounded-xl object-cover opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-32 md:w-32"
          />
        </FloatingElement>

        <FloatingElement depth={1} className="top-[42%] left-[2%]">
          <img
            src={decorImages[4].url}
            alt={decorImages[4].alt}
            className="h-28 w-28 rounded-xl object-cover opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-36 md:w-36"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="top-[68%] left-[80%]">
          <img
            src={decorImages[5].url}
            alt={decorImages[5].alt}
            className="h-28 w-28 rounded-xl object-cover opacity-0 shadow-[0_14px_50px_rgba(0,0,0,0.6)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-48 md:w-36"
          />
        </FloatingElement>

        <FloatingElement depth={4} className="top-[72%] left-[14%]">
          <img
            src={decorImages[6].url}
            alt={decorImages[6].alt}
            className="h-36 w-36 rounded-xl object-cover opacity-0 shadow-[0_18px_60px_rgba(0,0,0,0.65)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-52 md:w-52"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="top-[80%] left-[50%]">
          <img
            src={decorImages[7].url}
            alt={decorImages[7].alt}
            className="h-24 w-24 rounded-xl object-cover opacity-0 shadow-[0_10px_40px_rgba(0,0,0,0.55)] ring-1 ring-[var(--color-line)] transition-transform duration-200 hover:scale-105 md:h-32 md:w-32"
          />
        </FloatingElement>
      </Floating>

      {/* center text — sits above the gallery with a soft radial scrim for legibility */}
      <div className="relative z-30 flex flex-col items-center text-center">
        <div
          className="pointer-events-none absolute -inset-x-32 -inset-y-24 -z-10"
          style={{
            background:
              "radial-gradient(60% 60% at 50% 50%, rgba(10,8,6,0.82) 0%, rgba(10,8,6,0.45) 55%, transparent 100%)",
          }}
        />

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="eyebrow mb-6"
        >
          Decor SF · Event Planner
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[2.7rem] font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-[5rem]"
        >
          We turn moments
          <br />
          into <span className="text-gold-grad italic">masterpieces</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-7 max-w-xl font-body text-base leading-relaxed text-sand sm:text-lg"
        >
          Bespoke decoration, lighting and floral artistry for weddings, galas and
          celebrations. Move your cursor — explore our world.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <a
            href="#contact"
            className="rounded-full bg-gradient-to-br from-[#f3d77c] via-[#d9b44a] to-[#b88a2c] px-8 py-3.5 font-body text-sm font-medium tracking-wide text-ink shadow-[0_8px_30px_rgba(217,180,74,0.25)] transition-transform duration-200 hover:scale-[1.03]"
          >
            Plan Your Event
          </a>
          <a
            href="#portfolio"
            className="rounded-full border border-[var(--color-line)] bg-[rgba(10,8,6,0.4)] px-8 py-3.5 font-body text-sm tracking-wide text-ivory backdrop-blur transition-colors duration-200 hover:border-[var(--color-gold)] hover:text-gold-bright"
          >
            View Portfolio
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-2 text-muted"
      >
        <span className="font-brand text-[0.62rem] tracking-[0.4em]">SCROLL</span>
        <motion.div
          animate={reduce ? {} : { y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gold" />
        </motion.div>
      </motion.div>
    </section>
  );
}
