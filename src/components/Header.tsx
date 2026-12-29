import { LINKS, NAV_LINKS, UI } from "../content";
import { GateMark } from "./GateMark";

export function Header() {
  return (
    <header
      id="top"
      className="sticky top-0 z-40 border-b-2 border-asphalt bg-white"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3 sm:px-6 md:flex-nowrap md:py-3.5 lg:px-8">
        <a
          href="#top"
          className="order-1 flex items-center gap-2.5 no-underline"
          aria-label="VeriGateX home"
        >
          <GateMark className="h-9 w-9 shrink-0" />
          <span className="text-[25px] font-extrabold leading-none tracking-tight text-asphalt">
            {UI.siteName}
          </span>
        </a>

        <nav aria-label="Main" className="order-3 w-full md:order-2 md:ml-6 md:w-auto">
          <ul className="flex items-center gap-5 text-[16px] font-bold md:gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm py-1 text-asphalt no-underline underline-offset-4 hover:underline hover:decoration-2"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={LINKS.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary btn-sm order-2 ml-auto md:order-3"
        >
          {UI.githubButton}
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
    </header>
  );
}
