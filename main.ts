import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the washing machine names the owner's specific weekly habit.
const setup = "You stuff coins and receipts in that left gym sock every week, ";
// Turn: the "excuse" reframes the missing sock as a fee it collected.
const turn = "so I kept it as payment — ";
// Punchline: standalone closing clause, spin-cycle / tipping wordplay.
const punchline = "the spin cycle tips nobody.";

const entry = setup + turn + punchline;

const MAX_CHARACTERS = 160;

function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  // Count Unicode code points rather than UTF-16 code units.
  const characterCount = Array.from(text).length;
  if (characterCount < 1 || characterCount > MAX_CHARACTERS) {
    throw new Error(`Entry must contain 1 to ${MAX_CHARACTERS} characters (got ${characterCount}).`);
  }
  if (/[\r\n\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be a single line.");
  }
}

function writeEntry(outputDir: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

validateEntry(entry);
writeEntry(process.env.MAKEFUN_OUTPUT_DIR || "/output", entry);
