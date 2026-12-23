// "Marinate" — the elevator explains, in first person, why it stopped
// between floors. One line, no title, no wrapping quotes, no explanation.
// Pure Node.js stdlib, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const MAX_CHARS = 160;

const line =
  "I stopped between 7 and 8 because the man who mashes 'close door' like it owes him money just got on at 8, and frankly, he can marinate in the lobby.";

if (line.includes("\n")) throw new Error("entry must be a single line");
if (line.length > MAX_CHARS) throw new Error(`entry too long: ${line.length}/${MAX_CHARS}`);
if (/^["“]/.test(line) && /["”]$/.test(line)) throw new Error("entry must not be wrapped in quotes");

mkdirSync(OUT_DIR, { recursive: true });
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, line + "\n", "utf8");
console.log(`wrote ${outPath} (${line.length}/${MAX_CHARS} chars)`);
console.log(line);
