import { useId } from "react";

export type BarrierArm = "up" | "down" | "idle";

interface BarrierProps {
  // "idle" keeps the arm down and turns both lamps off.
  arm?: BarrierArm;
  // "hero" lifts the arm once on load, then rests in the up position.
  mode?: "static" | "hero";
  className?: string;
  // When a label is given, the graphic is exposed as an image with that label.
  // Without a label it is decorative and hidden from screen readers.
  label?: string;
}

const STRIPES = Array.from({ length: 7 }, (_, index) => 58 + index * 58);

export function Barrier({
  arm = "idle",
  mode = "static",
  className = "",
  label,
}: BarrierProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `boom-clip-${rawId}`;

  const armClass =
    arm === "up" ? "barrier-arm barrier-arm--up" : "barrier-arm barrier-arm--down";
  const allowLit = arm === "up";
  const denyLit = arm === "down";

  const a11yProps = label
    ? ({ role: "img", "aria-label": label } as const)
    : ({ "aria-hidden": true } as const);

  return (
    <svg
      viewBox="0 0 440 360"
      className={`block ${mode === "hero" ? "barrier-hero" : ""} ${className}`}
      focusable="false"
      {...a11yProps}
    >
      <defs>
        <clipPath id={clipId}>
          <rect x="92" y="231" width="312" height="28" rx="14" />
        </clipPath>
      </defs>

      {/* Road */}
      <rect x="0" y="332" width="440" height="28" fill="#1B1D1F" />
      <line
        x1="0"
        y1="347"
        x2="440"
        y2="347"
        stroke="#FFC800"
        strokeWidth="3"
        strokeDasharray="28 20"
      />

      {/* Base and post */}
      <rect x="44" y="318" width="96" height="20" rx="7" fill="#1B1D1F" />
      <rect x="66" y="210" width="52" height="112" rx="9" fill="#1B1D1F" />
      <rect x="77" y="224" width="9" height="84" rx="4.5" fill="#ECEEEF" opacity="0.3" />

      {/* Signal lamps: green for ALLOW, red for DENY */}
      <rect x="79" y="268" width="26" height="44" rx="9" fill="#ECEEEF" />
      <circle cx="92" cy="281" r="6.5" fill={allowLit ? "#0B7A4B" : "#B8BDC1"} />
      <circle cx="92" cy="299" r="6.5" fill={denyLit ? "#C62828" : "#B8BDC1"} />

      {/* Boom arm: yellow with asphalt stripes */}
      <g className={armClass}>
        <g clipPath={`url(#${clipId})`}>
          <rect x="92" y="231" width="312" height="28" fill="#FFC800" />
          {STRIPES.map((x) => (
            <polygon
              key={x}
              points={`${x + 26},231 ${x + 54},231 ${x + 28},259 ${x},259`}
              fill="#1B1D1F"
            />
          ))}
        </g>
        <rect
          x="92"
          y="231"
          width="312"
          height="28"
          rx="14"
          fill="none"
          stroke="#1B1D1F"
          strokeWidth="3"
        />
      </g>

      {/* Pivot hub */}
      <circle cx="92" cy="245" r="16" fill="#FFC800" stroke="#1B1D1F" strokeWidth="4" />
      <circle cx="92" cy="245" r="5" fill="#1B1D1F" />
    </svg>
  );
}
