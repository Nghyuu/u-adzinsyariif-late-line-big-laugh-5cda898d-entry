import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const line = "My phone updated overnight and forgot my alarm \u2014 I spent the morning reminding it who I work for before I could leave.";

mkdirSync(outDir, { recursive: true });

const outPath = path.join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

try {
  chmodSync(outPath, 0o644);
} catch {
  // Best effort: file permissions must not fail the run.
}

void __dirname;
