"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
/*
 * Live service-area map (Leaflet + free CARTO dark tiles — no API key).
 * Draws the green service-area polygon and a glowing marker on each location.
 * Leaflet is loaded from CDN at runtime so it stays out of the static bundle;
 * if it fails to load, a branded city-list fallback renders instead.
 */

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import clsx from "clsx";
import { SERVICE_AREA } from "@/lib/constants";

const LEAFLET_CSS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
const LEAFLET_JS = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";

declare global {
  interface Window {
    L?: any;
    __leafletPromise?: Promise<void>;
  }
}

function loadLeaflet(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject();
  if (window.L) return Promise.resolve();
  if (window.__leafletPromise) return window.__leafletPromise;
  window.__leafletPromise = new Promise<void>((resolve, reject) => {
    if (!document.querySelector(`link[href="${LEAFLET_CSS}"]`)) {
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = LEAFLET_CSS;
      document.head.appendChild(link);
    }
    const s = document.createElement("script");
    s.src = LEAFLET_JS;
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Leaflet failed to load"));
    document.head.appendChild(s);
  });
  return window.__leafletPromise;
}

export function ServiceAreaMap({ portrait = false }: { portrait?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mapRef = useRef<any>(null);
  const [failed, setFailed] = useState(false);

  // Portrait mode renders inside an external glass frame (service-area
  // section), so it drops its own ring/shadow and the inline caption.
  const aspect = portrait
    ? "aspect-[4/5] rounded-[1.6rem]"
    : "aspect-[4/3] sm:aspect-[16/9] card-radius";

  useEffect(() => {
    let cancelled = false;
    const el = ref.current;
    if (!el) return;

    // Leaflet + map tiles are heavy — don't fetch anything until the map
    // is within ~400px of the viewport.
    const init = () =>
      loadLeaflet()
        .then(() => {
        if (cancelled || !ref.current || mapRef.current) return;
        const L = window.L;

        const map = L.map(ref.current, {
          center: [SERVICE_AREA.center.lat, SERVICE_AREA.center.lng],
          zoom: SERVICE_AREA.zoom,
          minZoom: 8,
          maxZoom: 15,
          zoomControl: true,
          scrollWheelZoom: true,
          doubleClickZoom: true,
          touchZoom: true,
          // One-finger drag on touch devices hijacks page scroll — disable
          // it there (two-finger touchZoom still pans/zooms fine).
          dragging: !L.Browser.mobile,
          attributionControl: false, // credit moves to a subtle caption below
        });
        mapRef.current = map;
        map.zoomControl.setPosition("bottomright");

        L.tileLayer(
          "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
          { subdomains: "abcd", maxZoom: 19 }
        ).addTo(map);

        // Green service-area polygon (glow via .svc-zone in globals.css).
        L.polygon(
          SERVICE_AREA.boundary.map((p) => [p.lat, p.lng]),
          {
            className: "svc-zone",
            color: "#3bd15a",
            weight: 3,
            opacity: 0.95,
            fillColor: "#2a6040",
            fillOpacity: 0.28,
          }
        ).addTo(map);

        // Modern glowing marker per location (pulse + hover via globals.css).
        const dot = L.divIcon({
          className: "map-pin",
          html: '<span class="map-dot"></span>',
          iconSize: [18, 18],
          iconAnchor: [9, 9],
        });

        SERVICE_AREA.cities.forEach((c) => {
          L.marker([c.lat, c.lng], { icon: dot, riseOnHover: true })
            .addTo(map)
            .bindTooltip(`${c.name}, IL`, {
              direction: "top",
              offset: [0, -10],
              className: "svc-tip",
            });
        });

        // Leaflet needs a size recalc once the container has painted.
        setTimeout(() => map.invalidateSize(), 0);
      })
      .catch(() => !cancelled && setFailed(true));

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          init();
        }
      },
      { rootMargin: "400px" }
    );
    io.observe(el);

    return () => {
      cancelled = true;
      io.disconnect();
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  if (failed) {
    return (
      <div className={clsx("w-full overflow-hidden bg-jd-cream border border-jd-line flex items-center justify-center px-6", aspect)}>
        <div className="text-center">
          <MapPin size={40} className="mx-auto text-jd-gold-ink" strokeWidth={1.5} aria-hidden />
          <p className="mt-3 font-display font-semibold text-jd-forest text-lg tracking-tight">
            Map unavailable
          </p>
          <ul className="mt-4 flex flex-wrap justify-center gap-2 max-w-md">
            {SERVICE_AREA.cities.map((c) => (
              <li
                key={c.name}
                className="border border-jd-line bg-white text-jd-forest text-xs font-medium px-3 py-1 rounded-full"
              >
                {c.name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  return (
    <div className="group">
      <div
        ref={ref}
        className={clsx(
          "w-full overflow-hidden bg-jd-cream z-0",
          aspect,
          !portrait &&
            "ring-1 ring-jd-line card-shadow transition-shadow duration-300 group-hover:ring-jd-gold/40"
        )}
        role="img"
        aria-label="Live map of the Junk Dept. service area across Fox Valley, Illinois"
      />
      {!portrait && (
        <p className="mt-2 text-right text-[10px] text-jd-steel">
          Map data © OpenStreetMap contributors, © CARTO
        </p>
      )}
    </div>
  );
}
