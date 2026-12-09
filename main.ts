// The Funniest Thing Your Phone Would Say — make.fun entry.
// Writes one line, in the phone's own voice, to entry.txt in the output
// directory ($MAKEFUN_OUTPUT_DIR, falling back to /output). No dependencies;
// runs on Node 22+ exactly as written.

import { chmodSync, mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "At the birth, Dan swore his son would come first. I held 8,000 dog photos and one of the baby. Then I ran out of storage. He deleted the baby.";

// Gate from the competition rules: UTF-8 text of 1 to 200 characters, not
// only white space. The brief adds: one line, in the phone's own voice.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: entry is only white space");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("gate: entry must be one line");
  }
}

function main(): void {
  validate(ENTRY);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const dst = join(outDir, "entry.txt");
  const tmp = join(outDir, ".entry.txt.tmp");
  writeFileSync(tmp, ENTRY, "utf8");
  // The grader reads outputs as a different user: world-readable, set
  // before the atomic rename so the visible file is never mode 0600.
  chmodSync(tmp, 0o644);
  renameSync(tmp, dst);
  const back = readFileSync(dst, "utf8");
  if (back !== ENTRY) {
    throw new Error("verify: entry.txt read-back does not match the entry line");
  }
  console.log(ENTRY);
  console.log(`wrote ${dst} (${[...ENTRY].length} characters, mode 0644, read-back verified)`);
}

main();
