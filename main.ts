// The Robot Vacuum's Funniest Excuse — deterministic one-liner entry.
//
// The program writes exactly one excuse, spoken by a robot vacuum that
// missed a spot, to $OUTPUT_DIR/entry.txt (or /output/entry.txt when
// OUTPUT_DIR is unset). No randomness, no clock, no network, no input:
// the same bytes every run.
//
// The joke works because it is the vacuum speaking in its own voice and
// owning up to the failure, blaming the very things it is built to eat:
// the dust bunny has organised itself, the rug has swallowed the brush,
// and the punchline flips the power dynamic — the dirt, not the vacuum,
// is the one paying rent. Suction, brush, rug, dust bunny: the whole joke
// lives in a vacuum's world, and it lands in a single line with no setup
// the reader has to supply.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I missed that spot because the dust bunny unionised, the rug ate my brush, and frankly, it pays rent now.";

// Gate enforced before writing: UTF-8 text, 1–120 characters, not only
// whitespace, a single line.
if (EXCUSE.length < 1 || EXCUSE.length > 120) {
  throw new Error(`excuse must be 1-120 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  throw new Error("excuse must not be only whitespace");
}
if (EXCUSE.includes("\n")) {
  throw new Error("excuse must be a single line");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
