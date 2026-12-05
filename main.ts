// One Line to Your Past Self Before That Trade.
// Writes the entry line to /output/entry.txt
// (or $OUTPUT_DIR/entry.txt for local grader-style runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Don't long 10x BTC at $69,000: you're liquidated at $62,100 within the hour, before it wicks to $61,200 — and rent is due Tuesday.";

// Gate: the entry must be 1-280 UTF-8 characters, not only whitespace.
// Fail loudly instead of writing an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the 1-280 character gate (${LINE.length} chars)`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
