"use client";

/*
 * Site-wide booking modal.
 *
 * Every "book" CTA opens this popup instead of routing to a page section.
 * The panel (and the Jobber embed inside it) stays mounted from first render
 * and is hidden with `display: none` when closed — Jobber's snippet injects
 * its iframe exactly once per page load, so unmounting the target div would
 * orphan the form. Keeping it mounted also means the form is already loaded
 * by the time a visitor clicks, and survives close/reopen with state intact.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Phone, X } from "lucide-react";
import { JobberBooking } from "./JobberBooking";
import { SITE } from "@/lib/constants";

const BookingModalContext = createContext<{ openBooking: () => void }>({
  openBooking: () => {},
});

export function useBookingModal() {
  return useContext(BookingModalContext);
}

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [mountEmbed, setMountEmbed] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);

  // The Jobber embed (script + iframe) stays off the critical path: it
  // mounts when the browser goes idle, or immediately on first open —
  // whichever comes first. After that it stays mounted (single instance).
  useEffect(() => {
    if (mountEmbed) return;
    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number }
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const arm = () => setMountEmbed(true);
    // Older iOS Safari has no requestIdleCallback — fall back to a timer.
    const id = w.requestIdleCallback
      ? w.requestIdleCallback(arm, { timeout: 4000 })
      : window.setTimeout(arm, 2500);
    return () => {
      if (w.cancelIdleCallback) w.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, [mountEmbed]);

  const openBooking = useCallback(() => {
    restoreFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setMountEmbed(true);
    setOpen(true);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    restoreFocusRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, close]);

  const telHref = `tel:${SITE.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <BookingModalContext.Provider value={{ openBooking }}>
      {children}

      <div
        className={
          open
            ? "fixed inset-0 z-[150] flex items-end sm:items-center justify-center p-0 sm:p-6"
            : "hidden"
        }
        role="dialog"
        aria-modal="true"
        aria-label="Book your pickup"
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-jd-forest/60 backdrop-blur-md modal-backdrop-in"
          onClick={close}
          aria-hidden
        />

        {/* Panel */}
        <div
          ref={panelRef}
          tabIndex={-1}
          className="modal-panel-in glass-light backdrop-blur-lg sm:backdrop-blur-2xl backdrop-saturate-150 no-scrollbar relative w-full max-w-2xl max-h-[92dvh] overflow-y-auto overscroll-contain rounded-t-[1.75rem] rounded-b-none sm:rounded-[1.75rem] outline-none"
        >
          <div className="sticky top-0 z-10 bg-white/70 backdrop-blur-xl border-b border-white/60 px-5 sm:px-8 py-4 sm:py-5 flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display font-semibold text-jd-forest text-xl sm:text-2xl tracking-tight leading-none">
                Book Your Pickup
              </h2>
              <p className="mt-1.5 text-jd-slate text-sm">
                Fill this out and pick your window — it takes about a minute.
              </p>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label="Close booking form"
              className="shrink-0 -mr-2 -mt-1 min-h-[44px] min-w-[44px] flex items-center justify-center text-jd-forest hover:text-jd-gold-ink transition-colors"
            >
              <X size={26} />
            </button>
          </div>

          <div className="px-5 sm:px-8 py-5 sm:py-6">
            {mountEmbed && <JobberBooking />}
            <p className="mt-5 pt-4 border-t border-jd-line/50 text-center text-jd-slate text-sm">
              Prefer to talk?{" "}
              <a
                href={telHref}
                className="font-semibold text-jd-gold-ink whitespace-nowrap"
              >
                <Phone size={14} className="inline -mt-0.5 mr-1" aria-hidden />
                {SITE.phone}
              </a>
            </p>
          </div>
        </div>
      </div>
    </BookingModalContext.Provider>
  );
}
