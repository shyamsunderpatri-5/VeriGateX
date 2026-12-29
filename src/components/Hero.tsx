import { HERO, LINKS } from "../content";
import { Barrier } from "./Barrier";

export function Hero({ onStart }: { onStart: () => void }) {
  const highlightAt = HERO.headline.indexOf(HERO.highlight);
  const before =
    highlightAt >= 0 ? HERO.headline.slice(0, highlightAt) : HERO.headline;
  const after =
    highlightAt >= 0 ? HERO.headline.slice(highlightAt + HERO.highlight.length) : "";

  return (
    <section className="relative bg-white" aria-labelledby="hero-heading">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 pb-16 pt-10 sm:px-6 md:pt-16 md:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-8">
        <div>
          <h1
            id="hero-heading"
            className="text-balance text-[clamp(2.55rem,7.4vw,4.7rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-asphalt"
          >
            {before}
            <span className="box-decoration-clone bg-signal px-1.5">{HERO.highlight}</span>
            {after}
          </h1>

          <p className="mt-6 max-w-[54ch] text-[19px] leading-relaxed md:text-[20px]">
            {HERO.text}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href="#test" onClick={onStart} className="btn-signal">
              {HERO.primaryCta}
              <span aria-hidden="true" className="text-[20px] leading-none">
                ↓
              </span>
            </a>
            <a
              href={LINKS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              {HERO.secondaryCta}
            </a>
          </div>

          <p className="mt-6 flex items-start gap-2.5 text-[15px] font-semibold text-asphalt/80">
            <span
              aria-hidden="true"
              className="mt-[6px] inline-block h-3 w-3 shrink-0 border-2 border-asphalt bg-signal"
            />
            {HERO.label}
          </p>
        </div>

        <div className="relative">
          <Barrier
            arm="up"
            mode="hero"
            label={HERO.graphicAlt}
            className="mx-auto h-auto w-full max-w-[470px]"
          />
        </div>
      </div>
    </section>
  );
}
