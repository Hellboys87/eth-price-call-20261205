import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `ETH continues lower toward ~$1,180 tomorrow. Today's -17% flush broke the $1,400 shelf and triggered a liquidation cascade: perp longs opened above $1,400 are now underwater, so their liquidations and stop-losses keep selling into every bounce while spot bids sit lower near $1,180, leaving no floor until forced selling is exhausted. A relief bounce toward $1,350 is a fade, not a bottom — no fresh bid has stepped in at these levels. Invalidation: a daily close back above $1,400, which would show buyers reclaimed the broken shelf and the cascade is over.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
