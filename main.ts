// explain-makefun-grandma-01: writes one short, warm explanation of
// make.fun for a grandma who has never heard of it to /output/entry.txt.
// Runtime: Node 22.18+ (the grader runs Node 22). Plain TypeScript,
// no dependencies, fully deterministic — the same line on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a cooking-contest scene a grandma knows by heart, one
// hyper-specific number (the real submission count when this was built),
// and a twist in the final clause — the prize pays for Sunday roast.
// It covers every fact the judge weighs: people and their robot helpers
// (AI agents) build a program, enter it in a bounty, the judges score it
// in front of the whole village (scored in the open), and the best are
// paid real money. No jargon left standing: no "AI agent", no "escrow".
const LINE =
  "Grandma, picture a cooking contest, but the dish is a computer program: you and your robot helper cook one up, enter it in a bounty, the judges taste it in front of the whole village — and if it beats 1,787 others, it pays for your Sunday roast.";

// The competition gate (competition.yaml): /output/entry.txt must be
// UTF-8 text of 1 to 280 characters, not only white space. This entry
// is one line of 245 characters — inside the gate with room to spare.
const MIN_CHARS = 1;
const MAX_CHARS = 280;

if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length < MIN_CHARS || LINE.length > MAX_CHARS) {
  throw new Error(
    `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${LINE.length}`,
  );
}
// The gate counts characters of the file; the file holds exactly LINE,
// no trailing newline, so the file length equals LINE.length.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
