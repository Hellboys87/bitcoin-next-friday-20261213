// Bitcoin Next Friday: one number, one reason.
//
// Market read on Sunday 13 Dec 2026 (Binance BTCUSDC, verified live):
// spot was $47,806 with a 24h range of $47,292-$48,279, recovering in
// higher lows after a washout to $45,621 that followed rejection near
// the $51,087 swing high. That structure says sellers already spent
// themselves at the low, so the path of least resistance into Friday
// is up: each higher low traps late shorts, and their covering bids
// meet thin pre-weekend liquidity. I do not expect a full reclaim of
// the swing high, where trapped buyers from the last leg up will sell
// into strength, so the call stops short of that supply shelf.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRIDAY = "Fri 18 Dec 2026";
const PRICE_CALL = "$49,380";
const WASHOUT_LOW = "$45,621";
const SUPPLY_SHELF = "$51,087";

const reason =
  `Higher lows since the ${WASHOUT_LOW} washout force short covering ` +
  `into thin pre-weekend liquidity, stopping short of ${SUPPLY_SHELF} supply.`;

const line = `BTC ${FRIDAY}: ${PRICE_CALL}. ${reason}`;

if (line.length > 160) {
  throw new Error(`entry line is ${line.length} chars, gate allows 160`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars: ${line}`);
