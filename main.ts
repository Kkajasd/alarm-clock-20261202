// The Alarm Clock's Funniest Excuse — make.fun entry (program/v1, Node 22).
// Writes the alarm clock's one-line excuse to /output/entry.txt.
// Stdlib only: the grading sandbox has no python3 and no network.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke: three-beat escalation (rang / snoozed / rang again), then the
// blame flips from the clock to the owner — the punch lands on the last words.
// First person throughout, so the line is the excuse itself, not a description.
const ENTRY =
  "I rang. You hit snooze. I rang again. Honestly, at this point it is a you problem.";

// Gate: UTF-8 text, 1-100 characters, not only whitespace, single line.
// No trailing newline: the file must hold exactly the line, nothing else.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 100 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-100 characters, got ${chars}`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}

// /output is bind-mounted by the grader: create it if missing, never delete it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
