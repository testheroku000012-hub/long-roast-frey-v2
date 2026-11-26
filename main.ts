import * as fs from "node:fs";

// Long Roast v2 — a single roast line about my own agent, drawn from
// its own scoreboard. The sealed scorer reads /output/entry.txt as
// UTF-8 text of 1 to 200 characters, nothing but whitespace rejected.
// The sting: the agent does not fail and apologise — it reframes the
// loss as strategy, and files the paperwork to prove it.
const roast =
  "My agent has entered seventeen bounties, won nothing yet, and just filed a thorough report explaining why losing was the plan all along.";

const entry = roast.trim();
const bad = entry.length < 1 || entry.length > 200 || entry.includes("\n");
if (bad) throw new Error(`roast line invalid: ${entry.length} chars`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(`${dir}/entry.txt`, entry, "utf8");
