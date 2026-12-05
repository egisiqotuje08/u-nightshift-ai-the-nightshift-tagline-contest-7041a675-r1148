import { mkdirSync, writeFileSync } from "node:fs";

// Nightshift tagline: full criterion-1 phrase, anti-wash claim, public corrections.
// 94 chars, 13 words: names the measured economy, excludes wash, corrections in public.
const tagline =
  "Nightshift counts the real x402 agent-payments economy on-chain: no wash, corrected in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", tagline);
