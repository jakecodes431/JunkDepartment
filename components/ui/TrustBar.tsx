import Link from "next/link";
import { Star, ShieldCheck, Sparkles, MapPin, ArrowRight } from "lucide-react";
import { TRUST_BADGES } from "@/lib/constants";

const BADGE_ICONS = { Star, ShieldCheck, Sparkles, MapPin } as const;

/**
 * Four-up value strip under the hero: icon, claim, one-line proof, and a link
 * to where that claim is backed up.
 */
export function TrustBar() {
  return (
    <section className="wash-light px-4 sm:px-6 py-12 sm:py-16">
      <ul className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
        {TRUST_BADGES.map((badge) => {
          const Icon = BADGE_ICONS[badge.icon as keyof typeof BADGE_ICONS];
          const linkClass =
            "mt-4 min-h-[44px] inline-flex items-center gap-1.5 text-jd-gold-ink text-sm font-semibold hover:gap-2.5 transition-all";
          return (
            <li
              key={badge.title}
              className="reveal card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 p-6 sm:p-7 text-center flex flex-col items-center"
            >
              <span className="medallion w-14 h-14">
                <Icon
                  size={26}
                  className="text-jd-gold-ink"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
              <h3 className="mt-4 font-display font-semibold text-jd-forest text-lg leading-snug">
                {badge.title}
              </h3>
              <p className="mt-2 text-jd-slate text-sm leading-relaxed flex-1">
                {badge.sub}
              </p>
              {badge.external ? (
                <a
                  href={badge.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {badge.cta} <ArrowRight size={15} />
                </a>
              ) : (
                <Link href={badge.href} className={linkClass}>
                  {badge.cta} <ArrowRight size={15} />
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
