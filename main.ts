// Describe Your Cat in One Line
// Writes a single line — one cat, three crimes on a timetable, and the
// vet's verdict — to /output/entry.txt. The line is a fixed string: the
// entry is the line itself, so the program is deterministic by
// construction — same output every run.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My cat wakes me at 4 a.m. by sitting on my face, steals my chair by 9, and has killed three basil plants — the vet has him listed as a repeat offender.";

// The bounty gate allows 1-200 characters. Validate the line structurally
// before touching the filesystem, so a bad string can never produce a
// bad entry: length in range, no line breaks, no stray leading/trailing
// whitespace.
function validateLine(line) {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line, no line breaks allowed");
  }
  if (line !== line.trim()) {
    throw new Error("line must not start or end with whitespace");
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Round-trip check: what landed on disk must be byte-identical to the
// validated line. A silent write failure or encoding surprise must fail
// loudly here, never reach the gate as a corrupt entry.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt on disk does not match the validated line");
}
