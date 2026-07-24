import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Sofa,
  Zap,
  Trash2,
  Hammer,
  Leaf,
  Building2,
  ArrowRight,
  Recycle,
  Star,
  MessageSquare,
  Clock,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { BookCTA } from "@/components/ui/BookCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CTABanner } from "@/components/ui/CTABanner";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { TrustBar } from "@/components/ui/TrustBar";
import { ServiceAreaMap } from "@/components/ui/ServiceAreaMap";
import { Tiers } from "@/components/ui/Tiers";
import { EcoImpact } from "@/components/ui/EcoImpact";
import { GoodToKnow } from "@/components/ui/GoodToKnow";
import { Testimonials } from "@/components/ui/Testimonials";
import {
  SERVICES,
  PROCESS_STEPS,
  WHY_US,
  SERVICE_AREA_CITIES,
  SITE,
} from "@/lib/constants";

const SERVICE_ICONS = { Sofa, Zap, Trash2, Hammer, Leaf, Building2 } as const;
const WHY_ICONS = { MessageSquare, Clock, Recycle } as const;

export const metadata: Metadata = {
  title: `${SITE.name} | Junk Removal Services in ${SITE.city}`,
  description: `Fast, affordable junk removal in ${SITE.city}. Furniture, appliances, cleanouts and more. Same-day service available. Get a free quote today!`,
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE.name,
  description: `Junk removal services in ${SITE.city}`,
  url: SITE.url,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    addressCountry: "US",
  },
  openingHours: ["Mo-Sa 07:00-19:00"],
  priceRange: "$$",
  image: `${SITE.url}/logos/JUNKDEPT-COLORED.png`,
};

