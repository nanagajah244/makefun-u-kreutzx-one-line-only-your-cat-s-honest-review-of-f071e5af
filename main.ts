// One Line Only: Your Cat's Honest Review of You
// make.fun entry — writes the cat's one-line review of its human to
// /output/entry.txt. Deterministic, no network, no input.
//
// The line (108 chars): a one-star review whose twist is that the human
// lost — he moved the cat off the laptop, the cat moved onto the keyboard,
// and now the human types around the cat. One concrete detail (the
// laptop/keyboard bed), cat's voice throughout, no can-opener material.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. He moved me off his laptop and called it work, so now I sleep on the keyboard. He types around me.";

// The gate requires UTF-8, 1-120 chars, one line, not whitespace-only.
// Fail loudly here rather than shipping an invalid entry.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 120) {
  throw new Error(`entry is ${chars.length} chars, must be 1-120`);
}
if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
