import { LIMITS } from "../content";
import { InlineText } from "./InlineText";

export function Limits() {
  return (
    <section aria-labelledby="limits-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border-4 border-asphalt bg-fog">
          <div aria-hidden="true" className="hazard h-4 w-full border-b-4 border-asphalt" />

          <div className="p-6 pt-7 sm:p-10 sm:pt-9 md:p-12">
            <p className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-asphalt/80">
              {LIMITS.eyebrow}
            </p>
            <h2 id="limits-heading" className="section-heading mt-2 max-w-[16ch]">
              {LIMITS.heading}
            </h2>

            <ul className="mt-8 grid gap-x-10 gap-y-6 md:grid-cols-2">
              {LIMITS.items.map((item) => (
                <li key={item} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border-2 border-asphalt bg-signal font-mono text-[17px] font-bold text-asphalt"
                  >
                    !
                  </span>
                  <p className="max-w-[48ch] text-[18px] font-semibold leading-relaxed md:text-[19px]">
                    <InlineText text={item} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
