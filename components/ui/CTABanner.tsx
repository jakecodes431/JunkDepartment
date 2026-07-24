import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { BookCTA } from "./BookCTA";
import { SITE } from "@/lib/constants";

export function CTABanner() {
  return (
    <section className="relative wash-dark py-16 sm:py-24 px-4 sm:px-6 text-center overflow-hidden">
      {/* Soft gold glow, echoing the accent without competing with the copy */}
      <div
        aria-hidden
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[46rem] h-[46rem] max-w-[140vw] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(196,154,53,0.18) 0%, rgba(196,154,53,0) 62%)",
        }}
      />
      <div className="max-w-3xl mx-auto relative z-10">
        <p className="eyebrow-rule is-centered font-display font-semibold uppercase tracking-[0.18em] text-jd-gold-light text-xs sm:text-sm">
          Ready When You Are
        </p>
        <h2 className="mt-4 font-display font-semibold text-white text-[clamp(1.85rem,1.1rem+3.6vw,3rem)] leading-[1.12] tracking-tight">
          Let&apos;s get that pile out of your way.
        </h2>
        <p className="mt-4 text-white/75 text-base sm:text-lg leading-relaxed">
          Send a few photos and we&apos;ll come back with an estimate. No
          obligation, no pressure.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
          <BookCTA className="w-full sm:w-auto min-h-[52px]">
            Get a Free Quote <ArrowRight size={18} />
          </BookCTA>
          <Link
            href={`tel:${SITE.phone.replace(/[^0-9+]/g, "")}`}
            className="btn-outline w-full sm:w-auto min-h-[52px]"
          >
            <Phone size={16} /> {SITE.phone}
          </Link>
        </div>
      </div>
    </section>
  );
}
