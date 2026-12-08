// Your Houseplant's One-Line Review of You — make.fun entry (program/v1).
// Writes the review the houseplant would give its caretaker, in the plant's
// own voice: honest about the watering, the light, and the neglect.
// Deterministic: no input, no network, no randomness — one fixed line.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The review, exactly as the plant would write it. 1–199 characters.
const REVIEW =
  "Two stars. Watered like a rumor, parked in a sunless corner, then blamed when I dropped a leaf. I'd leave, but — plot twist — I have no legs.";

const outDir = "/output";
const outFile = `${outDir}/entry.txt`;

if (REVIEW.length < 1 || REVIEW.length > 199 || !REVIEW.trim()) {
  throw new Error(`review must be 1-199 non-blank chars, got ${REVIEW.length}`);
}

mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, REVIEW, "utf8");
