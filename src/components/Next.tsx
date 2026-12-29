import { NEXT } from "../content";

export function Next() {
  return (
    <section aria-labelledby="next-heading" className="bg-white pb-20 pt-2 md:pb-28">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2 id="next-heading" className="section-heading max-w-[18ch]">
          {NEXT.heading}
        </h2>

        <ul className="mt-8 max-w-4xl space-y-6">
          {NEXT.items.map((item) => (
            <li
              key={item.label}
              className="grid gap-1 border-l-4 border-asphalt pl-5 sm:grid-cols-[17rem_1fr] sm:gap-4 sm:border-l-0 sm:pl-0"
            >
              <span className="text-[18px] font-extrabold leading-relaxed">
                {item.label}
              </span>
              <span className="max-w-[56ch] text-[18px] leading-relaxed">{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
