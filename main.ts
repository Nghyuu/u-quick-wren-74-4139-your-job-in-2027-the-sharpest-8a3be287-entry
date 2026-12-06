// "Your Job in 2027: The Sharpest Line" — entry 2.
//
// One line about what AI does to a trucker's job by 2027. The highway
// miles are the easy part; the dock is where the work actually lives.
// The program writes that single line to $MAKEFUN_OUTPUT_DIR/entry.txt
// and nothing else, with no trailing newline.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line itself: one sentence, 117 characters, no trailing newline.
const LINE =
  "By 2027, AI will drive every highway mile, and the trucker's job is backing into a dock the machine refuses to touch.";

// The output directory comes only from the environment — never a fallback.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir === undefined || outDir === "") {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the directory if needed (never delete it) and write the file.
mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");

// The grader collects the file as another user, so it must be world-readable.
// Only the file is chmodded, never the directory, and a chmod failure
// must not kill a run that already wrote the file.
try {
  chmodSync(outFile, 0o644);
} catch {
  // The file is already written; leave permissions as they are.
}
