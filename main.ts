import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one fortune-cookie sentence for a person living in 2026,
// small enough to keep in a wallet. It is built as an antithesis: the
// day spent answering everything is forgotten, the hour spent fully
// somewhere is not. No screen is named; the counsel still reads true
// when the devices change.
const forgotten = "You will not remember the day you answered everything";
const kept = "you will remember the hour you were fully somewhere.";
const line = `${forgotten}; ${kept}`;

// Gate self-check: only UTF-8 text of 1 to 200 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a fortune
// the gate would refuse.
if (line.length < 1 || line.length > 200 || line.includes("\n") || !line.trim()) {
  throw new Error(`fortune out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
