// The Daily Solana Research Formula — a practical AI workflow formula for
// automating daily Solana market research and alerting.
//
// This program writes the formula as a single text to /output/entry.txt.
// It is fully self-contained: standard library only, no network, no secrets,
// no input files. The grader's gate requires 1-600 UTF-8 characters of
// non-whitespace text; the program checks that before writing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORMULA: string =
  "DAILY SOL RESEARCH LOOP \u2014 06:00 UTC cron. " +
  "1) PULL: CoinGecko SOL price/volume, Helius RPC (tx count, active addresses, new-token mints), " +
  "Birdeye DEX volume, Santiment social volume. " +
  "2) SCORE: 24h price \u00b15%, volume z-score >2, whale tx >$1M, funding-rate flip. " +
  "3) DECIDE: GPT-4o-mini summarises only items passing \u22652 signals; else log and stop. " +
  "4) ALERT: Telegram bot, one message per signal, dedupe key=signal+date, 4h cooldown, " +
  "quiet 00:00\u201306:00 UTC unless price \u00b110%. " +
  "5) OPS: cache RPC reads, retry 3\u00d7 with backoff, skip a missing feed and flag it, " +
  "page on 2 missed runs, $2/day cost cap.";

const OUT_DIR: string = process.env.OUTPUT_DIR ?? "/output";
const OUT_PATH: string = join(OUT_DIR, "entry.txt");

function main(): void {
  const chars: number = [...FORMULA].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`formula must be 1-600 characters, got ${chars}`);
  }
  if (FORMULA.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, FORMULA, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_PATH}`);
}

main();
