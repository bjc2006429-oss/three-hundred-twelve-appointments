import { mkdirSync, writeFileSync } from "node:fs";

// The alarm clock kept 312 appointments; its owner kept none on purpose.
// Fresh angle, no snooze-button material, ends with a period as required.
const line =
  "I have kept 312 appointments at 5 a.m. this year, and you have kept none of them on purpose.";

if (line.length < 1 || line.length > 140 || !line.endsWith(".")) {
  throw new Error(`entry must be 1-140 characters ending with a period, got ${line.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(line);