export default function Home() {
  const telHref = `tel:${SITE.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
      />

      {/* ============== 1. HERO ==============
          The #top anchor lives on the utility topbar in Navbar.tsx, so
          "home" routing lands at the true top of the page — both header
          bars included — not here. */}
      <section className="relative wash-dark overflow-hidden px-4 sm:px-6">
        <div className="relative max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center py-16 sm:py-24 lg:py-32">
          {/* Left: hook */}
          <div className="text-center lg:text-left">
            <span
              className="fade-up glass-dark backdrop-blur-md inline-flex items-center gap-2 px-4 py-2 text-white text-xs font-display font-semibold tracking-[0.08em] uppercase rounded-full"
              style={{ animationDelay: "0ms" }}
            >
              <Star size={13} className="fill-jd-gold-light text-jd-gold-light" />{" "}
              Fox Valley&apos;s Up-and-Coming Junk Removal Crew
            </span>

            <h1
              className="fade-up mt-6 font-display font-semibold text-white leading-[1.05] tracking-tight text-[clamp(2.4rem,1.3rem+5.5vw,4.25rem)]"
              style={{ animationDelay: "120ms" }}
            >
              Junk Removal in {SITE.city},{" "}
              <span className="text-jd-gold-light">Done Right.</span>
            </h1>

            <div
              className="fade-up gold-rule mt-7 max-w-xs mx-auto lg:mx-0"
              style={{ animationDelay: "180ms" }}
              aria-hidden
            />

            <p
              className="fade-up mt-6 mx-auto lg:mx-0 max-w-xl text-white/75 text-base sm:text-lg leading-relaxed"
              style={{ animationDelay: "240ms" }}
            >
              Send us a few photos and get an estimate before anyone shows up.
              Licensed, insured, and careful with your space, from a single
              couch to a whole garage.
            </p>

            <div
              className="fade-up mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start items-stretch sm:items-center"
              style={{ animationDelay: "360ms" }}
            >
              <BookCTA className="w-full sm:w-auto min-h-[54px]">
                Get a Free Quote <ArrowRight size={18} />
              </BookCTA>
              <Link
                href="/#services"
                className="btn-outline w-full sm:w-auto min-h-[54px]"
              >
                Our Services
              </Link>
            </div>

            <div
              className="fade-up mt-8 flex flex-wrap gap-2.5 justify-center lg:justify-start"
              style={{ animationDelay: "480ms" }}
            >
              <a
                href={telHref}
                className="glass-dark backdrop-blur-md rounded-full px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 text-white/90 text-sm hover:text-jd-gold-light transition-colors"
              >
                <Phone size={14} className="text-jd-gold-light" aria-hidden />
                {SITE.phone}
              </a>
              <span className="glass-dark backdrop-blur-md rounded-full px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 text-white/90 text-sm">
                <ShieldCheck size={14} className="text-jd-gold-light" aria-hidden />
                Licensed &amp; Insured
              </span>
              <span className="glass-dark backdrop-blur-md rounded-full px-4 py-2.5 min-h-[44px] inline-flex items-center gap-2 text-white/90 text-sm">
                <MapPin size={14} className="text-jd-gold-light" aria-hidden />
                {SITE.city}
              </span>
            </div>
          </div>

          {/* Right: hero image slot — glass device frame, ready for the
              wrapped-F350 render */}
          <div className="fade-up" style={{ animationDelay: "300ms" }}>
            <div className="glass-dark backdrop-blur-xl backdrop-saturate-150 rounded-[2rem] p-2 sm:p-2.5">
              <ImagePlaceholder
                label="Truck & Crew"
                hint="Hero shot: the crew + truck on a job"
                aspect="aspect-[4/3]"
                className="rounded-[1.6rem] overflow-hidden"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ============== 2. VALUE STRIP ============== */}
      <TrustBar />

      {/* ============== 3. INTRO / VALUE PROP ============== */}
      <section
        id="about"
        className="scroll-mt-24 wash-cream py-16 sm:py-24 px-4 sm:px-6"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="order-first md:order-last">
            <div className="relative aspect-[4/3] corner-bl overflow-hidden shadow-xl border border-jd-line/60">
              <Image
                src="/images/jobs/demolition-debris-hauling.jpeg"
                alt="Junk Dept. crew equipment beside a demolition debris pile on a Fox Valley job site"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              eyebrow="Why Homeowners Call Us"
              title="Hauling junk shouldn't be a hassle."
            />
            <div className="mt-6 space-y-4 text-jd-slate text-base sm:text-lg leading-relaxed">
              <p>
                We&apos;re a small local crew with one promise: show up on time
                and do the job right. From single-couch pickups to full
                demolition debris hauls, we treat every {SITE.city} job like
                our reputation depends on it — because it does.
              </p>
              <p>
                Send us a few photos and you&apos;ll know roughly what it costs
                before anyone shows up. We confirm the price on-site, you say
                go, and we handle the rest: careful with your home, and
                responsible with where it all ends up.
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
              <BookCTA className="min-h-[50px]">
                Get a Free Quote <ArrowRight size={16} />
              </BookCTA>
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 text-jd-forest font-semibold hover:text-jd-gold-ink transition-colors"
              >
                <Phone size={16} className="text-jd-gold-ink" /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 4. SERVICES GRID ============== */}
      <section
        id="services"
        className="scroll-mt-24 wash-light py-16 sm:py-24 px-4 sm:px-6"
      >
        <SectionHeading
          eyebrow="What We Haul"
          title={`Junk removal services in ${SITE.city}`}
          centered
        />
        <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
          Spend less time hauling and more time enjoying the space. If you
          don&apos;t want it, we&apos;ll take it.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12 sm:mt-16 max-w-6xl mx-auto">
          {SERVICES.map((service) => {
            const Icon = SERVICE_ICONS[service.icon as keyof typeof SERVICE_ICONS];
            return (
              <article
                key={service.name}
                className="group reveal card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 overflow-hidden flex flex-col"
              >
                <div className="bg-jd-cream px-6 sm:px-7 pt-7 pb-6">
                  <span className="medallion w-14 h-14">
                    <Icon
                      size={26}
                      className="text-jd-gold-ink transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={2}
                      aria-hidden
                    />
                  </span>
                </div>
                <div className="px-6 sm:px-7 py-6 flex flex-col flex-1">
                  <h3 className="font-display font-semibold text-jd-forest text-xl leading-snug">
                    {service.name}
                  </h3>
                  <p className="mt-2.5 text-jd-slate text-sm leading-relaxed flex-1">
                    {service.details}
                  </p>
                  <BookCTA
                    unstyled
                    className="mt-5 min-h-[44px] inline-flex items-center gap-1.5 text-jd-gold-ink text-sm font-semibold hover:gap-2.5 transition-all"
                  >
                    Get a Quote <ArrowRight size={15} />
                  </BookCTA>
                </div>
              </article>
            );
          })}
        </div>

        {/* Consultation CTA band */}
        <div className="reveal mt-12 sm:mt-16 max-w-6xl mx-auto rounded-[2rem] wash-dark border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_24px_48px_-16px_rgba(18,46,26,0.4)] px-7 sm:px-12 py-10 sm:py-12 flex flex-col lg:flex-row items-center justify-between gap-6 text-center lg:text-left">
          <div>
            <h3 className="font-display font-semibold text-white text-xl sm:text-2xl leading-snug">
              Not sure which service you need?
            </h3>
            <p className="mt-2 text-white/70 text-sm sm:text-base">
              Send photos of the pile and we&apos;ll tell you what it takes and
              what it costs.
            </p>
          </div>
          <BookCTA className="shrink-0 min-h-[52px] w-full lg:w-auto">
            Get a Free Quote <ArrowRight size={18} />
          </BookCTA>
        </div>
      </section>

      {/* ============== 5. THREE TIERS ============== */}
      <Tiers />

      {/* ============== 6. OUR PROCESS ============== */}
      <section
        id="process"
        className="scroll-mt-24 wash-light py-16 sm:py-24 px-4 sm:px-6"
      >
        <SectionHeading
          eyebrow="Our Process"
          title={`How to work with ${SITE.name}`}
          centered
        />
        <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
          Six steps from &ldquo;this pile has to go&rdquo; to an empty space.
          Nothing hidden, nothing you didn&apos;t agree to.
        </p>

        <div className="max-w-6xl mx-auto mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.n}
              className="reveal relative card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 p-7 sm:p-8"
            >
              <span
                aria-hidden
                className="medallion w-12 h-12 font-display font-semibold text-lg"
              >
                {step.n}
              </span>
              <h3 className="mt-5 font-display font-semibold text-jd-forest text-lg sm:text-xl leading-snug">
                {step.title}
              </h3>
              <p className="mt-2.5 text-jd-slate text-sm leading-relaxed">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <BookCTA className="min-h-[52px]">
            Get Started Today <ArrowRight size={18} />
          </BookCTA>
        </div>
      </section>

      {/* ============== 7. WHY CHOOSE US ============== */}
      <section className="wash-cream py-16 sm:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={`Why ${SITE.name}`}
            centered
          />
          <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
            When you hire us you&apos;re not just renting a truck. You get a
            crew that treats your property like it matters.
          </p>

          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_US.map((item, i) => {
              const Icon = WHY_ICONS[item.icon as keyof typeof WHY_ICONS];
              return (
                <div
                  key={item.title}
                  className="reveal card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 p-7 sm:p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="medallion w-14 h-14">
                      <Icon
                        size={26}
                        className="text-jd-gold-ink"
                        strokeWidth={2}
                        aria-hidden
                      />
                    </span>
                    <span
                      aria-hidden
                      className="font-display font-semibold text-jd-steel/50 text-4xl leading-none"
                    >
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display font-semibold text-jd-forest text-xl leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-jd-slate text-sm sm:text-base leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============== 8. TESTIMONIALS + STATS ============== */}
      <Testimonials />

      {/* ============== 9. ECO / DONATION / TAX WRITE-OFF ============== */}
      <EcoImpact />

      {/* ============== 10. GALLERY ============== */}
      <section className="wash-cream py-16 sm:py-24 px-4 sm:px-6">
        <SectionHeading eyebrow="Our Work" title="See the difference" centered />
        <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
          Real jobs, real crews, real driveways. Here&apos;s what a few hours
          with us actually looks like.
        </p>
        <div className="mt-12 sm:mt-16 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Real before/after: furniture removal */}
          <div className="reveal lift card-radius overflow-hidden card-shadow bg-white border border-jd-line/60 flex flex-col">
            <div className="grid grid-cols-2 flex-1">
              <div className="relative aspect-[3/4] h-full">
                <Image
                  src="/images/jobs/furniture-removal-before.jpeg"
                  alt="Room with a large glass desk before Junk Dept. furniture removal"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 17vw, 50vw"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-jd-forest-deep/85 text-white text-[11px] font-display font-semibold px-2.5 py-1">
                  Before
                </span>
              </div>
              <div className="relative aspect-[3/4] h-full">
                <Image
                  src="/images/jobs/furniture-removal-after.jpeg"
                  alt="The same room completely cleared after Junk Dept. hauled the furniture"
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 17vw, 50vw"
                />
                <span className="absolute bottom-2 left-2 rounded-full bg-jd-gold text-jd-forest-deep text-[11px] font-display font-semibold px-2.5 py-1">
                  After
                </span>
              </div>
            </div>
            <p className="px-5 py-4 font-display font-semibold text-jd-forest text-sm">
              Furniture removal — gone in one visit
            </p>
          </div>

          {/* Garage cleanout */}
          <div className="reveal lift card-radius overflow-hidden card-shadow bg-white border border-jd-line/60 flex flex-col">
            <div className="relative flex-1 min-h-[240px]">
              <Image
                src="/images/jobs/garage-cleanout-before.jpeg"
                alt="Packed two-car garage in Fox Valley ready for a Junk Dept. cleanout"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <p className="px-5 py-4 font-display font-semibold text-jd-forest text-sm">
              Full garage cleanouts, wall to wall
            </p>
          </div>

          {/* Tire / commercial disposal */}
          <div className="reveal lift card-radius overflow-hidden card-shadow bg-white border border-jd-line/60 flex flex-col sm:col-span-2 lg:col-span-1">
            <div className="relative flex-1 min-h-[240px]">
              <Image
                src="/images/jobs/tire-removal-job.jpeg"
                alt="Crate of used tires collected by Junk Dept. for commercial disposal and recycling"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 33vw, 100vw"
              />
            </div>
            <p className="px-5 py-4 font-display font-semibold text-jd-forest text-sm">
              Commercial hauls — tires, debris &amp; more
            </p>
          </div>
        </div>
      </section>

      {/* ============== 11. SERVICE AREA ============== */}
      <section
        id="service-area"
        className="scroll-mt-24 wash-light py-16 sm:py-24 px-4 sm:px-6"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Portrait map, framed in the same glass language as the pill */}
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="relative glass-dark backdrop-blur-md sm:backdrop-blur-xl backdrop-saturate-150 rounded-[2rem] p-2 sm:p-2.5">
              <ServiceAreaMap portrait />
              <div className="pointer-events-none absolute top-5 left-5 z-10 glass-dark backdrop-blur-md rounded-full px-4 py-2 flex items-center gap-2">
                <MapPin size={14} className="text-jd-gold-light" aria-hidden />
                <span className="text-white text-xs font-display font-semibold tracking-[0.14em] uppercase">
                  Fox Valley, {SITE.state}
                </span>
              </div>
            </div>
            <p className="mt-2.5 text-right text-[10px] text-jd-steel">
              Map data © OpenStreetMap contributors, © CARTO
            </p>
          </div>

          {/* Side panel */}
          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="eyebrow-rule font-display font-semibold uppercase tracking-[0.18em] text-jd-gold-ink text-xs sm:text-sm">
              Service Area
            </p>
            <h2 className="mt-4 font-display font-semibold text-jd-forest text-[clamp(1.85rem,1.1rem+3.6vw,3rem)] leading-[1.1] tracking-tight">
              Junk removal serving Fox Valley and beyond.
            </h2>
            <p className="mt-3 font-display font-semibold text-jd-gold-ink text-lg sm:text-xl">
              Reliable junk removal in your neighborhood.
            </p>
            <p className="mt-4 text-jd-slate text-base sm:text-lg leading-relaxed max-w-2xl">
              We serve homeowners and businesses across Fox Valley and the
              southwest Chicago suburbs, from single-item pickups to full
              cleanouts. If you&apos;re near one of these towns, we&apos;ve got
              you covered.
            </p>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_AREA_CITIES.map((city) => (
                <li
                  key={city}
                  className="flex items-center gap-3 rounded-2xl bg-jd-cream/80 border border-jd-line/70 px-5 py-3.5 transition-colors hover:border-jd-gold/50"
                >
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-jd-gold-wash shrink-0">
                    <MapPin size={15} className="text-jd-gold-ink" aria-hidden />
                  </span>
                  <span className="font-display font-semibold text-jd-forest text-sm tracking-[0.08em] uppercase">
                    {city}, {SITE.state}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center">
              <BookCTA className="min-h-[52px] w-full sm:w-auto">
                Get a Free Quote <ArrowRight size={18} />
              </BookCTA>
              <a
                href={telHref}
                className="inline-flex items-center justify-center gap-2 text-jd-forest font-semibold hover:text-jd-gold-ink transition-colors min-h-[52px]"
              >
                <Phone size={16} className="text-jd-gold-ink" /> {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============== 12. FAQ ============== */}
      <section className="wash-cream py-16 sm:py-24 px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQs"
          title={`${SITE.name} FAQs`}
          centered
        />
        <FaqAccordion />
      </section>

      {/* ============== 13. GOOD TO KNOW ============== */}
      <GoodToKnow />

      {/* ============== 14. CONTACT ============== */}
      <section
        id="contact"
        className="scroll-mt-24 wash-cream py-16 sm:py-24 px-4 sm:px-6"
      >
        <SectionHeading eyebrow="Get In Touch" title="Contact us" centered />
        <div className="mt-12 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <a
            href={telHref}
            className="reveal card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 p-7 text-center"
          >
            <span className="medallion w-14 h-14">
              <Phone size={24} className="text-jd-gold-ink" strokeWidth={2} aria-hidden />
            </span>
            <p className="mt-4 font-display font-semibold text-jd-forest text-base">
              Call or Text
            </p>
            <p className="mt-1 text-jd-slate text-sm break-words">{SITE.phone}</p>
          </a>
          <a
            href={`mailto:${SITE.email}`}
            className="reveal card-radius card-shadow lift bg-white border border-jd-line/60 hover:border-jd-gold/40 p-7 text-center"
          >
            <span className="medallion w-14 h-14">
              <Mail size={24} className="text-jd-gold-ink" strokeWidth={2} aria-hidden />
            </span>
            <p className="mt-4 font-display font-semibold text-jd-forest text-base">
              Email
            </p>
            <p className="mt-1 text-jd-slate text-sm break-words">{SITE.email}</p>
          </a>
          <div className="card-radius card-shadow bg-white border border-jd-line/60 p-7 text-center">
            <span className="medallion w-14 h-14">
              <Clock size={24} className="text-jd-gold-ink" strokeWidth={2} aria-hidden />
            </span>
            <p className="mt-4 font-display font-semibold text-jd-forest text-base">
              Hours
            </p>
            {SITE.hours.map((h) => (
              <p key={h.day} className="mt-1 text-jd-slate text-sm">
                {h.day}: {h.time}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* ============== 16. FINAL CTA ============== */}
      <CTABanner />
    </>
  );
}
