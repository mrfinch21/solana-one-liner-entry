import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Solana One-Liner Open — a first-timer pitch for the network, not
// the coin: sub-second settlement for a fraction of a cent, while the
// bank is still looking for a pen.
const line =
  "Your payment clears before you finish blinking — Solana settles in under a second for a fraction of a cent, while your bank is still looking for a pen.";

// The gate requires 1–200 characters of UTF-8 text, not only whitespace.
// Fail loudly instead of ever writing an invalid entry.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`line must be 1-200 chars, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Read the file back and refuse to finish unless it round-trips exactly:
// a silently wrong artifact would fail the gate and waste the entry.
if (readFileSync("/output/entry.txt", "utf8") !== line) {
  throw new Error("entry.txt did not round-trip");
}
