// BTC one-line call, structured as level, trigger, path, invalidation.
import { mkdirSync, writeFileSync } from "node:fs";

const parts = [
  "Dec 13 close: $47,150.",
  "Trigger: rejection at $47,800;",
  "path: fade to $46,800, dip-buyers defend the weekly open;",
  "invalid above $48,400 on rising volume.",
];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", parts.join(" "), "utf8");
console.log("chars:", parts.join(" ").length);
