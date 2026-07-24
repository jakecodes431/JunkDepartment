import type { Metadata } from "next";
import Link from "next/link";
import { Phone, Mail, Clock, MapPin, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { BookCTA } from "@/components/ui/BookCTA";
import { TrustBar } from "@/components/ui/TrustBar";
import { SITE, SERVICE_AREA_CITIES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Get a Free Quote",
  description: `Request a free junk removal quote in ${SITE.city}. We respond within 24 hours. Call, text, or fill out our quick online form.`,
};

export default function ContactPage() {
  const telHref = `tel:${SITE.phone.replace(/[^0-9+]/g, "")}`;
  const mailHref = `mailto:${SITE.email}`;

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Haul It Away."
        subtext="Get a free, no-obligation quote in under 24 hours."
        breadcrumbs={[{ label: "Home", href: "/#top" }, { label: "Contact" }]}
      />

      <TrustBar />

      <section className="bg-white py-12 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-12">
          {/* Form column (60%) */}
          <div className="lg:col-span-3 card-radius card-shadow bg-white border border-jd-line/60 p-5 sm:p-8 lg:p-10 card-radius">
            <h2 className="font-display font-semibold text-jd-forest text-2xl sm:text-3xl tracking-tight leading-none">
              Request a Quote
            </h2>
            <p className="mt-2 text-jd-slate text-sm">
              Tell us what you need hauled and pick a time that works — it
              takes about a minute.
            </p>
            <div className="mt-8 sm:mt-10 text-center py-6 sm:py-10">
              <p className="text-jd-slate text-sm sm:text-base leading-relaxed max-w-md mx-auto">
                The booking form opens in a popup: describe the job, add a few
                photos, and choose your window. No payment required to request
                a quote.
              </p>
              <BookCTA className="mt-6 min-h-[52px] w-full sm:w-auto">
                Open the Booking Form <ArrowRight size={17} />
              </BookCTA>
              <p className="mt-5 text-jd-steel text-sm">
                Prefer to talk? Call or text{" "}
                <a href={telHref} className="font-semibold text-jd-gold-ink">
                  {SITE.phone}
                </a>
                .
              </p>
            </div>
          </div>

          {/* Contact info column (40%) */}
          <aside className="lg:col-span-2 space-y-6 sm:space-y-8">
            <div>
              <h3 className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] text-xs mb-3">
                Call or Text Us
              </h3>
              <Link
                href={telHref}
                className="flex items-center gap-3 text-jd-forest text-lg sm:text-xl hover:text-jd-gold-ink transition-colors min-h-[44px]"
              >
                <Phone size={20} className="text-jd-gold-ink flex-shrink-0" />
                {SITE.phone}
              </Link>
            </div>

            <div>
              <h3 className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] text-xs mb-3">
                Email Us
              </h3>
              <Link
                href={mailHref}
                className="flex items-center gap-3 text-jd-forest text-sm sm:text-base hover:text-jd-gold-ink transition-colors break-all min-h-[44px]"
              >
                <Mail size={20} className="text-jd-gold-ink flex-shrink-0" />
                {SITE.email}
              </Link>
            </div>

            <div>
              <h3 className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] text-xs mb-3">
                Hours
              </h3>
              <ul className="space-y-2">
                {SITE.hours.map((h) => (
                  <li
                    key={h.day}
                    className="flex flex-wrap items-center gap-x-2 gap-y-1 text-jd-ink/85 text-sm"
                  >
                    <Clock size={16} className="text-jd-gold-ink flex-shrink-0" />
                    <span className="font-semibold">{h.day}:</span>
                    <span className="text-jd-slate">{h.time}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] text-xs mb-3">
                Service Area
              </h3>
              <p className="flex items-start gap-3 text-jd-slate text-sm">
                <MapPin size={16} className="text-jd-gold-ink mt-0.5 flex-shrink-0" />
                <span>{SITE.city} and surrounding communities</span>
              </p>
              <ul className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                {SERVICE_AREA_CITIES.map((c) => (
                  <li
                    key={c}
                    className="border border-jd-line text-jd-gold-ink text-[10px] sm:text-xs uppercase tracking-wider font-bold px-2.5 sm:px-3 py-1 rounded-full"
                  >
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
