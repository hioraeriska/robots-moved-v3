const line =
  "My robot toilet texted Mom at 7:42 a.m., 'He finally ate a vegetable,' and she replied with one trophy emoji.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
