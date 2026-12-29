import { NUMBERS } from "../content";

const CHART_WIDTH = 640;
const CHART_HEIGHT = 296;
const X0 = 16;
const MAX_WIDTH = 608;
const BAR_HEIGHT = 72;
const BAR_GAP = 24;
const TOP = 16;

export function Numbers() {
  const maxTotal = Math.max(...NUMBERS.bars.map((bar) => bar.total));

  return (
    <section aria-labelledby="numbers-heading" className="bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2 id="numbers-heading" className="section-heading max-w-[22ch]">
          {NUMBERS.heading}
        </h2>

        <div className="mt-10 max-w-4xl">
          <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-[12px] font-bold uppercase tracking-[0.09em] text-asphalt/75">
            <span>{NUMBERS.legendLeft}</span>
            <span>{NUMBERS.legendRight}</span>
          </div>

          <svg
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            role="img"
            aria-label={NUMBERS.chartTitle}
            className="block h-auto w-full"
          >
            {NUMBERS.bars.map((bar, index) => {
              const y = TOP + index * (BAR_HEIGHT + BAR_GAP);
              const width = (bar.exposed / maxTotal) * MAX_WIDTH;

              return (
                <g key={bar.questions}>
                  {/* Track for the full 35 */}
                  <rect
                    x={X0}
                    y={y}
                    width={MAX_WIDTH}
                    height={BAR_HEIGHT}
                    rx="10"
                    fill="#ECEEEF"
                  />
                  {/* Bar */}
                  <rect
                    x={X0}
                    y={y}
                    width={width}
                    height={BAR_HEIGHT}
                    rx="10"
                    fill="#1B1D1F"
                  />
                  {/* Direct labels on the bar */}
                  <text
                    x={X0 + 20}
                    y={y + 47}
                    fontFamily="'Overpass', sans-serif"
                    fontSize="28"
                    fontWeight="800"
                    fill="#FFFFFF"
                  >
                    {NUMBERS.barLeft(bar.questions)}
                  </text>
                  <text
                    x={X0 + width - 20}
                    y={y + 47}
                    textAnchor="end"
                    fontFamily="'Overpass', sans-serif"
                    fontSize="28"
                    fontWeight="800"
                    fill="#FFFFFF"
                  >
                    {NUMBERS.barRight(bar.exposed, bar.total)}
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="mt-6 max-w-[70ch] text-[17px] leading-relaxed text-asphalt/90">
            {NUMBERS.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
