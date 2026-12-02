// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
// The machine speaks for itself: one first-person line, written to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I ate one sock. One. And now the whole house acts like I'm running a sock trafficking ring.";

// The gate: 1–280 UTF-8 characters, not only whitespace. Refuse to write
// anything that would fail it, so a bad edit can never ship silently.
if (LINE.length < 1 || LINE.length > 280 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate at ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
