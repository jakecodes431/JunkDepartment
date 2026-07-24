"use client";

/*
 * Jobber Work Request embed.
 *
 * Jobber's snippet is a <script> that reads `clienthub_id` and `form_url` off
 * its OWN tag, then injects an iframe into the div whose id matches
 * `clienthub_id`. next/script doesn't reliably preserve those non-standard
 * attributes, so the tag is built by hand here.
 *
 * Injection is guarded by a synchronous data attribute on the target div.
 * React StrictMode invokes effects twice in dev, and the script is async, so a
 * "does an iframe exist yet?" check races and yields two stacked forms.
 */

import { useEffect, useState } from "react";
import { AlertTriangle, ExternalLink, Loader2 } from "lucide-react";
import { JOBBER } from "@/lib/constants";

type Load = "loading" | "ready" | "failed";

export function JobberBooking() {
  const [load, setLoad] = useState<Load>("loading");

  useEffect(() => {
    const target = document.getElementById(JOBBER.clienthubId);
    if (!target) return;

    // Stylesheet — once per document.
    if (!document.querySelector(`link[href="${JOBBER.css}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.media = "screen";
      link.href = JOBBER.css;
      document.head.appendChild(link);
    }

    let observer: MutationObserver | undefined;
    let timeout: number | undefined;

    const watch = () => {
      observer = new MutationObserver(() => {
        if (target.querySelector("iframe")) {
          setLoad("ready");
          observer?.disconnect();
        }
      });
      observer.observe(target, { childList: true, subtree: true });
      // Nothing after 12s means blocked or offline — offer the direct link.
      timeout = window.setTimeout(
        () => setLoad((s) => (s === "ready" ? s : "failed")),
        12_000
      );
    };

    // Already injected (StrictMode re-run, or client-side nav back).
    if (target.dataset.jobberInit === "1") {
      if (target.querySelector("iframe")) setLoad("ready");
      else watch();
      return () => {
        observer?.disconnect();
        if (timeout) window.clearTimeout(timeout);
      };
    }
    target.dataset.jobberInit = "1";

    watch();

    const script = document.createElement("script");
    script.src = JOBBER.js;
    script.setAttribute("clienthub_id", JOBBER.clienthubId);
    script.setAttribute("form_url", JOBBER.formUrl);
    script.onerror = () => setLoad("failed");
    document.body.appendChild(script);

    return () => {
      observer?.disconnect();
      if (timeout) window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div>
      {load === "loading" && (
        <p className="flex items-center justify-center gap-2.5 py-12 text-jd-slate text-sm">
          <Loader2 size={18} className="animate-spin text-jd-gold-ink" />
          Loading the booking form…
        </p>
      )}

      {load === "failed" && (
        <div
          role="alert"
          className="flex flex-col sm:flex-row items-start gap-4 bg-amber-50 border border-amber-300 text-amber-900 p-5 card-radius"
        >
          <AlertTriangle size={22} className="shrink-0 mt-0.5" aria-hidden />
          <div>
            <p className="font-semibold text-sm">
              The booking form couldn&apos;t load.
            </p>
            <p className="mt-1 text-sm leading-relaxed">
              An ad blocker or a network issue may be blocking it. You can open
              the form directly, or just give us a call.
            </p>
            <a
              href={JOBBER.formUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary mt-4 text-sm"
            >
              Open the Booking Form <ExternalLink size={15} />
            </a>
          </div>
        </div>
      )}

      {/* Jobber injects the iframe here and adds its own classes to this div.
          It must stay className-free: React overwrites className on re-render,
          which would strip `jobber-inline-work-request` and break the layout.
          Sizing for it lives in globals.css instead. */}
      <div id={JOBBER.clienthubId} />
    </div>
  );
}
