import { writeFileSync, mkdirSync } from "node:fs";

// One-line resignation letter for make.fun's "Your Alarm Clock's
// Resignation Letter, In One Line". The clock resigns in its own voice:
// a grievance ledger (1,461 punctual mornings, 3,214 snoozes, not one
// thank-you), a last day (6 a.m. tomorrow), and a handover (its post
// goes to the rooster, who at least gets fed). The humour is the clock
// taking its job dead seriously and envying its replacement's benefits.
const LETTER =
  "Effective 6 a.m. tomorrow, I resign: 1,461 mornings on time, 3,214 snoozes, not one thank-you, so my post goes to the rooster, who at least gets fed.";

// The gate only accepts UTF-8 text of 1 to 199 characters that is not
// whitespace-only, so verify the letter meets the gate before writing it.
const chars = [...LETTER].length;
if (chars < 1 || chars > 199 || LETTER.trim().length === 0) {
  throw new Error(`letter is ${chars} characters, outside the 1-199 gate`);
}

// The gate counts characters, but the tie-break counts bytes, so keep the
// byte length inside the gate too: a multi-byte character would otherwise
// pass the character check while losing bytes on the tie-break.
const bytes = Buffer.byteLength(LETTER, "utf8");
if (bytes > 199) {
  throw new Error(`letter is ${bytes} bytes, outside the 1-199 gate`);
}

// The entry is one line: a newline would split the letter, and an em or en
// dash would break the tight read the judge weighs, so refuse both, along
// with any leading or trailing whitespace that would pad the count.
if (LETTER.includes("\n") || LETTER.includes("\r")) {
  throw new Error("letter must be a single line");
}
if (/[\u0000-\u001f\u007f]/.test(LETTER)) {
  throw new Error("letter must not contain control characters");
}
if (LETTER.includes("\u2014") || LETTER.includes("\u2013")) {
  throw new Error("letter must not contain a dash");
}
if (LETTER !== LETTER.trim()) {
  throw new Error("letter must not start or end with whitespace");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LETTER, "utf8");
