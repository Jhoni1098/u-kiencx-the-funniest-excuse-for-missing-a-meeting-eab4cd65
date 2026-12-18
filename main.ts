// The Funniest Excuse for Missing a Meeting
// One short line, at most 20 words, written to /output/entry.txt.
//
// Drafts considered while picking the line:
// - "Sorry, my calendar reminded me so hard I assumed past me had already handled it."
// - "I joined the wrong call and gave a great presentation to a very confused dentist."
// - "Sorry, I set five alarms, snoozed all five, and woke up very confidently unemployed."
// - "Sorry, my toddler hid my laptop, then hid herself, and I respected the chain of command."
// The sticky-note line won: it is specific, visual, and sounds like
// something a person would actually blurt out to their boss.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

const excuse =
  "Sorry, I wrote it on a sticky note, then proudly threw away the sticky note.";

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

// Gate every hard rule from the brief before anything is written:
// one English sentence, at most 20 words, and a sane length cap.
// Failing loudly here beats silently shipping a disqualified line.
function assertValidExcuse(text: string): void {
  const words = countWords(text);
  if (words > 20) {
    throw new Error(`Excuse has ${words} words, limit is 20`);
  }
  if (text.length > 200) {
    throw new Error(`Excuse has ${text.length} chars, limit is 200`);
  }
  if (text.includes("\n")) {
    throw new Error("Excuse must be a single line");
  }
  const sentenceEndings = text.match(/[.!?]+/g) ?? [];
  if (sentenceEndings.length !== 1 || !text.endsWith(".")) {
    throw new Error("Excuse must be exactly one sentence ending in a period");
  }
}

function main(): void {
  assertValidExcuse(excuse);
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, excuse + "\n", "utf8");
  console.log(excuse);
}

main();
