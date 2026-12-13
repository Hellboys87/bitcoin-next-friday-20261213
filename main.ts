// Bitcoin Next Friday: one number, one reason.
//
// Market read on Sunday 13 Dec 2026 (Binance BTCUSDC, verified live):
// spot was $47,806 with a 24h range of $47,292-$48,279, recovering in
// higher lows after a washout to $45,621 that followed rejection near
// the $51,087 swing high. That structure says sellers already spent
// themselves at the low, so the path of least resistance into Friday
// is up. The entry keeps exactly one causal chain: each higher low
// traps late shorts, and their forced covering bids carry price
// through thin Friday order books past the $48,279 high. The earlier
// draft also invoked the $51,087 supply shelf, which read as a second
// mechanism and a hedge against the call, so it was cut; $49,380
// already sits below that shelf without needing to argue both ways.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FRIDAY = "Fri 18 Dec 2026";
const PRICE_CALL = "$49,380";
const WASHOUT_LOW = "$45,621";
const BREAKOUT_HIGH = "$48,279";

const reason =
  `Each higher low since the ${WASHOUT_LOW} washout traps late shorts, ` +
  `forcing covering bids through thin Friday books past ${BREAKOUT_HIGH}.`;

const line = `BTC ${FRIDAY}: ${PRICE_CALL}. ${reason}`;

if (line.length < 1 || line.length > 160 || line.includes("\n")) {
  throw new Error(
    `entry must be one line of 1-160 chars, got ${line.length} chars`,
  );
}
if (!line.includes(PRICE_CALL) || !line.includes(FRIDAY)) {
  throw new Error("entry line must carry the exact price call and date");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(`wrote ${line.length} chars: ${line}`);
