import { XCircle, CreditCard } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { CANNOT_TAKE, PAYMENT_TERMS, SITE } from "@/lib/constants";

/**
 * Expectation-setting section: what we can't haul + how payment works.
 * Placed before the booking form on purpose — it filters out the jobs we
 * can't do and the surprises that kill a close in the driveway.
 */
export function GoodToKnow() {
  return (
    <section className="bg-jd-cream py-16 sm:py-24 px-4 sm:px-6">
      <SectionHeading
        eyebrow="Good to Know"
        title="The fine print, up front."
        centered
      />
      <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
        We&apos;d rather tell you now than surprise you in the driveway.
      </p>

      <div className="mt-12 sm:mt-16 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* What we can't take */}
        <div className="card-radius card-shadow bg-white border border-jd-line/60 p-7 sm:p-9 h-full">
          <div className="flex items-center gap-3.5">
            <span className="shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-full bg-jd-gold-wash">
              <XCircle size={24} className="text-jd-gold-ink" strokeWidth={2} aria-hidden />
            </span>
            <h3 className="font-display font-semibold text-jd-forest text-xl sm:text-2xl tracking-tight">
              What we can&apos;t take
            </h3>
          </div>
          <ul className="mt-6 space-y-5">
            {CANNOT_TAKE.map((item) => (
              <li key={item.label}>
                <p className="text-jd-forest font-semibold text-sm sm:text-base">
                  {item.label}
                </p>
                <p className="mt-1 text-jd-slate text-sm leading-relaxed">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-7 pt-5 border-t border-jd-line/70 text-jd-steel text-sm leading-relaxed">
            Not sure about something? Text a photo to {SITE.phone} and
            we&apos;ll tell you straight.
          </p>
        </div>

        {/* How payment works */}
        <div className="card-radius card-shadow bg-white border border-jd-line/60 p-7 sm:p-9 h-full">
          <div className="flex items-center gap-3.5">
            <span className="shrink-0 inline-flex items-center justify-center w-12 h-12 rounded-full bg-jd-gold-wash">
              <CreditCard size={24} className="text-jd-gold-ink" strokeWidth={2} aria-hidden />
            </span>
            <h3 className="font-display font-semibold text-jd-forest text-xl sm:text-2xl tracking-tight">
              How payment works
            </h3>
          </div>
          <ul className="mt-6 space-y-4">
            {PAYMENT_TERMS.map((term) => (
              <li
                key={term}
                className="flex items-start gap-3 text-jd-ink/85 text-sm sm:text-base leading-relaxed"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-jd-gold"
                />
                <span>{term}</span>
              </li>
            ))}
          </ul>
          <p className="mt-7 pt-5 border-t border-jd-line/70 text-jd-steel text-sm leading-relaxed">
            No hidden fees, no hourly meter running while we work.
          </p>
        </div>
      </div>
    </section>
  );
}
