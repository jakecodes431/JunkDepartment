import { HeartHandshake, Recycle, FileText, ArrowRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { BookCTA } from "./BookCTA";
import { ECO_POINTS } from "@/lib/constants";

const ECO_ICONS = { HeartHandshake, Recycle, FileText } as const;

/**
 * Eco / donation story plus the tax write-off documentation offer — the
 * high-ticket differentiator from discovery.
 */
export function EcoImpact() {
  return (
    <section className="wash-light py-16 sm:py-24 px-4 sm:px-6">
      <SectionHeading
        eyebrow="Where It Goes"
        title="Most of it never sees a landfill."
        centered
      />
      <p className="mt-5 max-w-2xl mx-auto text-center text-jd-slate text-base sm:text-lg leading-relaxed">
        Everything we pick up gets sorted before it gets dumped. Usable items
        get donated or resold, metal gets recycled, and the landfill only gets
        what nobody else can use.
      </p>

      <div className="mt-12 sm:mt-16 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {ECO_POINTS.map((point) => {
          const Icon = ECO_ICONS[point.icon as keyof typeof ECO_ICONS];
          return (
            <div
              key={point.title}
              className="card-radius card-shadow card-shadow-hover bg-white border border-jd-line/60 p-7 sm:p-8"
            >
              <span className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-jd-gold-wash">
                <Icon
                  size={26}
                  className="text-jd-gold-ink"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
              <h3 className="mt-5 font-display font-semibold text-jd-forest text-xl leading-snug">
                {point.title}
              </h3>
              <p className="mt-2.5 text-jd-slate text-sm sm:text-base leading-relaxed">
                {point.desc}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tax write-off callout */}
      <div className="mt-10 max-w-4xl mx-auto card-radius bg-jd-cream border border-jd-line/70 p-8 sm:p-10 text-center">
        <p className="eyebrow-rule is-centered font-display font-semibold uppercase tracking-[0.18em] text-jd-gold-ink text-xs">
          Ask About It
        </p>
        <h3 className="mt-4 font-display font-semibold text-jd-forest text-2xl sm:text-3xl tracking-tight">
          Turn your cleanout into a write-off
        </h3>
        <p className="mt-4 mx-auto max-w-2xl text-jd-slate text-sm sm:text-base leading-relaxed">
          When we donate items from your job, we can put together documentation
          for you: an itemized list, photo proof, and an estimated value for
          each piece. Hand it to your accountant at tax time.
        </p>
        <div className="mt-7 flex justify-center">
          <BookCTA variant="dark" className="min-h-[50px]">
            Start a Cleanout <ArrowRight size={16} />
          </BookCTA>
        </div>
        <p className="mt-5 text-jd-steel text-xs leading-relaxed">
          We provide the paperwork, not tax advice. Check with your accountant
          on what you can actually claim.
        </p>
      </div>
    </section>
  );
}
