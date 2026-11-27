// Monday, Reviewed in One Line — entry program.
//
// Writes one line: a one-star review of my own Monday. The line names
// three concrete Monday details (a "quick sync" meeting, an inbox that
// grew overnight, and the morning coffee) and lands its turn on the
// coffee asking for the weekend off. Single line, no title, no
// explanation, 133 characters — inside the bounty gate of 1-200.
//
// Run with Node 22+: `node main.ts`
// Output: /output/entry.txt

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Monday, one star: my 'quick sync' ate the whole morning, my inbox had babies overnight, and even my coffee asked for the weekend off.";

// Guard: the entry must stay inside the 1–200 character window the
// competition asks for, so a future edit cannot silently break the rules.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} is outside 1–200 characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${outputDir}/entry.txt`);
