"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Mail, Phone, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Errors = Partial<Record<"name" | "email", string>>;

const eventTypes = [
  "Wedding",
  "Corporate / Gala",
  "Private Celebration",
  "Cultural / Festive",
  "Other",
];

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const validate = (): Errors => {
    const e: Errors = {};
    const name = nameRef.current?.value.trim();
    const email = emailRef.current?.value.trim();
    if (!name) e.name = "Please tell us your name.";
    if (!email) e.email = "An email lets us reply to you.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "That email doesn't look right.";
    return e;
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      if (e.name) nameRef.current?.focus();
      else if (e.email) emailRef.current?.focus();
      return;
    }
    // POC: no backend yet — simulate success.
    setSent(true);
  };

  const field =
    "w-full rounded-2xl border bg-[rgba(10,8,6,0.4)] px-4 py-3 font-body text-sm text-ivory placeholder:text-muted transition-colors focus:border-[var(--color-gold)] focus:outline-none";

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-6 py-28 sm:py-36">
      <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeading
            eyebrow="Let's Talk"
            title="Begin your"
            accent="celebration"
            blurb="Share a few details and our team will reach out within 24 hours to start designing your event."
          />

          <Reveal delay={0.1}>
            <ul className="mt-10 space-y-5">
              {[
                { Icon: Mail, label: "hello@decorsf.com" },
                { Icon: Phone, label: "+1 (415) 555-0142" },
                { Icon: MapPin, label: "San Francisco Bay Area" },
              ].map(({ Icon, label }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--color-line)] text-gold">
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="font-body text-sm text-sand">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="glass rounded-3xl p-7 sm:p-9">
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[420px] flex-col items-center justify-center text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#f3d77c] to-[#b88a2c] text-ink">
                    <Check size={30} strokeWidth={2.5} />
                  </span>
                  <h3 className="font-display text-2xl font-medium text-ivory">
                    Thank you
                  </h3>
                  <p className="mt-3 max-w-sm font-body text-sm text-sand">
                    Your inquiry is on its way. We'll be in touch within 24 hours
                    to start crafting something unforgettable.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="name" className="mb-2 block font-body text-[0.78rem] tracking-wide text-sand">
                        Full name <span className="text-gold">*</span>
                      </label>
                      <input
                        id="name"
                        ref={nameRef}
                        type="text"
                        autoComplete="name"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? "name-err" : undefined}
                        onBlur={() => setErrors(validate())}
                        className={`${field} ${errors.name ? "border-[#e0716b]" : "border-[var(--color-line)]"}`}
                        placeholder="Jane Doe"
                      />
                      {errors.name && (
                        <p id="name-err" role="alert" className="mt-1.5 font-body text-[0.74rem] text-[#e0716b]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="mb-2 block font-body text-[0.78rem] tracking-wide text-sand">
                        Email <span className="text-gold">*</span>
                      </label>
                      <input
                        id="email"
                        ref={emailRef}
                        type="email"
                        autoComplete="email"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? "email-err" : undefined}
                        onBlur={() => setErrors(validate())}
                        className={`${field} ${errors.email ? "border-[#e0716b]" : "border-[var(--color-line)]"}`}
                        placeholder="jane@email.com"
                      />
                      {errors.email && (
                        <p id="email-err" role="alert" className="mt-1.5 font-body text-[0.74rem] text-[#e0716b]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="etype" className="mb-2 block font-body text-[0.78rem] tracking-wide text-sand">
                        Event type
                      </label>
                      <select id="etype" defaultValue="" className={`${field} border-[var(--color-line)]`}>
                        <option value="" disabled>
                          Select…
                        </option>
                        {eventTypes.map((t) => (
                          <option key={t} value={t} className="bg-[var(--color-ink-2)]">
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="date" className="mb-2 block font-body text-[0.78rem] tracking-wide text-sand">
                        Event date
                      </label>
                      <input
                        id="date"
                        type="date"
                        className={`${field} border-[var(--color-line)] [color-scheme:dark]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="msg" className="mb-2 block font-body text-[0.78rem] tracking-wide text-sand">
                      Tell us about your vision
                    </label>
                    <textarea
                      id="msg"
                      rows={4}
                      className={`${field} resize-none border-[var(--color-line)]`}
                      placeholder="Guest count, venue, style, dreams…"
                    />
                    <p className="mt-1.5 font-body text-[0.72rem] text-muted">
                      The more you share, the better we can tailor our first ideas.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-gradient-to-br from-[#f3d77c] via-[#d9b44a] to-[#b88a2c] py-3.5 font-body text-sm font-medium tracking-wide text-ink transition-transform duration-200 hover:scale-[1.01]"
                  >
                    Send Inquiry
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
