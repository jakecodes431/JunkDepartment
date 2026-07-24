"use client";

/*
 * Two-state navigation:
 *  1. At the top of the page the header sits in the normal document flow —
 *     part of the landing page — and scrolls away with it.
 *  2. Once you scroll past it, a floating dark pill fades in (fixed, rounded,
 *     inset from the edges) carrying the same logo / links / CTA.
 */

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, MapPin, Clock, Star } from "lucide-react";
import clsx from "clsx";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { useBookingModal } from "@/components/ui/BookingModal";
import { gsap } from "@/lib/motion";

/*
 * Single show/hide threshold — the pill enters and exits at the exact same
 * scroll point, so the animation is symmetric in both directions. Set well
 * above where the static header re-enters the viewport (~124px), so the
 * exit fade is long finished before the real header appears.
 */
const PILL_AT = 360;

export function Navbar() {
  const pathname = usePathname();
  const { openBooking } = useBookingModal();
  const [pill, setPill] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pillRef = useRef<HTMLElement>(null);
  const telHref = `tel:${SITE.phone.replace(/[^0-9+]/g, "")}`;

  // Pill show/hide is a GSAP tween — autoAlpha drives opacity + visibility
  // together, so there's no CSS transition timing to keep in sync.
  useEffect(() => {
    const el = pillRef.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    gsap.to(el, {
      autoAlpha: pill ? 1 : 0,
      y: pill ? 0 : -16,
      duration: reduce ? 0 : pill ? 0.48 : 0.24,
      ease: pill ? "power3.out" : "power2.in",
      overwrite: "auto",
    });
  }, [pill]);

  useEffect(() => {
    const onScroll = () => setPill(window.scrollY > PILL_AT);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  // No "Home" item in the header nav — the logo routes home.
  const headerLinks = NAV_LINKS.filter((l) => l.label !== "Home");

  const desktopLinks = (onDark: boolean) =>
    headerLinks.map((link) => {
      const active = isActive(link.href);
      return (
        <li key={link.href}>
          <Link
            href={link.href}
            className={clsx(
              "text-sm font-medium transition-colors",
              active
                ? onDark
                  ? "text-jd-gold-light"
                  : "text-jd-gold-ink"
                : onDark
                  ? "text-white/85 hover:text-jd-gold-light"
                  : "text-jd-forest hover:text-jd-gold-ink"
            )}
          >
            {link.label}
            {active && (
              <span
                className={clsx(
                  "block h-0.5 rounded-full mt-1",
                  onDark ? "bg-jd-gold-light" : "bg-jd-gold"
                )}
                aria-hidden
              />
            )}
          </Link>
        </li>
      );
    });

  const hamburger = (onDark: boolean) => (
    <button
      type="button"
      aria-label={menuOpen ? "Close menu" : "Open menu"}
      aria-expanded={menuOpen}
      aria-controls="mobile-menu"
      className={clsx(
        "lg:hidden p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center",
        onDark ? "text-white" : "text-jd-forest"
      )}
      onClick={() => setMenuOpen((v) => !v)}
    >
      {menuOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  );

  return (
    <>
      {/* ---- Utility topbar: in-flow only, scrolls away with the page ----
           Carries the #top anchor: "home" routing targets the full page top
           (both header bars), not the hero below them. */}
      <div id="top" className="bg-jd-forest-deep text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-11 sm:h-12 flex items-center justify-between gap-4 text-xs sm:text-[13px]">
          <div className="flex items-center gap-4 min-w-0">
            <span className="hidden md:flex items-center gap-1.5 font-medium truncate">
              <MapPin size={14} className="text-jd-gold-light shrink-0" aria-hidden />
              {SITE.serviceArea}
            </span>
            <span
              className="hidden md:block h-4 w-px bg-white/20"
              aria-hidden
            />
            <span className="flex items-center gap-1.5 font-medium whitespace-nowrap">
              <Clock size={14} className="text-jd-gold-light shrink-0" aria-hidden />
              {SITE.hours[0].day}: {SITE.hours[0].time}
            </span>
          </div>
          <div className="flex items-center gap-3 sm:gap-5 shrink-0">
            <a
              href={SITE.social.google}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex self-stretch items-center gap-1.5 font-display font-semibold uppercase tracking-[0.12em] text-[11px] text-white/85 hover:text-jd-gold-light transition-colors"
            >
              <Star size={13} className="text-jd-gold-light" aria-hidden />
              Our Reviews
            </a>
            <Link
              href="/#contact"
              className="btn-primary text-[11px] font-display font-semibold uppercase tracking-[0.12em] px-4 py-2 rounded-full"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* ---- In-flow header: part of the landing page, scrolls away ---- */}
      <header className="bg-white border-b border-jd-line/60">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4">
          <Link
            href="/#top"
            className="flex items-center shrink-0"
            aria-label="Junk Dept. home"
          >
            <Image
              src="/logos/JUNKDEPT-BLACK.png"
              alt="Junk Dept."
              width={160}
              height={40}
              priority
              className="h-7 sm:h-9 w-auto"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-7">
            {desktopLinks(false)}
          </ul>

          <button
            type="button"
            onClick={openBooking}
            className="hidden lg:inline-flex btn-primary text-sm px-6 py-3"
          >
            Free Quote
          </button>

          {hamburger(false)}
        </nav>
      </header>

      {/* ---- Floating pill: appears after scrolling past the header ---- */}
      <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 inset-x-3 sm:inset-x-6 z-50 pointer-events-none">
        <nav
          ref={pillRef}
          aria-label="Floating navigation"
          aria-hidden={!pill}
          style={{ opacity: 0, visibility: "hidden", transform: "translateY(-16px)" }}
          className="glass-dark-solid pointer-events-auto max-w-5xl mx-auto h-14 sm:h-16 pl-5 pr-2.5 sm:pl-7 sm:pr-3 rounded-full flex items-center justify-between gap-4"
        >
          <Link
            href="/#top"
            className="flex items-center shrink-0"
            aria-label="Junk Dept. home"
          >
            <Image
              src="/logos/JUNKDEPT-WHITE.png"
              alt="Junk Dept."
              width={160}
              height={40}
              className="h-6 sm:h-7 w-auto"
            />
          </Link>

          <ul className="hidden lg:flex items-center gap-6">
            {desktopLinks(true)}
          </ul>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={openBooking}
              className="btn-primary rounded-full text-xs px-4 py-2 min-h-[40px] lg:text-sm lg:px-5 lg:py-2.5"
            >
              <span className="lg:hidden">Quote</span>
              <span className="hidden lg:inline">Free Quote</span>
            </button>
            {hamburger(true)}
          </div>
        </nav>
      </div>

      {/* ---- Mobile overlay ---- */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-[100] glass-light backdrop-blur-lg backdrop-saturate-150 flex flex-col"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex items-center justify-between px-4 sm:px-6 h-16 sm:h-20 border-b border-jd-line/60">
            <Link
              href="/#top"
              onClick={() => setMenuOpen(false)}
              aria-label="Junk Dept. home"
            >
              <Image
                src="/logos/JUNKDEPT-BLACK.png"
                alt="Junk Dept."
                width={160}
                height={40}
                className="h-7 sm:h-9 w-auto"
              />
            </Link>
            <button
              type="button"
              aria-label="Close menu"
              className="text-jd-forest p-2 -mr-2 min-h-[44px] min-w-[44px] flex items-center justify-center"
              onClick={() => setMenuOpen(false)}
            >
              <X size={28} />
            </button>
          </div>

          <ul className="flex-1 overflow-y-auto flex flex-col justify-center gap-1 px-6 py-8">
            {headerLinks.map((link, i) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={clsx(
                    "overlay-link font-display font-semibold text-2xl sm:text-3xl block py-3 border-b border-jd-line/50",
                    isActive(link.href) ? "text-jd-gold-ink" : "text-jd-forest"
                  )}
                  style={{ animationDelay: `${i * 60}ms` }}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="mt-6 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openBooking();
                }}
                className="overlay-link btn-primary w-full min-h-[52px]"
                style={{ animationDelay: `${NAV_LINKS.length * 60}ms` }}
              >
                Get a Free Quote
              </button>
              <a
                href={telHref}
                className="overlay-link btn-outline-dark w-full min-h-[52px]"
                style={{ animationDelay: `${(NAV_LINKS.length + 1) * 60}ms` }}
              >
                <Phone size={16} /> {SITE.phone}
              </a>
            </li>
          </ul>
        </div>
      )}
    </>
  );
}
