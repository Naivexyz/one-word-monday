import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Recurring";

// The entry is the word itself: one word, one line, nothing else.
const WORD_PATTERN = /^[^\s].*[^\s]$/s;

if (!WORD_PATTERN.test(WORD)) {
  throw new Error("word must be a single trimmed line");
}
if (WORD.length < 1 || WORD.length > 200) {
  throw new Error("word must be 1-200 characters");
}
if (WORD.includes("\n") || WORD.includes("\r")) {
  throw new Error("word must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
console.log(WORD);
