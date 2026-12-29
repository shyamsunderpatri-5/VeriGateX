import { FOOTER, LINKS } from "../content";

export function Footer() {
  return (
    <footer className="border-t-4 border-asphalt bg-asphalt pb-10 pt-12 text-white md:pb-14 md:pt-16">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-[22ch] text-[28px] font-extrabold leading-[1.1] tracking-tight sm:text-[34px]">
            {FOOTER.prompt}{" "}
            <a
              href={LINKS.issues}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-signal decoration-4 underline-offset-[6px] hover:text-signal focus-visible:outline-white"
            >
              {FOOTER.issueLink}
            </a>
          </p>

          <a
            href={LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-fit items-center gap-2 rounded-lg border-2 border-white/50 px-4 py-2 text-[16px] font-bold text-white no-underline hover:border-signal hover:text-signal focus-visible:outline-white"
          >
            {FOOTER.github}
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4.5 11.5 11.5 4.5" />
              <path d="M6 4.5h5.5V10" />
            </svg>
          </a>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/20 pt-6 text-[15px] text-white/80">
          <span>{FOOTER.licence}</span>
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-signal" />
          <span>{FOOTER.credit}</span>
        </div>
      </div>
    </footer>
  );
}
