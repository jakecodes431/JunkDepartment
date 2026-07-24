"use client";

/*
 * Draggable before/after comparison. Both images are layered; the top
 * (before) layer is clipped at the divider, which follows pointer drags
 * anywhere on the surface. Keyboard accessible via the handle (role=slider,
 * arrow keys). touch-action: pan-y keeps vertical page scroll working on
 * phones while horizontal drags move the divider.
 */

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import clsx from "clsx";
import { ChevronsLeftRight } from "lucide-react";

type Props = {
  beforeSrc: string;
  beforeAlt: string;
  afterSrc: string;
  afterAlt: string;
  className?: string;
  sizes?: string;
};

export function BeforeAfterSlider({
  beforeSrc,
  beforeAlt,
  afterSrc,
  afterAlt,
  className,
  sizes = "(min-width: 1024px) 33vw, 100vw",
}: Props) {
  const [pct, setPct] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  const setFromClientX = useCallback((clientX: number) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r || r.width === 0) return;
    const next = ((clientX - r.left) / r.width) * 100;
    setPct(Math.min(100, Math.max(0, next)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return;
    setFromClientX(e.clientX);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPct((p) => Math.max(0, p - 5));
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setPct((p) => Math.min(100, p + 5));
    }
  };

  return (
    <div
      ref={ref}
      className={clsx(
        "relative overflow-hidden select-none touch-pan-y cursor-ew-resize",
        className
      )}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      {/* Base layer: after */}
      <Image
        src={afterSrc}
        alt={afterAlt}
        fill
        draggable={false}
        className="object-cover pointer-events-none"
        sizes={sizes}
      />
      {/* Top layer: before, clipped at the divider */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 ${100 - pct}% 0 0)` }}
        aria-hidden
      >
        <Image
          src={beforeSrc}
          alt=""
          fill
          draggable={false}
          className="object-cover pointer-events-none"
          sizes={sizes}
        />
      </div>

      {/* Labels */}
      <span className="absolute bottom-2 left-2 rounded-full bg-jd-forest-deep/85 text-white text-[11px] font-display font-semibold px-2.5 py-1 pointer-events-none">
        Before
      </span>
      <span className="absolute bottom-2 right-2 rounded-full bg-jd-gold text-jd-forest-deep text-[11px] font-display font-semibold px-2.5 py-1 pointer-events-none">
        After
      </span>

      {/* Divider line */}
      <div
        className="absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_10px_rgba(0,0,0,0.45)] pointer-events-none"
        style={{ left: `${pct}%` }}
        aria-hidden
      />

      {/* Drag handle (keyboard accessible) */}
      <div
        role="slider"
        tabIndex={0}
        aria-label="Compare before and after"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pct)}
        onKeyDown={onKeyDown}
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full glass-dark-solid text-white flex items-center justify-center cursor-ew-resize focus-visible:outline-3"
        style={{ left: `${pct}%` }}
      >
        <ChevronsLeftRight size={20} aria-hidden />
      </div>
    </div>
  );
}
