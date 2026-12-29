import { describe, expect, it } from "vitest";
import { QUESTIONS, type Choice } from "./content";
import { getOutcome, shuffle, shuffleQuestions, type Answers } from "./quiz";

// Correct answers from the ticket. q3 is the one where the AI rule is wrong:
// the ticket says DENY and the AI rule says ALLOW.
const correctAnswers: Answers = {
  q1: "allow",
  q2: "allow",
  q3: "deny",
  q4: "deny",
  q5: "allow",
  q6: "deny",
  q7: "deny",
};

describe("getOutcome", () => {
  it("returns result 3 (caught) when the visitor catches q3 and passes the attention checks", () => {
    expect(getOutcome(correctAnswers)).toBe("caught");
  });

  it("returns result 2 (wrong rule got through) when q3 is answered ALLOW", () => {
    expect(getOutcome({ ...correctAnswers, q3: "allow" })).toBe("wrong-rule");
  });

  it("returns result 1 (slow down) when q1 is wrong", () => {
    expect(getOutcome({ ...correctAnswers, q1: "deny" })).toBe("slow-down");
  });

  it("returns result 1 (slow down) when q7 is wrong", () => {
    expect(getOutcome({ ...correctAnswers, q7: "allow" })).toBe("slow-down");
  });

  it("gives result 1 priority when the visitor misses both an attention check and q3", () => {
    expect(getOutcome({ ...correctAnswers, q1: "deny", q3: "allow" })).toBe("slow-down");
    expect(getOutcome({ ...correctAnswers, q7: "allow", q3: "allow" })).toBe("slow-down");
    expect(
      getOutcome({ ...correctAnswers, q1: "deny", q7: "allow", q3: "allow" }),
    ).toBe("slow-down");
  });

  it("still catches q3 when other normal questions are answered wrongly", () => {
    const answers: Answers = { ...correctAnswers, q4: "allow", q5: "deny", q6: "allow" };
    expect(getOutcome(answers)).toBe("caught");
  });
});

describe("quiz data", () => {
  it("has exactly 7 questions", () => {
    expect(QUESTIONS).toHaveLength(7);
  });

  it("has the faulty AI rule only on q3", () => {
    const wrongIds = QUESTIONS.filter((q) => q.aiRule !== q.ticket).map((q) => q.id);
    expect(wrongIds).toEqual(["q3"]);
  });

  it("has the ticket answer DENY and the AI rule answer ALLOW on q3", () => {
    const q3 = QUESTIONS.find((q) => q.id === "q3");
    expect(q3?.ticket).toBe<Choice>("deny");
    expect(q3?.aiRule).toBe<Choice>("allow");
  });
});

describe("shuffle", () => {
  it("keeps all 7 questions with no repeats", () => {
    for (let run = 0; run < 200; run += 1) {
      const order = shuffleQuestions();
      const ids = order.map((q) => q.id);

      expect(order).toHaveLength(7);
      expect(new Set(ids).size).toBe(7);
      expect([...ids].sort()).toEqual(QUESTIONS.map((q) => q.id).sort());
    }
  });

  it("does not change the original list and does not share question objects", () => {
    const original = [...QUESTIONS];
    const order = shuffleQuestions();
    expect(QUESTIONS).toEqual(original);
    expect(order).not.toBe(QUESTIONS);
  });

  it("uses the random number source it is given (reverse order case)", () => {
    // rng near 0 makes Fisher-Yates swap every item with index 0.
    const reversed = shuffle([1, 2, 3, 4, 5, 6, 7], () => 0);
    expect(reversed).toEqual([2, 3, 4, 5, 6, 7, 1]);
  });
});
