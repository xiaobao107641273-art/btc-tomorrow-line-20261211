// BTC Tomorrow entry: date, level, trigger, path, falsifier in one line.
// Deterministic, no network; writes exactly that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const call =
  "Dec 13 close: $47,150. Trigger: rejection at $47,800; path: fade to $46,800, dip-buyers defend the weekly open; invalid above $48,400 on rising volume.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
