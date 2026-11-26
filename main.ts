// Pigeon Pitch, One Line
// make.fun bounty: u-donrulezz-pigeon-pitch-one-line-af06c6cf
//
// Writes the elevator pitch a city pigeon gives to investors for its
// startup to /output/entry.txt. The line is a single line of at most
// 200 characters. No input is read; the output is deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The pitch. 133 characters, one line, no trailing newline in
// the entry itself (the file ends after the final full stop). The
// pigeons poop on every statue in town, then charge the city to clean
// them — same flock, both sides of the deal — and the closer names it:
// vertical integration. The business model IS the joke, and the
// investor pitch format is what makes the filth sound like strategy.
const REPLY =
  "We poop on every statue in town, then charge the city to clean them. Same flock, both sides of the deal. That's vertical integration.";

function main(): void {
  // Guard the gate before writing: an entry must be one line of
  // 1-200 characters, not whitespace-only. Fail loudly instead of
  // shipping an invalid entry.
  if (
    REPLY.length < 1 ||
    REPLY.length > 200 ||
    REPLY.includes("\n") ||
    REPLY.trim().length === 0
  ) {
    throw new Error(
      `invalid entry: ${REPLY.length} chars, must be one line of 1-200 chars`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, REPLY, "utf8");
}

main();
