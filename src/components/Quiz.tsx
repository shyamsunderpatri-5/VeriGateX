import { useCallback, useEffect, useRef, useState } from "react";
import {
  ANSWER_TABLE,
  CHOICE_LABEL,
  QUESTIONS,
  RESULT_ACTIONS,
  RESULT_LABEL,
  RESULTS,
  RULES,
  SITE_URL,
  TEST,
  UI,
  type Choice,
  type OutcomeKey,
  type Question,
} from "../content";
import {
  buildResultText,
  getLinkedInShareUrl,
  getOutcome,
  getXShareUrl,
  shuffleQuestions,
  type Answers,
} from "../quiz";
import { copyText } from "../clipboard";
import { Barrier } from "./Barrier";
import { InlineText } from "./InlineText";
import { TicketCard } from "./TicketCard";

type Phase = "idle" | "asking" | "done";
type CopyState = "idle" | "copied" | "error";

function ChoiceChip({ choice }: { choice: Choice }) {
  return (
    <span
      className={`inline-block rounded px-2 py-0.5 font-mono text-[13px] font-bold leading-tight tracking-wide text-white ${
        choice === "allow" ? "bg-allow" : "bg-deny"
      }`}
    >
      {CHOICE_LABEL[choice]}
    </span>
  );
}

