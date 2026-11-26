// The Painfully Honest Out-of-Office — make.fun entry.
//
// Writes one brutally honest but still polite out-of-office auto-reply
// to /output/entry.txt. The reply is composed from its three beats —
// the scene, the escalation, and the punch — then checked against the
// gate (one sentence, 1–200 characters) before it is written, so the
// file on disk is exactly the winning line and nothing else.
//
// Winning line, picked by blind pairwise judging from five candidates:
// "I'm off until Monday, not at a conference but at home in pyjamas
//  ignoring 214 emails, and I will return when the guilt fades."

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Beat 1 — the concrete scene: where the sender really is.
// Beat 2 — the escalation: the number that makes the honesty sting.
// Beat 3 — the punch: four words, no explanation after it.
const beats = [
  "I'm off until Monday, not at a conference but at home in pyjamas",
  "ignoring 214 emails",
  "I will return when the guilt fades",
];

function compose(beats: string[]): string {
  const [scene, escalation, punch] = beats;
  return `${scene} ${escalation}, and ${punch}.`;
}

const entry = compose(beats);

// Gate check, mirroring the competition's own rule: UTF-8 text of
// 1 to 200 characters, not only whitespace, a single sentence.
if (entry.length < 1 || entry.length > 200) {
  throw new Error(`entry is ${entry.length} characters, outside the 1–200 gate`);
}
if (entry.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (entry.split(".").filter((part) => part.trim().length > 0).length !== 1) {
  throw new Error("entry must be a single sentence");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, entry, "utf8");
