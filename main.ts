// Standup Alibi Sprint: writes a single original one-line excuse for
// missing the morning standup (one sentence, at most 180 characters,
// per this competition's gate) to entry.txt.
// The line is a fixed string: no randomness, no network, no clock, so
// the program is fully deterministic and writes byte-identical output
// on every run. The output directory comes from MAKEFUN_OUTPUT_DIR,
// falling back to a local out/ directory for manual runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, under the 180-character cap.
// Setup names the excuse plainly (missed standup); the twist lands at
// the very end and still sounds like something a person would really
// say: the speaker never left yesterday's standup, it just got renamed
// "quick sync", so the absence proves attendance, not avoidance.
const LINE =
  "I missed standup because I'm still in yesterday's; it never ended, it just got renamed 'quick sync' and now I live there.";

// The gate rejects anything over 180 characters (or empty), so check
// the line before writing and fail loudly instead of producing an
// invalid entry.
function checkLine(line: string): void {
  if (line.length > 180 || line.trim().length === 0) {
    throw new Error(`entry length ${line.length} is outside 1..180 characters`);
  }
}

checkLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "out");
mkdirSync(outDir, { recursive: true });
// Write the line exactly, with no trailing newline, so the file holds
// precisely the one sentence the judge reads.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
