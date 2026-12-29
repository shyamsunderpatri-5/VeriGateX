import { HOW } from "../content";
import { Barrier } from "./Barrier";
import { InlineText } from "./InlineText";

export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="scroll-mt-24 border-y-2 border-asphalt bg-fog py-16 md:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2 id="how-heading" className="section-heading max-w-[18ch]">
          {HOW.heading}
        </h2>
        <p className="mt-4 max-w-[58ch] text-[19px] leading-relaxed">{HOW.intro}</p>

        <div className="relative mt-12">
          {/* Desktop: one road across the top, ending at the barrier */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 hidden md:block">
            <svg
              viewBox="0 0 1000 56"
              preserveAspectRatio="none"
              className="block h-14 w-full"
            >
              <rect x="0" y="0" width="1000" height="56" fill="#1B1D1F" />
              <line x1="0" y1="5" x2="1000" y2="5" stroke="#FFFFFF" strokeWidth="3" />
              <line x1="0" y1="51" x2="1000" y2="51" stroke="#FFFFFF" strokeWidth="3" />
              <line
                x1="0"
                y1="28"
                x2="1000"
                y2="28"
                stroke="#FFC800"
                strokeWidth="4"
                strokeDasharray="34 26"
              />
            </svg>
            <Barrier arm="down" className="absolute -top-1 right-0 h-auto w-[76px]" />
          </div>

          <div className="relative md:pr-[92px]">
            {/* Mobile: one road down the left, ending at the barrier */}
            <svg
              aria-hidden="true"
              viewBox="0 0 56 800"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-y-0 left-0 block h-full w-14 md:hidden"
            >
              <rect x="12" y="0" width="32" height="800" fill="#1B1D1F" />
              <line x1="15" y1="0" x2="15" y2="800" stroke="#FFFFFF" strokeWidth="3" />
              <line x1="41" y1="0" x2="41" y2="800" stroke="#FFFFFF" strokeWidth="3" />
              <line
                x1="28"
                y1="0"
                x2="28"
                y2="800"
                stroke="#FFC800"
                strokeWidth="4"
                strokeDasharray="28 24"
              />
            </svg>

            <ol className="relative grid gap-10 md:grid-cols-5 md:gap-5">
              {HOW.steps.map((step) => (
                <li key={step.number} className="relative min-w-0 pl-20 md:pl-0">
                  <span className="relative z-10 mb-5 flex h-14 w-14 items-center justify-center rounded-xl border-[3px] border-asphalt bg-signal text-[26px] font-extrabold leading-none shadow-[3px_3px_0_#1B1D1F] md:mb-6">
                    {step.number}
                  </span>
                  <p className="max-w-[34ch] text-[17px] leading-relaxed md:max-w-none">
                    <strong className="font-extrabold">{step.title}</strong>{" "}
                    <InlineText text={step.text} />
                  </p>
                  {step.note ? (
                    <p className="mt-3 inline-block rounded-md border-2 border-asphalt bg-signal px-3 py-2 text-[14px] font-bold leading-snug">
                      {step.note}
                    </p>
                  ) : null}
                </li>
              ))}
            </ol>

            {/* Mobile: the barrier at the end of the road */}
            <div aria-hidden="true" className="relative mt-4 md:hidden">
              <Barrier arm="down" className="h-auto w-[84px]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
