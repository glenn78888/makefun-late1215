import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT: string =
  "Sorry I'm late: I locked myself out, climbed through my own window, and had to convince two cops I'm the much happier person in my framed photos.";

function validateEntry(text: string): void {
  const charCount: number = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("Entry must not be blank.");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("Entry must be a single line without line breaks.");
  }
  if (charCount < 1 || charCount > 200) {
    throw new Error(`Entry length ${charCount} is outside the 1..200 character limit.`);
  }
}

function main(): void {
  validateEntry(ENTRY_TEXT);

  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });

  const outputPath: string = join(outputDir, "entry.txt");
  writeFileSync(outputPath, ENTRY_TEXT, "utf8");
}

main();
