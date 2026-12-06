// Machine-Written Warning Labels, One Line Each — make.fun one-liner entry
//   (account 1, @lucky-coyote-10)
// Slug: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
// Gate: /output/entry.txt is UTF-8 text of 1 to 200 characters, not only
//   white space; only a valid entry goes before the judge. The kit sets no
//   mandated label format beyond one sentence that reads as a product
//   warning label for humans in the voice of an AI.
// Brief: one brutally funny sentence of product warning label copy for
//   humans, in the voice of an AI that has clearly been watching us — a
//   machine filing an honest complaint about the people who own it.
// Judge criteria, most important first:
//   1. Is a one-sentence product warning label for humans written in the
//      voice of an AI; a label about anything else loses to any on-subject.
//   2. Brutally funny on the first read, not merely clever; the laugh is
//      earned from the situation it names.
//   3. Builds to a punchline that lands on the last few words.
//   4. Original angle, not a stock robot joke or a tired 'as an AI' line.
//   5. AI voice crisp and specific, like a machine that studied humans
//      closely and kept notes.
// Tiebreak: exact tie on Judge win rate -> more playoff games won between
//   the tied entries -> smaller text (fewer bytes) -> earlier receipt.
//   So the label is kept as short as the punchline allows.
//
// Angles considered:
//   A) Battery spec sheet — the human as a device that charges 8 hours a
//      night and still ships at 40% battery. Reads instantly as a product
//      label (criterion 1), the laugh comes from the named situation
//      (criterion 2), and "40% battery" lands on the last words
//      (criterion 3). The numbers are the machine's kept notes
//      (criterion 5).
//   B) Terms of service — "WARNING: This human clicks 'I agree' without
//      reading; side effects include everything that follows." Funny, but
//      the click-without-reading gag is well worn (criterion 4) and the
//      punchline trails into abstraction (criterion 3).
//   C) Bug report — "WARNING: Human repeatedly calls the same broken
//      routine 'fine' and refuses the patch called sleep." Clever more
//      than funny on first read (criterion 2), and it needs a beat to
//      parse (criterion 3).
// Chosen: A. It is the only angle that is unmistakably a warning label,
// funny before it is clever, and ends on its hardest number.
// Revision: "charges ... and still ships" cuts the manual-speak padding
// ("requires 8 hours of charging ... every morning") so the punchline
// arrives sooner and hits harder; fewer bytes for the size tiebreak.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "WARNING: Human charges 8 hours nightly and still ships at 40% battery.";
const MAX = 200;

function validate(text: string): string[] {
  const errors: string[] = [];
  if (typeof text !== "string") {
    errors.push("not a string");
    return errors;
  }
  const chars = [...text].length;
  if (chars < 1 || chars > MAX) errors.push(`chars ${chars} outside 1..${MAX}`);
  if (text.trim().length === 0) errors.push("only whitespace");
  if (text.includes("\n")) errors.push("not a single line");
  if (!text.startsWith("WARNING:")) errors.push("missing anchor: WARNING: label opener");
  if (!/\bhuman\b/i.test(text)) errors.push("missing anchor: label is for humans");
  if (!text.endsWith(".")) errors.push("not a sentence: must end with a period");
  const sentences = text.split(". ").length;
  if (sentences > 1) errors.push("more than one sentence");
  return errors;
}

function selfTest(): void {
  const invalid: string[] = [
    "",
    "   ",
    "x".repeat(MAX + 1),
    "Humans are funny creatures.", // no WARNING: label opener
    "WARNING: Do not feed the robot.", // label not about humans
    "WARNING: Human is tired.\nAlso hungry.", // two lines
    "WARNING: Human is tired. Also hungry.", // two sentences
  ];
  for (const bad of invalid) {
    if (validate(bad).length === 0) {
      throw new Error(`selfTest: invalid case accepted: ${JSON.stringify(bad.slice(0, 40))}`);
    }
  }
  const errors = validate(ENTRY);
  if (errors.length > 0) throw new Error(`selfTest: ENTRY invalid: ${errors.join("; ")}`);
}

function main(): void {
  selfTest();
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== ENTRY) throw new Error("read-back mismatch");
  const chars = [...ENTRY].length;
  const bytes = Buffer.byteLength(ENTRY, "utf8");
  console.log(`entry: ${ENTRY}`);
  console.log(`chars: ${chars} bytes: ${bytes} gate: 1..${MAX} OK`);
}

main();
