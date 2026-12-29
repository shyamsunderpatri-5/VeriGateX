import { useId } from "react";
import { WHY } from "../content";
import { InlineText } from "./InlineText";

const INK = "#1B1D1F";
const FOG = "#ECEEEF";
const SIGNAL = "#FFC800";
const ALLOW = "#0B7A4B";
const DENY = "#C62828";

const ARM_STRIPES = [0, 1, 2].map((index) => 258 + index * 34);

// One scene: Company A's viewer walks from /files/101 to Company B's /files/102.
// blocked = false: barrier up, the request gets through.
// blocked = true: barrier down, the request stops.
function WhyScene({ blocked, alt }: { blocked: boolean; alt: string }) {
  const rawId = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const clipId = `why-arm-${rawId}`;

  return (
    <svg
      viewBox="0 0 520 380"
      role="img"
      aria-label={alt}
      className="block h-auto w-full"
    >
      {/* Card background */}
      <rect x="0" y="0" width="520" height="380" rx="16" fill={FOG} />

      {/* Address bar with the changed file path */}
      <rect
        x="20"
        y="20"
        width="480"
        height="48"
        rx="10"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.5"
      />
      <text
        x="36"
        y="51"
        fontFamily="'Overpass Mono', monospace"
        fontSize="20"
        fill={INK}
        opacity="0.55"
      >
        /files/101
      </text>
      <line x1="34" y1="44" x2="156" y2="44" stroke={INK} strokeWidth="2.5" opacity="0.55" />
      <text
        x="162"
        y="52"
        fontFamily="'Overpass', sans-serif"
        fontSize="23"
        fontWeight="700"
        fill={INK}
      >
        →
      </text>
      <rect x="192" y="27" width="132" height="34" rx="5" fill={SIGNAL} />
      <text
        x="204"
        y="51"
        fontFamily="'Overpass Mono', monospace"
        fontSize="20"
        fontWeight="700"
        fill={INK}
      >
        /files/102
      </text>

      {/* Request path: user card, then around the barrier, up to the file */}
      <path
        d="M188 146 H204 V282 H420 V214"
        fill="none"
        stroke={INK}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="411,216 429,216 420,195" fill={INK} />

      {/* Company A viewer card */}
      <rect
        x="20"
        y="100"
        width="168"
        height="92"
        rx="12"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.5"
      />
      <circle cx="52" cy="138" r="13" fill={INK} />
      <path d="M36 170 C36 156 68 156 68 170 Z" fill={INK} />
      <text x="82" y="137" fontFamily="'Overpass', sans-serif" fontSize="18" fontWeight="700" fill={INK}>
        Company A
      </text>
      <text x="82" y="159" fontFamily="'Overpass', sans-serif" fontSize="16" fill={INK}>
        Viewer
      </text>

      {/* Company B file card */}
      <rect
        x="332"
        y="100"
        width="168"
        height="92"
        rx="12"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path
        d="M346 130 h10 l4 5 h14 v18 h-28 z"
        fill={SIGNAL}
        stroke={INK}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <text x="382" y="140" fontFamily="'Overpass', sans-serif" fontSize="18" fontWeight="700" fill={INK}>
        Company B
      </text>
      <text
        x="382"
        y="162"
        fontFamily="'Overpass Mono', monospace"
        fontSize="15"
        fill={INK}
      >
        /files/102
      </text>

      {/* Barrier: post and base */}
      <rect x="247" y="244" width="26" height="104" rx="6" fill={INK} />
      <rect x="232" y="338" width="56" height="14" rx="6" fill={INK} />

      {/* Barrier arm */}
      <g transform={blocked ? "rotate(0 260 282)" : "rotate(-40 260 282)"}>
        <defs>
          <clipPath id={clipId}>
            <rect x="260" y="272" width="100" height="20" rx="10" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect x="260" y="272" width="100" height="20" fill={SIGNAL} />
          {ARM_STRIPES.map((x) => (
            <polygon
              key={x}
              points={`${x + 14},272 ${x + 28},272 ${x + 14},292 ${x},292`}
              fill={INK}
            />
          ))}
        </g>
        <rect
          x="260"
          y="272"
          width="100"
          height="20"
          rx="10"
          fill="none"
          stroke={INK}
          strokeWidth="3"
        />
      </g>
      <circle cx="260" cy="282" r="12" fill={SIGNAL} stroke={INK} strokeWidth="3.5" />
      <circle cx="260" cy="282" r="4" fill={INK} />

      {blocked ? (
        <>
          {/* Stop mark where the barrier blocks the path */}
          <circle cx="310" cy="282" r="18" fill={DENY} stroke="#FFFFFF" strokeWidth="3" />
          <path
            d="M303 275 l14 14 M317 275 l-14 14"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
          />
          {/* Red X on the file card */}
          <circle cx="500" cy="100" r="16" fill={DENY} stroke="#FFFFFF" strokeWidth="3" />
          <path
            d="M494 94 l12 12 M506 94 l-12 12"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </>
      ) : (
        <>
          {/* Green check on the file card */}
          <circle cx="500" cy="100" r="16" fill={ALLOW} stroke="#FFFFFF" strokeWidth="3" />
          <path
            d="M493 100 l5 5 l9 -11"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
    </svg>
  );
}

export function WhyItMatters() {
  return (
    <section aria-labelledby="why-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2 id="why-heading" className="section-heading max-w-[18ch]">
          {WHY.heading}
        </h2>
        <p className="mt-4 max-w-[62ch] text-[19px] leading-relaxed">
          <InlineText text={WHY.intro} />
        </p>

        <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-6 lg:gap-8">
          {WHY.panels.map((panel, index) => (
            <figure key={panel.id} className="m-0 flex flex-col">
              <WhyScene blocked={index === 1} alt={panel.alt} />
              <figcaption className="mt-5">
                <p className="flex items-center gap-2.5 text-[13px] font-bold uppercase tracking-[0.09em] text-asphalt/75">
                  <span
                    aria-hidden="true"
                    className={`inline-block h-3.5 w-3.5 border-2 border-asphalt ${
                      index === 0 ? "bg-signal" : "bg-asphalt"
                    }`}
                  />
                  {panel.label}
                </p>
                <p className="mt-1.5 max-w-[36ch] text-[22px] font-extrabold leading-snug sm:text-[24px]">
                  {panel.line}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
