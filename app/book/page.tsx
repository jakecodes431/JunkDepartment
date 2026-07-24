import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { TrustBar } from "@/components/ui/TrustBar";
import { BookPageLauncher } from "@/components/ui/BookPageLauncher";
import { PROCESS_STEPS, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book a Pickup",
  description: `Book your junk removal in ${SITE.city}. Request a job online — no payment required. We confirm the price on-site before we start.`,
};

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book Online"
        title="Pick a Time. We Haul It."
        subtext="Choose a date and arrival window that works for you. No payment required to book."
        breadcrumbs={[{ label: "Home", href: "/#top" }, { label: "Book" }]}
      />

      <TrustBar />

      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Booking form */}
          <div className="lg:col-span-3 card-radius card-shadow bg-white border border-jd-line/60 p-5 sm:p-8 lg:p-10 card-radius">
            <h2 className="font-display font-semibold text-jd-forest text-2xl sm:text-3xl tracking-tight leading-none">
              Book Your Pickup
            </h2>
            <p className="mt-2 text-jd-slate text-sm">
              Fill this out and pick your window — it takes about a minute.
            </p>
            <div className="mt-6 sm:mt-8">
              <BookPageLauncher />
            </div>
          </div>

          {/* What happens next */}
          <aside className="lg:col-span-2">
            <h3 className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] text-xs mb-5">
              What Happens Next
            </h3>
            <ol className="space-y-5">
              {PROCESS_STEPS.map((step) => (
                <li key={step.n} className="flex gap-4">
                  <span
                    aria-hidden
                    className="font-display font-semibold text-2xl text-jd-line leading-none shrink-0 w-8"
                  >
                    {step.n}
                  </span>
                  <div>
                    <p className="font-display font-semibold text-jd-forest text-sm tracking-wide">
                      {step.title}
                    </p>
                    <p className="mt-1 text-jd-steel text-sm leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
