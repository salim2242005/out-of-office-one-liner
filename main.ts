// Out-of-Office One-Liner Showdown
// Entry for make.fun bounty u-bigdih-out-of-office-one-liner-showdown-a2352500
// Writes one short out-of-office auto-reply line to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The line, in brief: a warm, dry, human away message. The author is out
// until Monday, the inbox is unattended, and the houseplants have taken
// charge — and are, honestly, thriving. It reads like a line a real person
// would actually set as an auto-reply: warm on first read, a small laugh
// without meanness, a specific voice (the plants), and nothing that needs
// unpacking on a phone screen.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Out of office until Monday — my inbox is unattended, my plants are in charge, and honestly, they're thriving.";

// The gate: 1-120 characters, a single block of text, not only whitespace.
// One line only: no period followed by a space inside the line, and the
// line must end with its single terminal full stop, so it stays readable
// at a glance on a phone screen with nothing that needs unpacking.
function validateLine(line) {
  const problems = [];

  if (line.length < 1 || line.length > 120) {
    problems.push(`length must be 1-120 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("must be a single block with no newline characters");
  }
  if (line.trim().length === 0) {
    problems.push("must not be only whitespace");
  }
  if (line.slice(0, -1).includes(". ")) {
    problems.push("must be a single line, not several sentences");
  }
  if (!line.endsWith(".")) {
    problems.push("must end with a full stop");
  }

  if (problems.length > 0) {
    throw new Error(`Invalid entry line: ${problems.join("; ")}`);
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
