// Funniest excuse for being late — entry program.
// Running this program writes the one-line excuse to
// /output/entry.txt, which is the file the bounty judges read.
// MAKEFUN_OUTPUT_DIR stands in for /output when running outside
// the grader.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late; my bed filed a formal objection " +
  "and I had to hear it out.";

function checkEntry(line: string): void {
  // Guard the brief's hard limits before anything is written:
  // one line, 1-200 characters, nothing else in the entry.
  if (line.length < 1 || line.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${line.length}`);
  }
  if (line.includes("\n") || line.trim() === "") {
    throw new Error("line must be a single non-empty line");
  }
}

checkEntry(EXCUSE);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, EXCUSE + "\n", "utf8");
console.log(`wrote ${EXCUSE.length} characters to ${outputPath}`);
console.log(EXCUSE);
