"use client";

/*
 * Sticky bottom action bar — phones only. On mobile, "call now" and "book"
 * are the two conversions that matter, and the bottom of the screen is
 * thumb territory. Hidden at lg and up, where the header CTAs take over.
 * The spacer keeps page content (and the footer) from hiding behind it.
 */

import { Phone } from "lucide-react";
import { useBookingModal } from "./BookingModal";
import { SITE } from "@/lib/constants";

export function MobileActionBar() {
  const { openBooking } = useBookingModal();
  const telHref = `tel:${SITE.phone.replace(/[^0-9+]/g, "")}`;

  return (
    <>
      <div className="h-20 lg:hidden" aria-hidden />
      <div className="fixed bottom-0 inset-x-0 z-40 lg:hidden glass-dark-solid rounded-t-2xl px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="flex gap-3">
          <a href={telHref} className="btn-outline flex-1 min-h-[48px] text-sm">
            <Phone size={16} /> Call Now
          </a>
          <button
            type="button"
            onClick={openBooking}
            className="btn-primary flex-1 min-h-[48px] text-sm"
          >
            Free Quote
          </button>
        </div>
      </div>
    </>
  );
}
