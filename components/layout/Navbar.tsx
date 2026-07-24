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
    // Scrolling across the header↔pill handoff closes any open dropdown so
    // the other bar never appears with its menu pre-expanded.
    setMenuOpen(false);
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

  // Dropdown is an overlay, not a takeover — the page stays scrollable
  // while it's open. Escape still closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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

  const hamburger = (onDark: boolean, controls: string) => (
    <button
      type="button"
      aria-label={menuOpen ? "Collapse menu" : "Open menu"}
      aria-expanded={menuOpen}
      aria-controls={controls}
      className={clsx(
        "lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center",
        onDark ? "text-white" : "text-jd-forest"
      )}
      onClick={() => setMenuOpen((v) => !v)}
    >
      {menuOpen ? <X size={28} /> : <Menu size={28} />}
    </button>
  );

  /* Expanding mobile dropdown — lives INSIDE each header bar, so opening it
     grows the bar itself (grid-rows 0fr→1fr + fade) instead of taking over
     the screen. The hamburger in the top right flips to an X. */
  const mobilePanel = (onDark: boolean, id: string) => (
    <div
      id={id}
      className={clsx(
        "lg:hidden grid transition-[grid-template-rows,opacity] duration-300 ease-out",
        // Light (in-flow header) variant paints its own surface — it overlays
        // the page from an absolute wrapper instead of pushing content down.
        !onDark &&
          "bg-white border-b border-jd-line/60 shadow-[0_22px_34px_-22px_rgba(18,46,26,0.35)]",
        menuOpen
          ? "grid-rows-[1fr] opacity-100"
          : "grid-rows-[0fr] opacity-0 pointer-events-none"
      )}
    >
      <div className="overflow-hidden">
        <ul
          className={clsx(
            "pt-2 pb-4 border-t",
            onDark
              ? "px-5 border-white/10"
              : "max-w-7xl mx-auto px-4 sm:px-6 border-jd-line/60"
          )}
        >
          {headerLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setMenuOpen(false)}
                tabIndex={menuOpen ? undefined : -1}
                className={clsx(
                  "flex items-center min-h-[44px] font-display font-semibold text-base",
                  isActive(link.href)
                    ? onDark
                      ? "text-jd-gold-light"
                      : "text-jd-gold-ink"
                    : onDark
                      ? "text-white/90"
                      : "text-jd-forest"
                )}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="mt-3 flex flex-col gap-2.5">
            <button
              type="button"
              tabIndex={menuOpen ? undefined : -1}
              onClick={() => {
                setMenuOpen(false);
                openBooking();
              }}
              className="btn-primary w-full min-h-[48px] text-sm"
            >
              Get a Free Quote
            </button>
            <a
              href={telHref}
              tabIndex={menuOpen ? undefined : -1}
              className={clsx(
                "w-full min-h-[48px] text-sm",
                onDark ? "btn-outline" : "btn-outline-dark"
              )}
            >
              <Phone size={16} /> {SITE.phone}
            </a>
          </li>
        </ul>
      </div>
    </div>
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
      <header className="relative bg-white border-b border-jd-line/60">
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

          {hamburger(false, "header-menu")}
        </nav>
        {/* Dropdown overlays the page below the header — no layout shift */}
        <div className="absolute top-full inset-x-0 z-40 lg:hidden">
          {mobilePanel(false, "header-menu")}
        </div>
      </header>

      {/* ---- Floating pill: appears after scrolling past the header ---- */}
      <div className="fixed top-[max(0.75rem,env(safe-area-inset-top))] sm:top-4 inset-x-3 sm:inset-x-6 z-50 pointer-events-none">
        <nav
          ref={pillRef}
          aria-label="Floating navigation"
          aria-hidden={!pill}
          style={{ opacity: 0, visibility: "hidden", transform: "translateY(-16px)" }}
          className="glass-dark-solid pointer-events-auto max-w-5xl mx-auto overflow-hidden rounded-[1.75rem] sm:rounded-[2rem]"
        >
          <div className="h-14 sm:h-16 pl-5 pr-2.5 sm:pl-7 sm:pr-3 flex items-center justify-between gap-4">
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
                className="hidden lg:inline-flex btn-primary text-sm px-5 py-2.5"
              >
                Free Quote
              </button>
              {hamburger(true, "pill-menu")}
            </div>
          </div>
          {mobilePanel(true, "pill-menu")}
        </nav>
      </div>
    </>
  );
}
