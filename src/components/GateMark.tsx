// Small barrier mark used in the header wordmark and the favicon design.
export function GateMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="64" height="64" rx="14" fill="#FFC800" />
      <rect x="14" y="52" width="36" height="6" rx="3" fill="#1B1D1F" />
      <rect x="17" y="27" width="12" height="28" rx="4" fill="#1B1D1F" />
      <g transform="rotate(-32 23 32)">
        <rect x="23" y="26" width="34" height="11" rx="5.5" fill="#1B1D1F" />
        <rect x="34" y="26" width="5" height="11" fill="#FFC800" />
        <rect x="45" y="26" width="5" height="11" fill="#FFC800" />
      </g>
      <circle cx="23" cy="32" r="5.5" fill="#FFC800" stroke="#1B1D1F" strokeWidth="3" />
    </svg>
  );
}
