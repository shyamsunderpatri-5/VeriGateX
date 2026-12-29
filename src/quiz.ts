import {
  CHOICE_LABEL,
  QUESTIONS,
  RESULTS,
  SHARE,
  type Choice,
  type OutcomeKey,
  type Question,
  type QuestionId,
} from "./content";

export type Answers = Record<string, Choice>;

// Shuffle a copy of the list with Fisher-Yates. The input list is never changed.
export function shuffle<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// New question order for one run of the test.
export function shuffleQuestions(rng: () => number = Math.random): Question[] {
  return shuffle(QUESTIONS, rng);
}

export function isCorrect(question: Question, answer: Choice | undefined): boolean {
  return answer === question.ticket;
}

// Pick the result. The order matters: use the first rule that fits.
export function getOutcome(answers: Answers): OutcomeKey {
  const q1 = QUESTIONS.find((q) => q.id === "q1");
  const q3 = QUESTIONS.find((q) => q.id === "q3");
  const q7 = QUESTIONS.find((q) => q.id === "q7");

  if (!q1 || !q3 || !q7) {
    throw new Error("Quiz data is missing a required question.");
  }

  // 1. A missed attention check (q1 or q7) always wins.
  if (!isCorrect(q1, answers.q1) || !isCorrect(q7, answers.q7)) {
    return "slow-down";
  }

  // 2. The visitor said ALLOW to the hidden mistake (q3).
  if (answers.q3 === "allow") {
    return "wrong-rule";
  }

  // 3. The visitor said DENY to q3, as the ticket asks.
  return "caught";
}

export function getShareText(outcome: OutcomeKey): string {
  return RESULTS[outcome].shareKey === "caught" ? SHARE.caught : SHARE.other;
}

export function getXShareUrl(outcome: OutcomeKey, pageUrl: string): string {
  const text = encodeURIComponent(getShareText(outcome));
  const url = encodeURIComponent(pageUrl);
  return `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
}

export function getLinkedInShareUrl(pageUrl: string): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`;
}

// Plain-text copy of the result, used by the "Copy result" button.
export function buildResultText(
  outcome: OutcomeKey,
  answers: Answers,
  pageUrl: string,
): string {
  const result = RESULTS[outcome];
  const lines: string[] = [`VeriGateX test: ${result.lead} ${result.body}`, ""];

  for (const question of QUESTIONS) {
    const id: QuestionId = question.id;
    const answer = answers[id];
    const you = answer ? CHOICE_LABEL[answer] : "-";
    lines.push(
      `${question.id.slice(1)}. ${question.text} You: ${you}. Ticket: ${CHOICE_LABEL[question.ticket]}. AI rule: ${CHOICE_LABEL[question.aiRule]}.`,
    );
  }

  lines.push("", `${getShareText(outcome)} ${pageUrl}`);
  return lines.join("\n");
}
