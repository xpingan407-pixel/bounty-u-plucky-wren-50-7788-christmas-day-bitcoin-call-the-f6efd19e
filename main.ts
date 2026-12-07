import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const outlook = 'Bitcoin trades near $47k after retreating from 2025 highs; demand is fragile as spot ETF flows turn negative and the post-halving supply squeeze fades. A concrete warning sign: Dec 2026 CME futures near $47.3k alongside negative ETF flows, with no durable recovery priced in. Into year-end, watch Fed policy and real yields, persistent outflows, and thin derivatives liquidity that can amplify moves. Easier policy or renewed inflows could lift prices, but weak demand and forced selling leave substantial downside risk. On Christmas Day 2026, I call BTC at \$53,000-\$60,000, with confidence 0.6.';

await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, 'entry.txt'), outlook, 'ascii');
console.log(outlook.length);
