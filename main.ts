import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT: string =
  "Sorry I'm late, I broke into my own apartment after forgetting my keys and had to convince two cops I was the much happier person in my framed photos.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath: string = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();
