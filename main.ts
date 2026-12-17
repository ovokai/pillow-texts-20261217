// Your Pillow Texts You at Midnight — one short funny line.
// Zero dependencies, deterministic output.
import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "hey, u up? bc i've absorbed ur drool, tears, and 3am overthinking for free, and i'd like to discuss unionizing with the blanket.";

// Gate check: 1-140 characters and must finish with a period.
if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error(`entry line fails gate: ${line.length} chars`);
}

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, line + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`wrote ${outFile} (${line.length} chars)`);
