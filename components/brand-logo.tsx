import * as React from "react";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Crisp geometric M4M emblem matching the generated Made For Men brand mark:
 * solid crimson winged "M" forms flanking a bold centered "4".
 */
export function M4MMark({ variant = "light", className = "h-7 w-auto" }: BrandMarkProps) {
  const fourColor = variant === "dark" ? "#F2F1EE" : "#141414";
  const cutColor = variant === "dark" ? "#141414" : "#F6F5F1";

  return (
    <svg
      viewBox="0 0 120 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left wing M */}
      <path d="M4 6H54V36L40 42L27 28L18 46L4 50V6Z" fill="#D62839" />
      {/* Right wing M */}
      <path d="M116 6H66V36L80 42L93 28L102 46L116 50V6Z" fill="#D62839" />
      {/* Centered bold 4 */}
      <path
        d="M59 5H74V31H80V40H74V50H60V40H40V32L59 5ZM60 31V19L51 31H60Z"
        fill={fourColor}
        stroke={cutColor}
        strokeWidth="2.5"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

interface BrandLockupProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  compact?: boolean;
}

export function M4MLockup({ variant = "light", showTagline = false, compact = false }: BrandLockupProps) {
  const menColor = variant === "dark" ? "text-[#F2F1EE]" : "text-[#141414]";
  const taglineColor = variant === "dark" ? "text-[#A7A6A1]" : "text-[#6B6A66]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <M4MMark variant={variant} className={compact ? "h-6 w-auto" : "h-8 w-auto"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-bold tracking-[0.06em] uppercase ${
            compact ? "text-[13px]" : "text-[15px]"
          }`}
        >
          <span className="text-[#D62839]">MADE FOR</span>{" "}
          <span className={menColor}>MEN</span>
        </span>
        {showTagline ? (
          <span
            className={`mt-1 font-medium tracking-[0.26em] uppercase ${taglineColor} ${
              compact ? "text-[8px]" : "text-[9px]"
            }`}
          >
            Wear the trend
          </span>
        ) : null}
      </span>
    </span>
  );
}
