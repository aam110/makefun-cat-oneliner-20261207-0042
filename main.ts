// Entry for "Your Cat's Name and Why It's Called That: One Line"
// (make.fun, slug u-jackxyz72-your-cat-s-name-and-why-it-s-called-that-8294ccb0).
//
// The entry is a single line of plain text: the cat's name, and the real
// reason behind it. This program writes that one line to entry.txt in the
// output directory. Nothing else is written; the output is fully
// deterministic: the same line, byte for byte, on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "You said no cats, so we named her No, and three nights later you were sharing your pillow with No.";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than emit an invalid entry if the line ever drifts
// outside the competition gate (1-280 characters, one line, non-blank).
if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n") || !LINE.trim()) {
  throw new Error(`entry line fails the 1-280 char gate (got ${LINE.length} chars)`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
