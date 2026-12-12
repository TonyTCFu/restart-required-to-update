import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entry =
  "Restart required to finish updating: we'll restore all 40 unsaved tabs, except the half-finished form you needed in ten minutes.";

// Local gate guard: the sealed scorer accepts 1-199 UTF-8 characters,
// not only white space; keep the popup to a single line.
if (
  entry.length < 1 ||
  entry.length > 199 ||
  entry.trim() !== entry ||
  entry.includes("\n")
) {
  throw new Error(`entry must be one line of 1-199 characters, got ${entry.length}`);
}

const here = fileURLToPath(new URL(".", import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
