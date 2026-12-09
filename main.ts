// The funniest thing your phone would say — u-rainaaprilia-19233aef
//
// The phone's confession, in its own voice: it keeps the receipts on
// how often it gets picked up, how often it gets plugged in, and how
// the owner still blames it for the missing hours. The joke lands
// because the number is specific and the blame is backwards.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PHONE_CONFESSION =
  "You check me 214 times a day, charge me twice, and still ask where all your time went.";

// Guard rails from the competition brief: one line of plain UTF-8
// text, between 1 and 200 characters, with no padding spaces.
function validateOneLiner(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} outside 1..200`);
  }
  if (text !== text.trim()) {
    throw new Error("entry has leading or trailing whitespace");
  }
  if (text.split("\n").length !== 1) {
    throw new Error("entry must be exactly one line");
  }
}

function main(): void {
  validateOneLiner(PHONE_CONFESSION);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), PHONE_CONFESSION, "utf8");
}

main();
