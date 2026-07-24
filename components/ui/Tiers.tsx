import { Check, ArrowRight, ShieldCheck, HardHat, FileCheck } from "lucide-react";
import clsx from "clsx";
import { SectionHeading } from "./SectionHeading";
import { BookCTA } from "./BookCTA";
import { TIERS, SAFETY_POINTS } from "@/lib/constants";

const SAFETY_ICONS = { ShieldCheck, HardHat, FileCheck } as const;

/**
 * Three-tier offer (Curbside / Full-Service / Premium). Quote-based —
 * no prices until the pricing model exists. Every CTA opens the booking modal.
 */
export function Tiers() {
  return (
    <section
      id="tiers"
      className="scroll-mt-24 wash-cream py-16 sm:py-24 px-4 sm:px-6"
    >
      <SectionHeading
        eyebrow="Choose Your Level"
        title="Three ways to get it gone."
        centered
      />
      <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
        From a quick curbside grab to white-glove care for high-value spaces,
        pick the level of service that fits the job. Every tier is licensed,
        insured, and quoted free.
      </p>

      <div className="mt-12 sm:mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        {TIERS.map((tier) => (
          <article
            key={tier.name}
            className={clsx(
              "reveal relative flex flex-col rounded-[1.5rem] p-7 sm:p-8",
              tier.featured
                ? "order-first md:order-none wash-dark border border-jd-gold/60 md:-translate-y-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_56px_-20px_rgba(196,154,53,0.45)]"
                : "bg-white border border-jd-line/70 card-shadow lift hover:border-jd-gold/40"
            )}
          >
            <span
              className={clsx(
                "self-start text-xs font-display font-semibold tracking-[0.08em] uppercase px-3 py-1.5 rounded-full",
                tier.featured
                  ? "bg-jd-gold text-jd-forest-deep"
                  : "bg-jd-gold-wash text-jd-gold-ink"
              )}
            >
              {tier.badge}
            </span>

            <h3
              className={clsx(
                "mt-5 font-display font-semibold text-2xl sm:text-[1.75rem] tracking-tight leading-tight",
                tier.featured ? "text-white" : "text-jd-forest"
              )}
            >
              {tier.name}
            </h3>
            <p
              className={clsx(
                "mt-2 font-medium text-sm sm:text-base",
                tier.featured ? "text-jd-gold-light" : "text-jd-gold-ink"
              )}
            >
              {tier.tagline}
            </p>
            <p
              className={clsx(
                "mt-3 text-sm leading-relaxed",
                tier.featured ? "text-white/70" : "text-jd-slate"
              )}
            >
              {tier.desc}
            </p>

            <ul className="mt-6 space-y-3 flex-1">
              {tier.features.map((f) => (
                <li
                  key={f}
                  className={clsx(
                    "flex items-start gap-2.5 text-sm",
                    tier.featured ? "text-white/85" : "text-jd-ink/85"
                  )}
                >
                  <span
                    className={clsx(
                      "mt-0.5 shrink-0 inline-flex items-center justify-center w-5 h-5 rounded-full",
                      tier.featured ? "bg-white/12 border border-jd-gold-light/40" : "bg-jd-gold-wash"
                    )}
                  >
                    <Check
                      size={13}
                      className={tier.featured ? "text-jd-gold-light" : "text-jd-gold-ink"}
                      strokeWidth={3}
                    />
                  </span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <BookCTA
              variant={tier.featured ? "primary" : "outline-dark"}
              className="mt-8 w-full min-h-[50px] text-sm"
            >
              {tier.cta} <ArrowRight size={16} />
            </BookCTA>
          </article>
        ))}
      </div>

      <p className="mt-8 text-center text-jd-steel text-sm">
        Every job is quoted individually, with no obligation. The final price is
        confirmed on-site before any work begins.
      </p>

      {/* Safety backbone — applies to every tier. */}
      <div className="gold-rule mt-14 sm:mt-16 max-w-6xl mx-auto" aria-hidden />
      <div className="mt-0 max-w-6xl mx-auto pt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {SAFETY_POINTS.map((point) => {
          const Icon = SAFETY_ICONS[point.icon as keyof typeof SAFETY_ICONS];
          return (
            <div key={point.title} className="flex items-start gap-4">
              <span className="medallion shrink-0 w-12 h-12">
                <Icon
                  size={22}
                  className="text-jd-gold-ink"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
              <div>
                <h3 className="font-display font-semibold text-jd-forest text-base leading-snug">
                  {point.title}
                </h3>
                <p className="mt-1.5 text-jd-slate text-sm leading-relaxed">
                  {point.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