function RuleBlock({
  title,
  lines,
  highlightLine,
}: {
  title: string;
  lines: readonly string[];
  highlightLine: string | null;
}) {
  return (
    <figure className="min-w-0 overflow-hidden rounded-lg border-2 border-asphalt bg-white">
      <figcaption className="flex items-center justify-between gap-3 border-b-2 border-asphalt bg-asphalt px-4 py-2.5 text-white">
        <span className="text-[15px] font-bold">{title}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
          yaml
        </span>
      </figcaption>
      <pre
        tabIndex={0}
        aria-label={`${title} in YAML`}
        className="code-scroll p-3.5 font-mono text-[13px] leading-[1.75] sm:p-4 sm:text-[14px]"
      >
        <code>
          {lines.map((line, index) => {
            const isHighlighted = highlightLine !== null && line === highlightLine;
            return (
              <span
                key={index}
                className={`block whitespace-pre ${
                  isHighlighted ? "-mx-3.5 bg-signal px-3.5 font-bold sm:-mx-4 sm:px-4" : ""
                }`}
              >
                {line}
                {isHighlighted ? (
                  <span className="sr-only"> (the missing line)</span>
                ) : null}
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}

function AnswerTable({ answers }: { answers: Answers }) {
  return (
    <div className="min-w-0">
      <h4 className="text-[21px] font-extrabold leading-snug">{ANSWER_TABLE.heading}</h4>
      <p className="mt-1 text-[15px] font-semibold text-asphalt/80">{ANSWER_TABLE.hint}</p>

      <div className="mt-4 overflow-hidden rounded-lg border-2 border-asphalt">
        <table className="result-table">
          <thead>
            <tr>
              <th scope="col">{ANSWER_TABLE.columns.question}</th>
              <th scope="col">{ANSWER_TABLE.columns.you}</th>
              <th scope="col">{ANSWER_TABLE.columns.ticket}</th>
              <th scope="col">{ANSWER_TABLE.columns.ai}</th>
            </tr>
          </thead>
          <tbody>
            {QUESTIONS.map((question, index) => {
              const given = answers[question.id];
              const differs = given !== question.ticket;
              return (
                <tr key={question.id} className={differs ? "diff" : undefined}>
                  <td data-label={ANSWER_TABLE.columns.question}>
                    <span className="mr-1.5 font-mono font-bold text-asphalt/70">
                      {index + 1}.
                    </span>
                    {question.text}
                  </td>
                  <td data-label={ANSWER_TABLE.columns.you}>
                    <span className="cell-value">
                      {given ? <ChoiceChip choice={given} /> : <span>-</span>}
                      <span
                        className={`text-[13px] font-bold ${
                          differs
                            ? "rounded bg-asphalt px-2 py-0.5 text-white"
                            : "text-asphalt/70"
                        }`}
                      >
                        {differs ? ANSWER_TABLE.differentLabel : ANSWER_TABLE.sameLabel}
                      </span>
                    </span>
                  </td>
                  <td data-label={ANSWER_TABLE.columns.ticket}>
                    <span className="cell-value">
                      <ChoiceChip choice={question.ticket} />
                    </span>
                  </td>
                  <td data-label={ANSWER_TABLE.columns.ai}>
                    <span className="cell-value">
                      <ChoiceChip choice={question.aiRule} />
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function Quiz({ startSignal }: { startSignal: number }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const [order, setOrder] = useState<Question[]>(() => [...QUESTIONS]);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [lastChoice, setLastChoice] = useState<Choice | null>(null);
  const [outcome, setOutcome] = useState<OutcomeKey | null>(null);
  const [ticketOpen, setTicketOpen] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [copyState, setCopyState] = useState<CopyState>("idle");

  const announceTimer = useRef<number | null>(null);
  const lockRef = useRef(false);
  const lockTimer = useRef<number | null>(null);
  const copyTimer = useRef<number | null>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const lastSignal = useRef(startSignal);

  // Screen-reader announcements. Clear first so the same text is read again.
  const announce = useCallback((text: string) => {
    setAnnouncement("");
    if (announceTimer.current) window.clearTimeout(announceTimer.current);
    announceTimer.current = window.setTimeout(() => setAnnouncement(text), 60);
  }, []);

  useEffect(() => {
    return () => {
      if (announceTimer.current) window.clearTimeout(announceTimer.current);
      if (lockTimer.current) window.clearTimeout(lockTimer.current);
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  const start = useCallback(() => {
    const shuffled = shuffleQuestions();
    if (lockTimer.current) window.clearTimeout(lockTimer.current);
    lockRef.current = false;

    setOrder(shuffled);
    setIndex(0);
    setAnswers({});
    setLastChoice(null);
    setOutcome(null);
    setTicketOpen(false);
    setCopyState("idle");
    setPhase("asking");
    announce(`Question 1 of ${shuffled.length}: ${shuffled[0].text}`);
  }, [announce]);

  // The hero button bumps startSignal. That starts a fresh test in one tap.
  useEffect(() => {
    if (startSignal !== lastSignal.current) {
      lastSignal.current = startSignal;
      start();
    }
  }, [startSignal, start]);

  const answer = useCallback(
    (choice: Choice) => {
      if (phase !== "asking" || lockRef.current) return;
      const question = order[index];
      if (!question) return;

      // Short lock stops a double tap from answering the next question.
      lockRef.current = true;
      if (lockTimer.current) window.clearTimeout(lockTimer.current);
      lockTimer.current = window.setTimeout(() => {
        lockRef.current = false;
      }, 240);

      const nextAnswers: Answers = { ...answers, [question.id]: choice };
      setAnswers(nextAnswers);
      setLastChoice(choice);

      const nextIndex = index + 1;
      if (nextIndex >= order.length) {
        const result = getOutcome(nextAnswers);
        setOutcome(result);
        setPhase("done");
        announce(`${RESULTS[result].lead} ${RESULTS[result].body}`);
      } else {
        setIndex(nextIndex);
        announce(
          `Question ${nextIndex + 1} of ${order.length}: ${order[nextIndex].text}`,
        );
      }
    },
    [answers, announce, index, order, phase],
  );

  // Keyboard: A for allow, D for deny.
  useEffect(() => {
    if (phase !== "asking") return;

    const handleKey = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.ctrlKey ||
        event.metaKey ||
        event.altKey
      ) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      if (key === "a") {
        event.preventDefault();
        answer("allow");
      } else if (key === "d") {
        event.preventDefault();
        answer("deny");
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [answer, phase]);

  // Move focus to each new question heading. The live region reads it too.
  useEffect(() => {
    if (phase === "asking" && questionHeadingRef.current) {
      questionHeadingRef.current.focus({ preventScroll: true });
    }
  }, [phase, index]);

  // Move focus to the result heading, and bring it into view.
  useEffect(() => {
    if (phase === "done" && resultHeadingRef.current) {
      resultHeadingRef.current.focus({ preventScroll: false });
    }
  }, [phase]);

  const currentQuestion = order[index];
  const result = outcome ? RESULTS[outcome] : null;

  const handleCopy = async () => {
    if (!outcome) return;
    try {
      await copyText(buildResultText(outcome, answers, SITE_URL));
      setCopyState("copied");
      announce("Result copied to clipboard.");
    } catch {
      setCopyState("error");
      announce("Could not copy the result.");
    }
    if (copyTimer.current) window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
  };

  const copyLabel =
    copyState === "copied"
      ? UI.copied
      : copyState === "error"
        ? UI.copyFailed
        : RESULT_ACTIONS.copyResult;

  return (
    <section
      id="test"
      aria-labelledby="test-heading"
      className="relative scroll-mt-24 border-y-2 border-asphalt bg-signal py-14 md:py-20"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        <div role="status" aria-live="polite" aria-atomic="true" className="sr-only">
          {announcement}
        </div>

        <h2
          id="test-heading"
          className="max-w-[19ch] text-balance text-[clamp(2.1rem,6vw,3.4rem)] font-extrabold leading-[1.02] tracking-tight text-asphalt"
        >
          {TEST.heading}
        </h2>

        {/* Step 1: the ticket */}
        {phase === "idle" && (
          <div className="mt-8 max-w-3xl">
            <TicketCard />
            <p className="mt-8 max-w-[60ch] text-[19px] font-semibold leading-relaxed">
              {TEST.intro}
            </p>
            <button type="button" onClick={start} className="btn-primary mt-6">
              {TEST.start}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}

        {/* Step 2: one question at a time, blind */}
        {phase === "asking" && currentQuestion && (
          <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:items-start lg:gap-8">
            <aside className="min-w-0 lg:sticky lg:top-28">
              <button
                type="button"
                onClick={() => setTicketOpen((open) => !open)}
                aria-expanded={ticketOpen}
                aria-controls="quiz-ticket-panel"
                className="mb-3 inline-flex min-h-[48px] w-full items-center justify-between gap-3 rounded-lg border-2 border-asphalt bg-white px-4 py-2.5 text-left text-[17px] font-bold lg:hidden"
              >
                <span>{ticketOpen ? TEST.hideTicket : TEST.showTicket}</span>
                <span aria-hidden="true" className="font-mono text-2xl leading-none">
                  {ticketOpen ? "−" : "+"}
                </span>
              </button>
              <div
                id="quiz-ticket-panel"
                className={`${ticketOpen ? "block" : "hidden"} lg:block`}
              >
                <TicketCard />
              </div>
            </aside>

            <div className="min-w-0 rounded-xl border-2 border-asphalt bg-white p-5 shadow-[7px_7px_0_#1B1D1F] sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-asphalt/80">
                    {TEST.progressLabel(index + 1, order.length)}
                  </p>
                  <div className="mt-2 flex gap-1.5" aria-hidden="true">
                    {order.map((question, step) => (
                      <span
                        key={question.id}
                        className={`h-2.5 flex-1 rounded-[2px] border border-asphalt ${
                          step <= index ? "bg-asphalt" : "bg-fog"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <Barrier
                  arm={
                    lastChoice === "allow"
                      ? "up"
                      : lastChoice === "deny"
                        ? "down"
                        : "idle"
                  }
                  className="h-auto w-[86px] shrink-0 sm:w-[104px]"
                />
              </div>

              <div key={currentQuestion.id} className="question-enter mt-4">
                <h3
                  ref={questionHeadingRef}
                  tabIndex={-1}
                  className="focus-target text-balance text-[25px] font-extrabold leading-[1.16] sm:text-[31px]"
                >
                  {currentQuestion.text}
                </h3>

                <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">
                  <button
                    type="button"
                    onClick={() => answer("allow")}
                    aria-keyshortcuts="A"
                    className="flex min-h-[100px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-asphalt bg-allow px-3 py-4 text-white transition-colors hover:bg-[#096640] sm:min-h-[116px] sm:flex-row sm:gap-3"
                  >
                    <span className="text-[22px] font-extrabold tracking-wide sm:text-[25px]">
                      {TEST.allow}
                    </span>
                    <kbd
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-white/75 bg-white/10 font-mono text-[15px] font-bold"
                    >
                      {TEST.allowKey}
                    </kbd>
                  </button>

                  <button
                    type="button"
                    onClick={() => answer("deny")}
                    aria-keyshortcuts="D"
                    className="flex min-h-[100px] flex-col items-center justify-center gap-2 rounded-xl border-2 border-asphalt bg-deny px-3 py-4 text-white transition-colors hover:bg-[#a51f1f] sm:min-h-[116px] sm:flex-row sm:gap-3"
                  >
                    <span className="text-[22px] font-extrabold tracking-wide sm:text-[25px]">
                      {TEST.deny}
                    </span>
                    <kbd
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border-2 border-white/75 bg-white/10 font-mono text-[15px] font-bold"
                    >
                      {TEST.denyKey}
                    </kbd>
                  </button>
                </div>

                <div className="mt-4 space-y-1">
                  <p className="text-sm font-semibold text-asphalt/80">
                    {TEST.keyboardHint}
                  </p>
                  <p className="text-sm text-asphalt/75">{TEST.blindNote}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: the result */}
        {phase === "done" && outcome && result && (
          <div className="mt-8 rounded-xl border-2 border-asphalt bg-white p-5 shadow-[7px_7px_0_#1B1D1F] sm:p-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0 max-w-[58ch]">
                <p className="text-[14px] font-bold uppercase tracking-[0.08em] text-asphalt/80">
                  {RESULT_LABEL}
                </p>
                <h3
                  ref={resultHeadingRef}
                  tabIndex={-1}
                  className="focus-target mt-2 scroll-mt-32 text-balance text-[30px] font-extrabold leading-[1.04] sm:text-[40px]"
                >
                  {result.lead}
                </h3>
                <p className="mt-3 text-[19px] leading-relaxed">{result.body}</p>
              </div>
              <Barrier
                arm={outcome === "wrong-rule" ? "up" : "down"}
                label={result.barrierLabel}
                className="h-auto w-[112px] shrink-0 self-start sm:w-[150px]"
              />
            </div>

            {/* Faulty rule and fixed rule, side by side */}
            <div className="mt-8 border-t-2 border-dashed border-asphalt/30 pt-6">
              <div className="grid gap-4 lg:grid-cols-2">
                <RuleBlock
                  title={RULES.faultyTitle}
                  lines={RULES.faulty}
                  highlightLine={null}
                />
                <RuleBlock
                  title={RULES.fixedTitle}
                  lines={RULES.fixed}
                  highlightLine={RULES.highlight}
                />
              </div>
              <p className="mt-3 text-[15px] font-semibold text-asphalt/80">
                {RULES.highlightNote}
              </p>
              <p className="mt-4 max-w-[65ch] text-[18px]">
                <InlineText text={RULES.termNote} />
              </p>
            </div>

            {/* All 7 answers */}
            <div className="mt-8 border-t-2 border-dashed border-asphalt/30 pt-6">
              <AnswerTable answers={answers} />
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button type="button" onClick={start} className="btn-primary">
                {RESULT_ACTIONS.tryAgain}
              </button>
              <a
                href={getXShareUrl(outcome, SITE_URL)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {RESULT_ACTIONS.shareX}
              </a>
              <a
                href={getLinkedInShareUrl(SITE_URL)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                {RESULT_ACTIONS.shareLinkedIn}
              </a>
              <button type="button" onClick={handleCopy} className="btn-secondary">
                {copyLabel}
              </button>
            </div>
          </div>
        )}

        <p className="mt-8 max-w-[68ch] text-[15px] leading-relaxed text-asphalt/80">
          {TEST.note}
        </p>
      </div>
    </section>
  );
}
