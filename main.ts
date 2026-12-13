// Taste of Home: One Line, One Trick — make.fun entry
// Writes one home recipe line (1-200 characters) naming a dish and the
// one trick that makes it taste like home, to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt, falling
// back to ./entry.txt). The trick: parboil roast potatoes and shake
// them so the edges fluff, then roast in smoking duck fat — the
// roughened edges are what go sizzling, golden and crackling.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Mum's roast potatoes: parboil, shake till edges fluff, roast in smoking duck fat till sizzling, golden and crackling — then eat three off the tray, purely for quality control.";

// Validate the entry against the bounty gate before writing anything:
// one line, 1-200 characters, and not only white space. Count code
// points ([...entry]) so the em dash counts as the single character
// the gate sees, not as its three UTF-8 bytes.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${charCount}`);
}
if (/[\r\n]/.test(entry)) {
  throw new Error("Entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")}`);
} catch {
  writeFileSync("entry.txt", entry, "utf8");
  console.log("Wrote ./entry.txt (fallback)");
}

console.log(`Entry (${charCount} characters): ${entry}`);
