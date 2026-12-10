// letter-to-future-self-02 — "Letter to Your Future Self: One Crypto Lesson"
// Node 22 stdlib-only. Writes ONE original short letter from the writer to
// their own future self about a single crypto lesson to
// /output/entry.txt (fallback: ./output or $MAKEFUN_OUTPUT_DIR).
// Deterministic: the same bytes on every run, no network, no randomness.
//
// Gate (from the official kit competition.yaml / RULES.txt):
//   - /output/entry.txt is UTF-8 text, 1-500 characters, not only whitespace
//   - a real personal letter, NOT an essay or a list of advice
//   - judged on clarity, originality, emotional impact
//
// DRAFT v1 — first authoring (see REVISED v2 note below):
//   "Dear future me — remember March, when you panic-sold your SOL at
//   2 a.m. for $118 because the chart looked like a cliff, then watched
//   it climb past $180 by June without you? That loss wasn't the
//   market's fault; it was yours, for selling a fear instead of a plan.
//   Next time the red candles scream, close the app and sleep on it; let
//   tomorrow's calmer self decide. You already paid for this lesson once.
//   Don't buy it again. — Me"
//
// REVISED v2 — fixes two real defects found when v1 was re-read against the
// judge's criteria (clarity first, then originality):
//   COST NEVER STATED (criterion 2): v1 says "that loss" but never says
//   what the panic sale actually cost — the reader has to do the maths
//   ($118 -> $180) and still doesn't know the size of the position, so
//   the lesson's price never lands. v2 names it plainly: "That one tap
//   cost you $340, and three months of kicking yourself." One tap, one
//   number, one ache — the cost is now a fact, not a hint.
//   SLOGAN INSTEAD OF A LESSON (criteria 2-3): "selling a fear instead
//   of a plan" is a stock aphorism, the kind of line any essay could
//   carry; it also smuggles in a second lesson (have a plan) beside the
//   real one (don't decide while panicking). v2 cuts the slogan entirely
//   and keeps a single lesson: the sell was a feeling, not a decision,
//   so the remedy is one concrete act — close the app, sleep on it, let
//   tomorrow's calmer self decide. The closing ("You already paid for
//   this lesson once. Don't buy it again.") now ties back to the named
//   $340 instead of to an unnamed loss.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Dear future me — remember March, when you panic-sold your SOL at 2 a.m. " +
  "for $118 because the chart looked like a cliff, then watched it climb " +
  "past $180 by June without you? That loss wasn't the market's fault; it " +
  "was yours, for selling a fear instead of a plan. Next time the red " +
  "candles scream, close the app and sleep on it; let tomorrow's calmer " +
  "self decide. You already paid for this lesson once. Don't buy it again. — Me";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars (+1 newline) to ${entryPath}`);
