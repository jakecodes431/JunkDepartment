import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Sparkles, Recycle } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { CTABanner } from "@/components/ui/CTABanner";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TrustBar } from "@/components/ui/TrustBar";
import { VALUES, TEAM, SITE } from "@/lib/constants";

const ICONS = { Clock, Sparkles, Recycle } as const;
type IconKey = keyof typeof ICONS;

export const metadata: Metadata = {
  title: "About Us",
  description: `Local, licensed, and insured junk removal crew serving ${SITE.city}. Learn about our story, values, and eco-friendly disposal process.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Story"
        title="Local Crew. Serious Work."
        breadcrumbs={[{ label: "Home", href: "/#top" }, { label: "About" }]}
      />

      <TrustBar />

      {/* Story section */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 items-center">
          <div>
            <p className="text-jd-gold-ink font-display font-semibold tracking-[0.25em] sm:tracking-[0.3em] text-[10px] sm:text-xs mb-3 sm:mb-4">
              Who We Are
            </p>
            <h2 className="font-display font-semibold text-jd-forest text-3xl sm:text-4xl md:text-5xl leading-[1.12] tracking-tight">
              Hauling Junk Shouldn&apos;t Be a Hassle.
            </h2>
            <div className="mt-5 sm:mt-6 space-y-4 text-jd-slate text-base sm:text-lg leading-relaxed">
              <p>
                {SITE.name} was built on a simple idea: hauling junk shouldn&apos;t
                be a hassle.
              </p>
              <p>
                We&apos;re a small local operation — a truck, a crew, and a
                commitment to showing up on time and doing the job right. From
                single-item pickups to full demolition debris hauls, we treat
                every job across {SITE.city} and the surrounding area like our
                reputation depends on it.
              </p>
              <p>
                We&apos;re licensed, insured, and serious about responsible
                disposal. Whenever possible, we donate usable items to local
                charities and recycle materials rather than sending them
                straight to the landfill.
              </p>
            </div>
          </div>

          <div className="order-first md:order-last">
            <div className="relative aspect-[4/3] min-h-[16rem] sm:min-h-[24rem] card-radius overflow-hidden card-shadow border border-jd-line/60">
              <Image
                src="/images/jobs/tire-removal-job.jpeg"
                alt="Junk Dept. equipment and a crate of collected tires on a commercial job"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-jd-cream py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
        <SectionHeading
          eyebrow="What We Stand For"
          title="Three Things We Don't Mess Up."
          centered
        />
        <div className="mt-12 sm:mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {VALUES.map((v) => {
            const Icon = ICONS[v.icon as IconKey];
            return (
              <div
                key={v.title}
                className="card-radius card-shadow bg-white border border-jd-line/60 p-6 sm:p-8 card-radius text-center"
              >
                <Icon
                  size={36}
                  className="mx-auto text-jd-gold-ink sm:hidden"
                  strokeWidth={1.5}
                />
                <Icon
                  size={40}
                  className="mx-auto text-jd-gold-ink hidden sm:block"
                  strokeWidth={1.5}
                />
                <h3 className="mt-4 sm:mt-5 font-display font-semibold text-jd-forest text-xl sm:text-2xl tracking-tight">
                  {v.title}
                </h3>
                <p className="mt-2.5 sm:mt-3 text-jd-slate text-sm sm:text-base leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Team */}
      <section className="bg-white py-14 sm:py-20 lg:py-24 px-4 sm:px-6">
        <SectionHeading eyebrow="The Crew" title="Meet The Crew" centered />
        {/* TODO: Replace with real team photos in /public/images/team/ */}
        <div className="mt-12 sm:mt-16 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {TEAM.map((member, i) => (
            <div
              key={i}
              className="card-radius card-shadow bg-white border border-jd-line/60 p-4 sm:p-6 card-radius text-center"
            >
              {/* Members without a photo get a clean initials medallion —
                  drop real photos into /public/images/team/ and set `photo`
                  in lib/constants.ts as they come in. */}
              {member.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={member.photo}
                  alt={`Photo of ${member.name}`}
                  className="mx-auto w-24 h-24 sm:w-32 sm:h-32 rounded-full object-cover border-2 border-jd-gold/50"
                />
              ) : (
                <div
                  aria-hidden
                  className="medallion mx-auto w-24 h-24 sm:w-32 sm:h-32 font-display font-semibold text-2xl sm:text-3xl"
                >
                  {member.name
                    .split(" ")
                    .map((n: string) => n[0])
                    .slice(0, 2)
                    .join("")}
                </div>
              )}
              <h3 className="mt-4 sm:mt-5 font-display font-semibold text-jd-forest text-base sm:text-xl tracking-tight">
                {member.name}
              </h3>
              <p className="text-jd-gold-ink text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] font-bold mt-1">
                {member.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <CTABanner />
    </>
  );
}
