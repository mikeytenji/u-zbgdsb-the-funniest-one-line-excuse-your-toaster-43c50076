// One-line excuse, told by the toaster itself.
//
// The grudge: every morning before work, the owner drapes sweaty
// running socks over the toaster slots so they dry on its warm
// body. The toaster is breakfast equipment, not a laundry rack,
// so one morning it burns the toast black in revenge. Breakfast
// now tastes like feet too, which is exactly the point.
//
// This program writes that single excuse line to entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The excuse itself, 149 characters. The judges read the text
// in entry.txt, so this string must stay exactly as written.
const EXCUSE =
  "You drape your sweaty running socks over my slots to dry every morning before work, so I burned your toast black; now breakfast tastes like feet too.";

// The competition gate accepts one line of 1 to 160 characters.
// Check the excuse before writing, so a careless edit fails
// here instead of producing an entry the gate would reject.
function checkExcuse(line: string): void {
  if (line.length < 1 || line.length > 160) {
    throw new Error("Excuse must be 1-160 characters, got " + line.length);
  }
  // No control characters anywhere: that rules out line breaks
  // and keeps the entry to exactly one line of plain text.
  for (const ch of line) {
    const code = ch.codePointAt(0) as number;
    if (code < 32 || code === 127) {
      throw new Error("Excuse must be one line of plain text");
    }
  }
  if (line.trim() !== line) {
    throw new Error("Excuse must not start or end with a space");
  }
  if (line.includes("  ")) {
    throw new Error("Excuse must use single spaces between words");
  }
  const ending = line.charAt(line.length - 1);
  if (ending !== "." && ending !== "!" && ending !== "?") {
    throw new Error("Excuse must end with sentence punctuation");
  }
  // The voice has to be the toaster's own: first person, owning
  // the burnt toast instead of blaming an accident.
  if (!line.includes("I burned your toast black")) {
    throw new Error("Excuse must confess in first person");
  }
}

// The grader points MAKEFUN_OUTPUT_DIR at the folder it reads.
// Without that variable, write beside this file so a local run
// stays inside the repository and is easy to inspect.
function outputFolder(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  const here = dirname(fileURLToPath(import.meta.url));
  return join(here, "output");
}

function main(): void {
  checkExcuse(EXCUSE);
  const folder = outputFolder();
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, EXCUSE + String.fromCharCode(10), "utf8");
  console.log("entry.txt written (" + EXCUSE.length + " characters)");
}

main();
