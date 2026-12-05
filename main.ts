import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One line about what AI does to a teacher's job by 2027.
// The grading goes to the machine; the human part left over is
// standing in front of the parents and defending the mark it gave.
const line =
  "By 2027, AI will grade every essay in seconds, and the teacher's job is explaining to the parents why the machine gave their child a C.";

if (line.length < 1 || line.length > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${line.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // The file is written; a chmod failure must not fail the run.
}
