"use client";

import { useId } from "react";

export function AuraMark({
  size = 40,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const raw = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      role="img"
      aria-label="AURA"
    >
      <defs>
        <filter id={`g-${raw}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id={`r-${raw}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d3c4ff" />
          <stop offset="55%" stopColor="#8b5cff" />
          <stop offset="100%" stopColor="#6d3bff" />
        </linearGradient>
      </defs>
      <g filter={`url(#g-${raw})`}>
        <circle
          cx="50"
          cy="50"
          r="41"
          fill="none"
          stroke={`url(#r-${raw})`}
          strokeWidth="3"
        />
      </g>
      <circle
        cx="50"
        cy="50"
        r="41"
        fill="none"
        stroke="#ece4ff"
        strokeWidth="1"
        opacity="0.55"
      />
      <g
        filter={`url(#g-${raw})`}
        stroke="#ffffff"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      >
        <path d="M33 71 L50 29 L67 71" />
        <path d="M37 61 Q50 73 63 61" />
      </g>
    </svg>
  );
}

export function AuraLogo({
  size = 36,
  withWordmark = true,
  className = "",
}: {
  size?: number;
  withWordmark?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <AuraMark size={size} />
      {withWordmark && (
        <span
          className="display text-starlight"
          style={{
            fontSize: "1.12rem",
            letterSpacing: "0.2em",
            fontWeight: 500,
          }}
        >
          AURA
        </span>
      )}
    </span>
  );
}
