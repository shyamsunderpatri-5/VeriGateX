import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { INSTALL, LINKS, UI, type Platform } from "../content";
import { copyText } from "../clipboard";

function CopyIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M13 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    </svg>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  const [state, setState] = useState<"idle" | "copied" | "error">("idle");
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const handleCopy = async () => {
    try {
      await copyText(code);
      setState("copied");
    } catch {
      setState("error");
    }
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 2000);
  };

  const buttonLabel =
    state === "copied" ? UI.copied : state === "error" ? UI.copyFailed : UI.copy;

  return (
    <div className="overflow-hidden rounded-lg border-2 border-asphalt">
      <div className="flex items-center justify-between gap-3 border-b-2 border-asphalt bg-asphalt px-3 py-2 pl-4 text-white">
        <span className="font-mono text-[12px] font-bold uppercase tracking-[0.12em] text-white/75">
          {label}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-md border-2 border-white/50 px-3.5 py-1.5 text-[14px] font-bold text-white hover:bg-white/10 focus-visible:outline-white"
        >
          <CopyIcon />
          {buttonLabel}
        </button>
      </div>
      <pre
        tabIndex={0}
        className="code-scroll p-4 font-mono text-[14px] leading-[1.75] text-asphalt focus-visible:outline-offset-[-4px] sm:text-[15px]"
      >
        <code>{code}</code>
      </pre>
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Copied to clipboard." : state === "error" ? "Copy failed." : ""}
      </span>
    </div>
  );
}

export function Install() {
  const [platform, setPlatform] = useState<Platform>("mac");
  const tabRefs = useRef<Record<Platform, HTMLButtonElement | null>>({
    mac: null,
    windows: null,
  });

  const handleTabKey = (event: KeyboardEvent<HTMLButtonElement>, current: Platform) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const next: Platform = current === "mac" ? "windows" : "mac";
    setPlatform(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="install" aria-labelledby="install-heading"       className="scroll-mt-24 bg-white py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <h2 id="install-heading" className="section-heading max-w-[18ch]">
          {INSTALL.heading}
        </h2>
        <p className="mt-4 max-w-[58ch] text-[19px] leading-relaxed">{INSTALL.intro}</p>

        <div
          role="tablist"
          aria-label="Choose your system"
          className="mt-8 inline-flex flex-wrap gap-1.5 rounded-xl border-2 border-asphalt bg-white p-1.5"
        >
          {INSTALL.tabs.map((tab) => {
            const selected = platform === tab.id;
            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                id={`install-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="install-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setPlatform(tab.id)}
                onKeyDown={(event) => handleTabKey(event, tab.id)}
                className={`min-h-[46px] rounded-lg px-4 py-2 text-[16px] font-bold transition-colors ${
                  selected
                    ? "bg-asphalt text-white"
                    : "bg-white text-asphalt hover:bg-fog"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          id="install-panel"
          role="tabpanel"
          aria-labelledby={`install-tab-${platform}`}
          className="mt-8 max-w-4xl space-y-6"
        >
          {/* Question picker */}
          <div className="rounded-xl border-2 border-asphalt bg-white p-5 shadow-[7px_7px_0_#1B1D1F] sm:p-7">
            <h3 className="text-[22px] font-extrabold leading-snug sm:text-[25px]">
              {INSTALL.picker.title}
            </h3>
            <p className="mt-1 max-w-[58ch] text-[17px] font-semibold">
              {INSTALL.picker.text}
            </p>

            <div className="mt-5">
              <CodeBlock
                label={INSTALL.codeLabels[platform]}
                code={INSTALL.picker.commands[platform]}
              />
            </div>

            <p className="mt-5 text-[17px] font-bold">{INSTALL.picker.outputTitle}</p>
            <div className="mt-2">
              <CodeBlock
                label={INSTALL.codeLabels.output}
                code={INSTALL.picker.output}
              />
            </div>
          </div>

          {/* Full check */}
          <div className="rounded-xl border-2 border-asphalt bg-white p-5 shadow-[7px_7px_0_#1B1D1F] sm:p-7">
            <h3 className="text-[22px] font-extrabold leading-snug sm:text-[25px]">
              {INSTALL.full.title}
            </h3>
            <p className="mt-1 max-w-[58ch] text-[17px] font-semibold">
              {INSTALL.full.textBefore}
              <a
                href={LINKS.dafny}
                target="_blank"
                rel="noopener noreferrer"
                className="font-extrabold text-asphalt underline decoration-2 underline-offset-2 hover:decoration-4"
              >
                {INSTALL.full.linkLabel}
              </a>
              {INSTALL.full.textAfter}
            </p>

            {platform === "windows" ? (
              <p className="mt-3 inline-flex items-center gap-2 rounded-md border-2 border-asphalt bg-signal px-3 py-1.5 text-[14px] font-extrabold uppercase tracking-wide">
                <span aria-hidden="true" className="font-mono">
                  !
                </span>
                {INSTALL.full.windowsNote}
              </p>
            ) : null}

            <div className="mt-5">
              <CodeBlock
                label={INSTALL.codeLabels[platform]}
                code={INSTALL.full.commands[platform]}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
