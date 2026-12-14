// The funniest one-line excuse for being late: a cat, a set of keys,
// and a negotiation nobody wins quickly. Believable because every cat
// owner has lived it; funny because the cat clearly thinks she is in charge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Sorry I'm late — my cat sat on my keys like she pays rent, and negotiations took longer than expected.";

if (!line.trim()) {
  throw new Error("entry line must be non-empty");
}
if (line.length > 140) {
  throw new Error(`entry line must be at most 140 characters, got ${line.length}`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
