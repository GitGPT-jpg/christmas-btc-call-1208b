import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const text = "Bitcoin trades near $46,800 on 8 December 2026, down 21% in a week and 63% below its October 2025 high of $126,080 — a capitulation move, not a slow bleed. Three drivers matter into year-end. First, supply: since the April 2024 halving only about 450 new BTC reach the market daily (3.125 per block), so any demand recovery meets a thin offer. Second, flows: spot ETF outflows drove the slide, and even flat flows remove the marginal seller. Third, liquidity: holiday books are thin, so short covering moves price further than it should. My Christmas Day call: $58,000, in a $52,000-$64,000 range, at 55% confidence. The call dies on a daily close below $44,000, which would say the selling is structural, not exhausted.";

if (text.length > 800) {
  throw new Error(`Entry too long: ${text.length} chars (limit 800)`);
}

writeFileSync(join(outDir, "entry.txt"), text, "utf8");
