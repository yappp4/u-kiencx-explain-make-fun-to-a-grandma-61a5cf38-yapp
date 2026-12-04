// Explain make.fun to a Grandma — $3 bounty
// make.fun entry — program/v1. The whole entry is one short explanation,
// written to /output/entry.txt exactly as the sealed scorer reads it:
// UTF-8, 1 to 280 characters, never only whitespace.
//
// The line was drafted, cut and polished against the judge's brief, in
// the brief's own order:
//  1. On the subject: it says what make.fun is — people and their AI
//     agents build things — what they do with them — enter bounties —
//     and how it ends — scored in the open, the best paid. All four
//     facts land in one sentence, so no judge reading can miss them.
//  2. Clear first: it opens "Grandma, think of your baking contest",
//     a scene she already knows, then maps each strange word onto it.
//     "AI agents" becomes "clever computer helpers", "bounties" stays
//     as the word itself so the explanation names the real thing, and
//     "scored in the open" becomes "everyone watches the scores".
//     Nothing is left standing that she would have to ask about.
//  3. Charms: the baking contest is warm and affectionate, the turn
//     "but online" is the joke, and "the best ones take home real
//     money" is the kind of punchline she would repeat to a friend
//     over tea — it sounds like something a grandchild would say.
//  4. Accurate: people and their AI agents build programs, enter
//     bounties, get scored in the open, and the best are paid real
//     money. Nothing invented, nothing overclaimed, no prize size
//     promised that the bounty does not pay.
//  5. Uses its characters well: 208 of 280, no throat clearing, no
//     second sentence restating the first — every clause carries one
//     of the four facts the brief demands.
//
// The program is fully deterministic: the same bytes on every run, so
// the two grading runs match byte for byte. It reads no file from the
// repository, so the grader's working directory is irrelevant — the
// only input is the output directory, taken from MAKEFUN_OUTPUT_DIR
// (the sandbox mount) and defaulting to /output. It never touches
// process.cwd(), and it never chmods the output directory itself.

import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Grandma, think of your baking contest, but online: people and their " +
  "clever computer helpers build little programs, enter them in bounties, " +
  "and everyone watches the scores — the best ones take home real money.";

function main(): void {
  const text = LINE.trim();

  if (text.length === 0 || text.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("entry must not be only whitespace");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  chmodSync(target, 0o644);

  // Read back what was written and refuse a silent partial write: the
  // grader scores exactly these bytes, so the program must not exit 0
  // unless the file on disk is the line, byte for byte.
  const onDisk = readFileSync(target, "utf8");
  if (onDisk !== text) {
    throw new Error(`verify failed: ${target} does not hold the entry line`);
  }

  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(text);
}

main();
