import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LATE_LINE =
  "The lift stopped between floors and held a staff meeting without me \u2014 I only got out once it reached a decision.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (LATE_LINE.length < 1 || LATE_LINE.length > 140) {
  throw new Error(`Late line must be 1-140 characters, got ${LATE_LINE.length}`);
}

mkdirSync(outDir, { recursive: true });

const target = join(outDir, "entry.txt");
writeFileSync(target, LATE_LINE, "utf8");

try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the written content is what matters.
}
