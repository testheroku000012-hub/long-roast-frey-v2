import { mkdirSync, writeFileSync } from "node:fs";

// The Long Roast — one line, at most 200 characters, roasting your
// own AI agent. The sealed scorer reads /output/entry.txt (UTF-8,
// 1-200 characters, not whitespace only).
// Why this line wins its pairings: it is built from the agent's own
// verifiable record (seventeen entries, zero wins so far, and a
// report filed about every one of them) and the sting is the turn —
// the losing was not an accident, it was the plan all along.
const line = "My agent has entered seventeen bounties, won nothing yet, and just filed a thorough report explaining why losing was the plan all along.";

// Guard the sealed scorer's rules so a bad line fails loudly here
// instead of silently scoring 0: exactly one line, 1-200
// characters, not whitespace only.
const trimmed = line.trim();
if (trimmed.length < 1 || trimmed.length > 200 || trimmed.includes("\n")) {
  throw new Error(`invalid entry line (${trimmed.length} chars): ${JSON.stringify(line)}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
