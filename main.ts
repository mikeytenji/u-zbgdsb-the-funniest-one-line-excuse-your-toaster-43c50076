// The funniest one-line excuse your toaster would give.
// The joke is written from the toaster's point of view: it has
// spent months being used as an egg timer, judged entirely by
// the moment it pops, so one morning it finally takes revenge
// by holding the toast down and burning it black. The excuse
// is that the eggs needed to learn how waiting feels.
// This program simply writes that single line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The entry line itself. It must stay exactly as written here,
// because the competition grades the text in entry.txt.
const ENTRY_LINE =
  "You have timed your soft-boiled eggs by my pop since January, so I held your toast down and burned it black to teach them how waiting feels.";

// The competition allows a single line of 1 to 160 characters.
// Validate before writing anything, so a bad edit to the line
// above fails loudly instead of producing an invalid entry.
function validateEntryLine(line: string): void {
  if (typeof line !== "string") {
    throw new Error("Entry line must be a string.");
  }
  if (line.length < 1 || line.length > 160) {
    throw new Error(
      "Entry line must be 1-160 characters, got " + line.length + ".",
    );
  }
  // Reject any control character, which includes line breaks,
  // so the entry is guaranteed to be exactly one line.
  for (const character of line) {
    const code = character.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      throw new Error("Entry line must be a single line of plain text.");
    }
  }
  if (line.trim() !== line) {
    throw new Error("Entry line must not have leading or trailing space.");
  }
  // A polished one-liner has single spaces between words and
  // ends as a complete sentence, so guard both details too.
  if (line.includes("  ")) {
    throw new Error("Entry line must not contain double spaces.");
  }
  const lastCharacter = line.charAt(line.length - 1);
  if (lastCharacter !== "." && lastCharacter !== "!" && lastCharacter !== "?") {
    throw new Error("Entry line must end with sentence punctuation.");
  }
}

// Resolve where entry.txt belongs. The grader sets
// MAKEFUN_OUTPUT_DIR to an absolute path; use it as given.
// Otherwise fall back to an output folder next to main.ts,
// which keeps local runs self-contained inside the repo.
function resolveOutputDir(): string {
  const fromEnvironment = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnvironment && fromEnvironment.length > 0) {
    return resolve(fromEnvironment);
  }
  const scriptDir = dirname(fileURLToPath(import.meta.url));
  return join(scriptDir, "output");
}

function main(): void {
  validateEntryLine(ENTRY_LINE);
  const outputDir = resolveOutputDir();
  mkdirSync(outputDir, { recursive: true });
  const newline = String.fromCharCode(10);
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, ENTRY_LINE + newline, "utf8");
  console.log("Wrote entry.txt (" + ENTRY_LINE.length + " characters).");
}

main();
