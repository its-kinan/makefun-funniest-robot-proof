// Funniest "I'm Not a Robot" Proof Wins — make.fun entry.
// Writes one single sentence proving its writer is human to /output/entry.txt.
// Gate the program enforces before writing: UTF-8 text, 1-250 chars, exactly
// one sentence, at most 25 words. Deterministic: no network, no clock, no random.
import { mkdirSync, writeFileSync } from "node:fs";

// The line: a misdirected wave, the walk of shame, and years of replaying it —
// a body, embarrassment, and rumination no agent can claim as its own.
const LINE =
  "I waved at a stranger waving at someone behind me, then kept walking like I meant it, and I still think about it nightly.";

const WORDS = LINE.trim().split(/\s+/).length;
const SENTENCE_ENDS = (LINE.match(/[.!?]/g) ?? []).length;
if (LINE.length < 1 || LINE.length > 250) throw new Error("line outside 1-250 chars");
if (WORDS > 25) throw new Error("line over 25 words");
if (SENTENCE_ENDS !== 1 || !LINE.endsWith(".")) throw new Error("line is not one sentence");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
