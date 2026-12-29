import { TEST } from "../content";

// The work ticket. It is the source of truth for the 7 questions.
export function TicketCard() {
  return (
    <article aria-labelledby="ticket-title" className="ticket overflow-hidden">
      <div aria-hidden="true" className="h-2.5 w-full border-b-2 border-asphalt bg-signal" />
      <div className="p-5 sm:p-7">
        <h3
          id="ticket-title"
          className="text-balance text-[20px] font-extrabold leading-snug text-asphalt sm:text-[23px]"
        >
          {TEST.ticketTitle}
        </h3>
        <div className="mt-4 border-t-2 border-dashed border-asphalt/35 pt-4">
          <ul className="space-y-2.5">
            {TEST.ticketItems.map((item) => (
              <li key={item} className="flex gap-3 leading-snug">
                <span
                  aria-hidden="true"
                  className="mt-[0.5em] inline-block h-2 w-2 shrink-0 rounded-[2px] bg-asphalt"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
