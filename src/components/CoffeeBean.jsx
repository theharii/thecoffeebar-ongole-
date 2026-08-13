import { useId } from "react";

/**
 * Coffee bean SVG. `className` controls size/placement.
 * Dark caramel gradient body + lighter S-curve crease.
 */
export default function CoffeeBean({ className = "" }) {
  const gid = useId();
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c8925a" />
          <stop offset="55%" stopColor="#8a5a2b" />
          <stop offset="100%" stopColor="#5c3a1a" />
        </linearGradient>
      </defs>
      <path
        d="M32 4 C47 8 56 21 56 32 C56 43 47 56 32 60 C17 56 8 43 8 32 C8 21 17 8 32 4 Z"
        fill={`url(#${gid})`}
      />
      <path
        d="M32 7 C25 19 39 27 32 40 C25 52 33 58 32 58"
        fill="none"
        stroke="rgba(255,255,255,0.30)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
