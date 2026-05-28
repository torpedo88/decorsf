"use client";

import { useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Crest } from "@/components/Crest";
import { nav } from "@/lib/data";

export function Nav() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  });

  return (
    <>
      {/* scroll progress hairline */}
      <motion.div
        className="fixed left-0 top-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: progress,
          width: "100%",
          background:
            "linear-gradient(90deg,#b88a2c,#f3d77c,#d9b44a)",
        }}
      />

      <header className="fixed inset-x-0 top-0 z-40">
        <nav className="glass mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-5 py-2.5 sm:px-7">
          <a
            href="#home"
            className="flex items-center gap-2.5"
            aria-label="Decor SF home"
          >
            <Crest className="h-9 w-9" />
            <span className="font-brand text-sm tracking-[0.28em] text-ivory">
              DECOR&nbsp;SF
            </span>
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-[0.82rem] tracking-wide text-sand transition-colors duration-200 hover:text-gold-bright"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="hidden rounded-full border border-[var(--color-gold)] px-5 py-2 font-body text-[0.78rem] tracking-wide text-gold-bright transition-all duration-200 hover:bg-[var(--color-gold)] hover:text-ink md:inline-block"
          >
            Plan an Event
          </a>

          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-gold md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* mobile sheet */}
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass mx-3 mt-2 rounded-3xl p-5 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-3 font-body text-sm text-sand transition-colors hover:bg-[rgba(217,180,74,0.08)] hover:text-gold-bright"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-2 block rounded-full bg-[var(--color-gold)] px-3 py-3 text-center font-body text-sm text-ink"
                >
                  Plan an Event
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </header>
    </>
  );
}
