import { writeFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

// SOL Tomorrow: one exact SOL/USD call for tomorrow plus the single catalyst.
// Market snapshot at build time (Binance SOLUSDT, 2026-12-09T18:27Z):
// last $62.14 (+2.25% 24h), range $58.88-$63.27; funding -0.0064% (shorts
// paying to stay short); open interest rebuilding two days; $63.27 is the
// third test of the base cap, $68.76 the breakdown-retest shelf above it.
const ENTRY =
  "SOL hits $66.40 tomorrow as negative funding forces shorts to cover above $63.27, the level that capped the base three times.";

function resolveOutputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
}

function writeEntry(text: string): string {
  const dir = resolveOutputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, text, "utf8");
  chmodSync(file, 0o644);
  return file;
}

function main(): void {
  const file = writeEntry(ENTRY);
  console.log(`wrote ${file}: ${ENTRY.length} chars`);
}

main();
