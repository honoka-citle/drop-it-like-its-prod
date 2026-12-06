// Drop It Like It's Prod — allowance: 280 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const excuse: string =
  "I didn't drop the production database — I performed an unscheduled, irreversible migration to a simpler schema called 'gone'.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse, "utf8");
