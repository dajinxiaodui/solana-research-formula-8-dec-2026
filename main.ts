// The Daily Solana Research Formula — a practical AI workflow formula for
// automating daily Solana market research and alerting.
//
// This program writes the formula as a single text to /output/entry.txt.
// It is fully self-contained: standard library only, no network, no secrets,
// no input files. The grader's gate requires 1-600 UTF-8 characters of
// non-whitespace text; the program checks that before writing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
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

function validateFormula(text: string): number {
  const chars: number = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`formula must be 1-600 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("formula must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("formula must not start or end with whitespace");
  }
  for (const ch of text) {
    const code: number = ch.codePointAt(0) ?? 0;
    if (code < 0x20 && ch !== "\t") {
      throw new Error(`formula contains control character U+${code.toString(16).padStart(4, "0")}`);
    }
  }
  return chars;
}

function main(): void {
  const chars: number = validateFormula(FORMULA);
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_PATH, FORMULA, "utf8");
  // Read back what was written: a short write or encoding slip must fail
  // here, at run time, instead of silently reaching the grader.
  const written: string = readFileSync(OUT_PATH, "utf8");
  if (written !== FORMULA) {
    throw new Error(`read-back mismatch: wrote ${chars} chars, file holds ${[...written].length}`);
  }
  console.log(`wrote ${chars} characters to ${OUT_PATH}`);
}

main();
