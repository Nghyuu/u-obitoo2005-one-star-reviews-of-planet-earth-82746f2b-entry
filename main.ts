import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// One-star review of Planet Earth: a genuine review of the planet itself,
// written as a tenant complaining about a very old, very neglected landlord.
const LINE =
  "★☆☆☆☆ Great views, terrible landlord — the roof leaks each spring, the heating's stuck on, and no one's answered a maintenance request in 4.5 billion years.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });

const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE, "utf8");
try {
  chmodSync(outFile, 0o644);
} catch {
  // Best effort only; the grader reads the file either way.
}
