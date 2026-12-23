import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: the washing machine names the owner's specific weekly habit.
const setup = "You stuff coins and receipts in that left gym sock every week, ";
// Turn: the "excuse" reframes the missing sock as a fee it collected.
const turn = "so I kept it as payment — ";
// Punchline: standalone closing clause, spin-cycle / tipping wordplay.
const punchline = "the spin cycle tips nobody.";

// The three parts are joined verbatim; their trailing spaces/dash are part of the text.
const entry = setup + turn + punchline;

/** Upper bound on entry length, measured in Unicode code points. */
const MAX_ENTRY_CODE_POINTS = 160;
/** File name the entry is written to inside the output directory. */
const ENTRY_FILE_NAME = "entry.txt";
/** Output directory used when MAKEFUN_OUTPUT_DIR is unset or empty. */
const DEFAULT_OUTPUT_DIR = "/output";

/** Throws if the entry is not a single, non-blank, trimmed line within the length limit. */
function validateEntry(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Entry must not be empty or whitespace-only.");
  }
  if (text !== text.trim()) {
    throw new Error("Entry must not have leading or trailing whitespace.");
  }
  // Covers CR/LF and the Unicode line/paragraph separators.
  if (/[\r\n\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be a single line.");
  }
  // Count code points (not UTF-16 code units) so e.g. emoji count as one.
  // Non-emptiness is already guaranteed above, so only the upper bound is checked.
  const codePointCount = Array.from(text).length;
  if (codePointCount > MAX_ENTRY_CODE_POINTS) {
    throw new Error(
      `Entry must be at most ${MAX_ENTRY_CODE_POINTS} characters (got ${codePointCount}).`,
    );
  }
}

/** Writes the entry as UTF-8 with no trailing newline, creating the directory if needed. */
function writeEntry(outputDir: string, text: string): void {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, ENTRY_FILE_NAME), text, "utf8");
}

validateEntry(entry);
// `||` (not `??`) on purpose: an empty MAKEFUN_OUTPUT_DIR falls back to the default.
writeEntry(process.env.MAKEFUN_OUTPUT_DIR || DEFAULT_OUTPUT_DIR, entry);
