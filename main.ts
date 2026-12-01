import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const entryText =
  "Phone charging cable, 2026: a thin cord plugged in beside the bed each night, frayed at both ends, fought over by everyone in the house and owned by no one in particular.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

if (entryText.length < 1 || entryText.length > 280) {
  throw new Error(`entry text length ${entryText.length} is outside 1..280 characters`);
}

const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, entryText, "utf8");
