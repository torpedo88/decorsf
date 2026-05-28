import { Camera, Share2, Mail } from "lucide-react";
import { Crest } from "@/components/Crest";
import { nav } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative border-t border-[var(--color-line)] px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <div className="flex items-center gap-3">
              <Crest className="h-10 w-10" />
              <span className="font-brand text-base tracking-[0.28em] text-ivory">
                DECOR SF
              </span>
            </div>
            <p className="font-brand text-[0.62rem] tracking-[0.4em] text-muted">
              EVENT PLANNER
            </p>
          </div>

          <ul className="flex flex-wrap justify-center gap-x-7 gap-y-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="font-body text-[0.82rem] text-sand transition-colors hover:text-gold-bright"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex gap-3">
            {[
              { Icon: Camera, label: "Instagram" },
              { Icon: Share2, label: "Facebook" },
              { Icon: Mail, label: "Email" },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-line)] text-gold transition-colors hover:border-[var(--color-gold)] hover:text-gold-bright"
              >
                <Icon size={17} strokeWidth={1.5} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="rule-gold my-10" />

        <p className="text-center font-body text-[0.74rem] text-muted">
          © {new Date().getFullYear()} Decor SF · Event Planner. Crafted for
          unforgettable moments.
        </p>
      </div>
    </footer>
  );
}
