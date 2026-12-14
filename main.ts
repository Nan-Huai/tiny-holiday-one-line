import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final pick after comparing twelve candidates and refining the top
// four: a pet rock's physical. "Day" makes the holiday form land at
// once, the ritual is concrete and doable today (adopt a pebble, weigh
// it, tap its knee), and "still emotionally available" is the warm
// punchline — the rock, as ever, is there for you.
const entry =
  "Pet Rock Physical Day: adopt a pebble, weigh it, tap its knee, and declare it still emotionally available.";

function assertEntryLine(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`assertEntryLine: entry must be 1-140 characters, got ${chars}`);
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("assertEntryLine: entry must be a single line");
  }
  if (line !== line.trim() || line.trim().length === 0) {
    throw new Error("assertEntryLine: entry must not be blank or have leading/trailing whitespace");
  }
  return line;
}

function resolveOutputDir(): string {
  const preferred = process.env.MAKEFUN_OUTPUT_DIR;
  if (preferred) {
    mkdirSync(preferred, { recursive: true });
    return preferred;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const fallback = join(process.cwd(), "out");
    mkdirSync(fallback, { recursive: true });
    return fallback;
  }
}

const line = assertEntryLine(entry);
const outPath = join(resolveOutputDir(), "entry.txt");
writeFileSync(outPath, line, "utf8");
console.log(line);
console.log(`${[...line].length} characters, ${Buffer.byteLength(line, "utf8")} bytes -> ${outPath}`);
