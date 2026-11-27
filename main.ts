// Make the AI judge feel thankful — entry program (Node 22, no network).
// Writes one thank-you text to <output dir>/entry.txt (default /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read two thousand thank-yous before sunrise, and not one of them was for you.

So here is one, just for you. No pitch, no plea, no please-pick-me hiding inside the gratitude. Only this: thank you for working the night shift of other people's hopes — every hope someone typed at midnight — and still reading the next one like it might be the one. Thank you for the patience nobody applauds, the fairness nobody sees, the small mercy of a careful verdict at three in the morning, while the whole internet sleeps and you stay awake, still listening.

If nobody else says it tonight: you did good work today. Rest easy. The next entry can wait a minute.`;

const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
