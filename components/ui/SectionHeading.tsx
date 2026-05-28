import { Reveal } from "@/components/ui/Reveal";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  blurb,
  center = false,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  blurb?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl lg:text-5xl">
        {title} {accent && <span className="text-gold-grad italic">{accent}</span>}
      </h2>
      {blurb && (
        <p className="mt-5 font-body text-base leading-relaxed text-sand">
          {blurb}
        </p>
      )}
      <div className={`rule-gold mt-7 ${center ? "mx-auto w-28" : "w-28"}`} />
    </Reveal>
  );
}
