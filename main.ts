// One-Star Reviews of Planet Earth — entry program.
//
// Writes exactly one plain-text line: a one-star review of Planet Earth,
// to <MAKEFUN_OUTPUT_DIR>/entry.txt. Deterministic: every run writes the
// same bytes. Node standard library only; no network, no clock, no reads
// outside the repository.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "One star. Brochure said blue marble, free air, great views. It didn't mention 8 billion roommates or the checkout fee called death.";

// The grader sets MAKEFUN_BOT_DIR (this repo) and MAKEFUN_OUTPUT_DIR
// (where entry.txt goes); both default to the grade-time paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
void botDir;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
