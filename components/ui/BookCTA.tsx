"use client";

/*
 * Booking call-to-action. Renders a button (styled like the existing link
 * CTAs) that opens the site-wide booking modal — server components can't
 * call the modal hook themselves, so they drop this in instead.
 */

import clsx from "clsx";
import type { ReactNode } from "react";
import { useBookingModal } from "./BookingModal";

type Variant = "primary" | "outline" | "dark" | "outline-dark";

const variantClass: Record<Variant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  dark: "btn-dark",
  "outline-dark": "btn-outline-dark",
};

export function BookCTA({
  variant = "primary",
  unstyled = false,
  className,
  children,
}: {
  variant?: Variant;
  /** Skip the btn-* base class — for nav links and other custom styling. */
  unstyled?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const { openBooking } = useBookingModal();
  return (
    <button
      type="button"
      onClick={openBooking}
      className={clsx(!unstyled && variantClass[variant], className)}
    >
      {children}
    </button>
  );
}
