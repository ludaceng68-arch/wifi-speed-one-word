// One Word for Your Wi-Fi Speed Right Now (make.fun, free, $2.02).
// Exactly one word, no spaces, describing the current Wi-Fi speed.
// Writes the word to $MAKEFUN_OUTPUT_DIR/entry.txt and verifies by read-back.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "carrier-pigeon";
const MAX = 140; // generous cap; the real rule is exactly one word

if (!LINE.trim() || LINE.length > MAX || /[\r\n]/.test(LINE))
  throw new Error(`entry must be one line of 1-${MAX} characters`);
if (!/^[A-Za-z-]+$/.test(LINE))
  throw new Error("entry must be exactly one word, letters and hyphens only");

const outDir = (process.env.MAKEFUN_OUTPUT_DIR ?? "").trim() || "/output";
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, LINE, "utf8");
if (readFileSync(entryPath, "utf8") !== LINE)
  throw new Error("entry.txt read-back mismatch");
console.log(
  process.argv.includes("--check")
    ? `${LINE.length}/${MAX} chars, one word, read-back ok`
    : LINE,
);
