// BTC Tomorrow entry: date, level, trigger, mechanism, falsifier in one line.
// Deterministic, no network; writes exactly that line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const call =
  "BTC closes tomorrow at $49,300: a hotter core PCE print pushes the 10Y above 4.6%, draining bids until miners sell into thin weekend books.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
