"use client";

/*
 * Rotating hero imagery — a placeholder-with-dignity until the wrapped
 * F-350 render is final. Crossfades through real job photos every 5s.
 * Respects prefers-reduced-motion (stays on the first frame).
 */

import { useEffect, useState } from "react";
import Image from "next/image";
import clsx from "clsx";

const ROTATE_MS = 5000;

export function HeroRotator({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(
      () => setCurrent((v) => (v + 1) % images.length),
      ROTATE_MS
    );
    return () => clearInterval(t);
  }, [images.length]);

  // Only the visible frame and the upcoming one are mounted — phones never
  // download all six photos up front.
  const next = (current + 1) % images.length;

  return (
    <div className="relative aspect-[4/3] rounded-[1.6rem] overflow-hidden">
      {images.map((img, idx) => {
        if (idx !== current && idx !== next) return null;
        return (
          <Image
            key={img.src}
            src={img.src}
            alt={idx === current ? img.alt : ""}
            aria-hidden={idx !== current}
            fill
            priority={idx === 0}
            draggable={false}
            className={clsx(
              "object-cover transition-opacity duration-1000 ease-out",
              idx === current ? "opacity-100 kenburns-active" : "opacity-0"
            )}
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        );
      })}
    </div>
  );
}
