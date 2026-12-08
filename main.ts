// Christmas Day Bitcoin Call — make.fun program/v1 entry.
//
// Writes a tight, evidence-based Bitcoin outlook to /output/entry.txt:
// where BTC stands now (8 Dec 2026), the few drivers that matter into the
// end of 2026, and one Christmas Day price call with a range and a stated
// confidence. The text is self-contained (no network): the grader runs this
// program in a sandbox, so every fact is baked in at build time.
//
// Facts as of 8 Dec 2026, ~02:10 UTC (checked against live market data
// before this file was written):
//   - BTC ~$47,200; 7 Dec close $47,403; 5 Dec intraday low $40,864.
//   - 27% three-day rout 2-5 Dec; ninth straight weekly fall.
//   - Trigger: a quantum-computing scare; no official source has named
//     the cryptography at risk; exposed-key old wallets sold hardest.
//   - Realised price $51,833 (7 Dec); long-term-holder cost ~$47,800.
//   - Options imply $38,000-$50,000 into the 11 Dec expiry.
//   - Fed decision on 9 Dec; Standard Chartered cut its year-end target
//     to $60,000 from $100,000.
// The entry must stay within the gate: 1-800 characters of UTF-8 text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `Bitcoin trades near $47,200 on 8 December, down 46% in 2026 after a 27% three-day rout to $40,864 on 5 December — its ninth straight weekly fall. The trigger: a quantum-computing scare. No official source has named the cryptography at risk; exposed-key old wallets sold off hardest. BTC now sits below its $51,833 realised price, first time in ~4 years, near long-term holders' $47,800 cost; options price $38,000–$50,000 into the 11 December expiry. Next: the Fed decision on 9 December, spot ETF flows, and any post-quantum migration plan. Without a new shock, selling burns out in the low $40,000s and BTC drifts sideways into Christmas. Call: $48,000 on Christmas Day 2026, range $42,000–$54,000, confidence 55%. Wrong if a close below $40,864 opens $36,000, or above $51,833 points to $58,000.`;

// The gate requires 1-800 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 800 || ENTRY.trim().length === 0) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-800 gate`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} characters to ${outPath}`);
