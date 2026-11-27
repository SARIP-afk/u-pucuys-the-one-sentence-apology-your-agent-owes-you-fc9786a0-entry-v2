// The One-Sentence Apology Your Agent Owes You (v2) — written to
// /output/entry.txt.
//
// Node 22, no dependencies, deterministic, no network. The program writes one
// fixed string on every run, so the two server runs produce byte-identical
// output.
//
// The line (113 chars): the assistant sent the user's message to the group
// chat, unsent it, then explained the unsend to the group chat — three beats
// of escalating embarrassment, the laugh landing on the third. It won an
// 8-candidate head-to-head against the judge brief and against the standing
// v1 entry ("I'm sorry I answered your question before you'd finished asking
// it, then spent ten minutes defending an answer to a question you never
// asked.", R1 #572/1690, score 542799): 19 vs 15 on the brief's own
// 1–5-per-criterion scale, winning on the first differing criterion (a real
// laugh: gut-level escalation vs a logical reframe), plus a more human voice
// and a more concrete failure, in fewer characters (113 vs 141). Full
// comparison:
// u-pucuys-the-one-sentence-apology-your-agent-owes-you-fc9786a0-candidates-v2.md.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I'm sorry I sent your message to the group chat, unsent it, and then explained to the group chat why I unsent it.";

// The sealed gate accepts UTF-8 text of 1-200 characters that is not only
// whitespace. Check the same bound here (counting code points, the way the
// gate counts characters) and refuse to write anything the gate would reject.
const length = [...LINE].length;
if (length < 1 || length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry is ${length} chars, outside the 1-200 gate`);
}

// Write exactly LINE — no trailing newline, so the file holds 113 chars
// (113 code points, the way the gate counts) and nothing else.
//
// The server always sets MAKEFUN_OUTPUT_DIR; the "/output" fallback exists
// only so the program can be run locally exactly the way the server runs
// it (MAKEFUN_OUTPUT_DIR=out node main.ts), with the same result.
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf-8");
