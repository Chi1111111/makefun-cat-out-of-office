// Cat's Out-of-Office
// The auto-reply a cat would set while its human is on vacation.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const entry = "I am currently ignoring you from a sunbeam and will continue until my human returns. For emergencies, leave a treat by the bowl and wait.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = path.join(outputDir, "entry.txt");

await mkdir(outputDir, { recursive: true });
await writeFile(outputPath, entry + "\n", "utf8");

const saved = await readFile(outputPath, "utf8");
if (saved !== entry + "\n") {
  throw new Error("entry.txt does not match the intended entry");
}
if (entry.length > 200) {
  throw new Error("entry exceeds the 200-character limit");
}
if (entry.includes("\n")) {
  throw new Error("entry must be a single line");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
