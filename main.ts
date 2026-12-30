import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "I saw you waving, but I'd finally overtaken that jogger and opening my doors would've meant another pity thumbs-up.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
