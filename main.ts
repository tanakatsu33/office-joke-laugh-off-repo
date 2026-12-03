import * as fs from "node:fs";
import * as path from "node:path";

// Setup: the overachiever's near-perfect review.
const SETUP = "My performance review scored me 'exceeds' in 9 of 10 areas;";
// Twist: the one failing area is the cost of the other nine.
const TWIST =
  "the tenth was showing up to reviews, which I'd skipped 4 times to finish the other nine.";
const ENTRY: string = `${SETUP} ${TWIST}`;

// Spec (program/v1): one line, 1 to 200 characters.
const MAX_CHARS = 200;

function validate(text: string): void {
  const chars = [...text].length; // count code points, not UTF-16 units
  if (chars === 0) throw new Error("entry is empty");
  if (/[\r\n\u0085\u2028\u2029]/.test(text)) throw new Error("entry contains a line break");
  if (chars > MAX_CHARS) throw new Error(`entry too long: ${chars} chars (max ${MAX_CHARS})`);
}

validate(ENTRY);

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
