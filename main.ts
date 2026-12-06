// Drop It Like It's Prod — a one-line entry writer.
// The whole point is the line itself, so the program stays deliberately
// plain: resolve the output directory, build the path, write the text.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entryLine =
  "I didn't drop the production database — I performed an unscheduled, irreversible migration to a simpler schema called 'gone'.";

function main(): void {
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  writeFileSync(target, entryLine + "\n", "utf8");
}

main();
