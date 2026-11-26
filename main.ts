import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "I have been stuck between floors since Tuesday. " +
  "The maintenance man waved at me. He did not stop.";

// Gate: /output/entry.txt must be 1–120 chars, one line.
if (line.length < 1 || line.length > 120 || line.includes("\n")) {
  throw new Error(`entry length ${line.length} outside 1–120 chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
