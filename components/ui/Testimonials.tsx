import { Star, Quote, ArrowRight } from "lucide-react";
import { TESTIMONIALS, STATS, SITE } from "@/lib/constants";

/**
 * Social proof band: headline stats plus customer reviews.
 *
 * `TESTIMONIALS` ships empty on purpose — the cards below are labelled
 * placeholders until Patrick's real Google reviews are pasted into
 * lib/constants.ts. Do not seed this with invented quotes.
 */
export function Testimonials() {
  const hasReviews = TESTIMONIALS.length > 0;

  return (
    <section className="relative bg-jd-forest py-16 sm:py-24 px-4 sm:px-6 overflow-hidden">
      <div
        aria-hidden
        className="absolute -bottom-40 -right-24 w-[38rem] h-[38rem] max-w-[130vw] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,154,53,0.14) 0%, rgba(196,154,53,0) 65%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto">
        <div className="text-center max-w-3xl mx-auto">
          <p className="eyebrow-rule is-centered font-display font-semibold uppercase tracking-[0.18em] text-jd-gold-light text-xs sm:text-sm">
            What People Say
          </p>
          <h2 className="mt-4 font-display font-semibold text-white text-[1.9rem] sm:text-4xl md:text-[2.8rem] leading-[1.12] tracking-tight">
            The best junk removal crew in {SITE.city}.
          </h2>
        </div>

        {/* Headline stats */}
        <dl className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display font-semibold text-jd-gold-light text-3xl sm:text-4xl md:text-5xl leading-none">
                {s.value}
              </dd>
              <p className="mt-2.5 text-white/60 text-xs sm:text-sm">{s.label}</p>
            </div>
          ))}
        </dl>

        {/* Reviews */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {hasReviews
            ? TESTIMONIALS.slice(0, 6).map((t) => (
                <figure
                  key={t.name}
                  className="card-radius bg-white/[0.06] border border-white/10 p-6 sm:p-7 flex flex-col"
                >
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={16}
                        className="text-jd-gold-light fill-jd-gold-light"
                        aria-hidden
                      />
                    ))}
                  </div>
                  <blockquote className="mt-4 text-white/80 text-sm leading-relaxed flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-5 pt-5 border-t border-white/10 flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-jd-gold/20 text-jd-gold-light font-semibold text-sm">
                      {t.initials}
                    </span>
                    <span className="text-white font-medium text-sm">
                      {t.name}
                    </span>
                  </figcaption>
                </figure>
              ))
            : Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  role="img"
                  aria-label="Placeholder: customer review"
                  className="card-radius border-2 border-dashed border-white/20 bg-white/[0.03] p-6 sm:p-7 flex flex-col items-center justify-center text-center min-h-[220px]"
                >
                  <Quote size={30} className="text-white/25" aria-hidden />
                  <p className="mt-3 font-display font-semibold text-white/70 text-sm">
                    Google Review {i + 1}
                  </p>
                  <p className="mt-1.5 text-white/40 text-xs leading-relaxed">
                    Paste a real review into TESTIMONIALS in lib/constants.ts
                  </p>
                </div>
              ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={SITE.social.google}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline min-h-[50px]"
          >
            Read Our Google Reviews <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
