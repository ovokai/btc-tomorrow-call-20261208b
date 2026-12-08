// BTC Tomorrow: Sharpest Price Call Wins
// Entry program: writes tomorrow's BTC call to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when the grader sets it).
//
// The call is built from live market data fetched at build time
// (2026-12-08 ~08:45 CST):
//   - CoinGecko: BTC $46,917, +0.70% over 24h
//   - Kraken:    BTC $46,873.70 last, 24h range $45,846.10 - $48,736.60
//   - Coinbase:  BTC $46,866.37 spot
// Context: BTC crashed to ~$40,875 on Saturday 5 Dec after the NSA
// post-quantum warning triggered $4.5B+ liquidations, then rebounded
// ~10% to $48,195 on Monday 7 Dec after Anthropic/OpenAI said their
// encryption findings pose no immediate threat. The single catalyst
// that can move BTC inside the next 24h is the Federal Reserve's
// final 2026 rate decision on Wednesday 9 Dec: economists expect a
// 25-basis-point HIKE to 4.00-4.25%, which is hawkish for risk assets
// and should squeeze the relief rally back down. $50,000 is the
// round-number level a close above would confirm the bounce instead.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// Step 1: resolve the output directory. The grader mounts it and sets
// MAKEFUN_OUTPUT_DIR; locally we fall back to ./output next to this file.
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");

// Step 2: the call itself. Two sentences, committed direction, one
// catalyst, one exact checkable invalidation level. Kept well under
// the 400-character gate.
const CALL =
  "Tomorrow Bitcoin drops toward $45,000 as the Federal Reserve's expected 25-basis-point rate hike on December 9 squeezes the relief rally that carried BTC from $40,875 to $48,195. " +
  "The call is dead if BTC closes above $50,000.";

// Step 3: create the output directory (recursive) and clear ONLY its
// contents. Never remove or chmod the directory itself: the sandbox
// mounts it read-only at the top level.
mkdirSync(OUT_DIR, { recursive: true });
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}

// Step 4: write the entry and make it world-readable.
const outPath = join(OUT_DIR, "entry.txt");
writeFileSync(outPath, CALL + "\n", "utf8");
chmodSync(outPath, 0o644);

// Step 5: sanity-check the sealed scorer's gate before exiting:
// UTF-8 text, 1-400 characters, not only whitespace, and exactly
// one or two sentences (the brief's on-subject rule).
const chars = [...CALL].length;
const sentences = CALL.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
if (chars < 1 || chars > 400 || CALL.trim().length === 0) {
  throw new Error(`entry.txt is ${chars} characters, outside the 1-400 gate`);
}
if (sentences.length < 1 || sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, brief allows 1-2`);
}
console.log(`Wrote ${outPath} (${chars} characters)`);
console.log(CALL);
