import Link from "next/link";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type Props = {
  eyebrow: string;
  title: string;
  subtext?: string;
  breadcrumbs: Crumb[];
};

export function PageHero({ eyebrow, title, subtext, breadcrumbs }: Props) {
  return (
    <section className="relative bg-jd-forest-deep px-4 sm:px-6 pt-16 sm:pt-20 pb-14 sm:pb-20 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 15%, rgba(42,96,64,0.55) 0%, rgba(18,46,26,0) 55%), radial-gradient(circle at 85% 85%, rgba(196,154,53,0.14) 0%, rgba(18,46,26,0) 55%)",
        }}
      />
      <div className="max-w-6xl mx-auto w-full relative z-10">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-white/55 mb-6"
        >
          {breadcrumbs.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              {c.href ? (
                <Link
                  href={c.href}
                  className="hover:text-jd-gold-light transition-colors"
                >
                  {c.label}
                </Link>
              ) : (
                <span className="text-jd-gold-light">{c.label}</span>
              )}
              {i < breadcrumbs.length - 1 && (
                <ChevronRight size={12} aria-hidden />
              )}
            </span>
          ))}
        </nav>
        <p className="eyebrow-rule font-display font-semibold uppercase tracking-[0.18em] text-jd-gold-light text-xs sm:text-sm">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display font-semibold text-white leading-[1.1] tracking-tight text-[2.25rem] sm:text-5xl md:text-[3.5rem]">
          {title}
        </h1>
        {subtext && (
          <p className="mt-5 max-w-2xl text-white/75 text-base sm:text-lg leading-relaxed">
            {subtext}
          </p>
        )}
      </div>
    </section>
  );
}
