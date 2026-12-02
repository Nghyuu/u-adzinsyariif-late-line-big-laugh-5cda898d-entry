import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve this file's own location; the program never relies on the
// working directory it happens to be launched from.
const here = dirname(fileURLToPath(import.meta.url));
void here;

const line: string =
  "The traffic light outside my flat got stuck on red, and I wasn't about to start the day by breaking the law.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // The file is already written; a chmod failure must not lose the entry.
}
