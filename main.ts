// Phone Dies at 1%: One-Line Joke Contest entry.
//
// Two sentences, in the voice of someone whose phone died overnight:
//   1. setup — "died at 1% at 2am, taking my alarm with it"
//      (concrete objects: 1%, 2am, the alarm — the recognisable
//      overnight-death moment the brief asks for; "2am" not "2 a.m."
//      because the sentence gate counts periods as breaks);
//   2. reversal — "I woke up on time, out of spite" (the sabotage
//      fails: spite does the alarm's job. 3-word kicker, no
//      explanation of the joke).
// Judge brief: instantly recognisable moment, unexpected turn, warm
// and self-recognising, tight wording. Avoids the ruled-out clichés
// (goodbye text typed one letter per second, bargaining with the
// charger, the phone's will / last words, "on my way", counting
// videos, power bank also at 1% — all already on this board).
// Gate 1-140 chars, 85 chars (60.7%). Writes one line to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt), no trailing
// newline. Run-verified 2026-12-10: node main.ts writes exactly 85
// bytes to entry.txt.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const line =
  "My phone died at 1% at 2am, taking my alarm with it. I woke up on time, out of spite.";

// The sealed scorer only accepts 1-140 chars; refuse anything outside.
if (line.length < 1 || line.length > 140) {
  throw new Error(`joke is ${line.length} chars, outside the 1-140 gate`);
}

const targetDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(targetDir, { recursive: true });
// No trailing newline: the scorer counts every byte of entry.txt.
writeFileSync(join(targetDir, "entry.txt"), line, "utf8");
