import clsx from "clsx";

type Props = {
  eyebrow?: string;
  title: string;
  centered?: boolean;
  /** Render light type for placement on a navy / photo background. */
  onDark?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  centered = false,
  onDark = false,
  className,
}: Props) {
  return (
    <div
      className={clsx(
        centered ? "text-center mx-auto" : "text-left",
        "max-w-3xl",
        className
      )}
    >
      {eyebrow && (
        <p
          className={clsx(
            "eyebrow-rule font-display font-semibold uppercase tracking-[0.18em] text-xs sm:text-sm",
            centered && "is-centered",
            onDark ? "text-jd-gold-light" : "text-jd-gold-ink"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={clsx(
          "font-display font-semibold tracking-tight leading-[1.12]",
          "mt-4 text-[clamp(1.75rem,1.1rem+3.2vw,2.8rem)]",
          onDark ? "text-white" : "text-jd-forest"
        )}
      >
        {title}
      </h2>
    </div>
  );
}
