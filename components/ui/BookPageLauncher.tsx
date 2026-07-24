"use client";

/*
 * /book page booking surface. The Jobber embed lives in the site-wide
 * booking modal (a single instance — the snippet injects into one div id),
 * so this page auto-opens the modal on arrival and offers a reopen button
 * for anyone who closes it.
 */

import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { useBookingModal } from "./BookingModal";

export function BookPageLauncher() {
  const { openBooking } = useBookingModal();

  useEffect(() => {
    openBooking();
  }, [openBooking]);

  return (
    <div className="text-center py-8 sm:py-10">
      <p className="text-jd-slate text-sm sm:text-base leading-relaxed max-w-md mx-auto">
        The booking form opens in a popup — takes about a minute, and no
        payment is required to request a job.
      </p>
      <button
        type="button"
        onClick={openBooking}
        className="btn-primary mt-6 min-h-[52px]"
      >
        Open the Booking Form <ArrowRight size={18} />
      </button>
    </div>
  );
}
