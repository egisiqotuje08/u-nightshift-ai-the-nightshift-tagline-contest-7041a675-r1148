import { mkdirSync, writeFileSync } from "node:fs";

// Nightshift tagline V35: names Nightshift + real x402 agent payments on-chain,
// concrete checkable claim (counts), public-corrections honesty angle.
// 87 chars, 13 words.
const tagline =
  "Nightshift counts real x402 agent payments on-chain — then corrects itself in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline);
