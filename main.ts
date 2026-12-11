// btc-tomorrow-line-20261211
// make.fun entry for u-bryanphan-btc-tomorrow-the-sharpest-one-line-call-ce5a0d76
// Writes exactly one line to /output/entry.txt. Deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
const LINE = "BTC closes tomorrow at $49,300: a hotter core PCE print pushes the 10Y above 4.6%, draining bids until miners sell into thin weekend books.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
