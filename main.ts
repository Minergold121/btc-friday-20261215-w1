// Bitcoin Next Friday: One Number, One Reason
//
// One exact USD call for Friday, Dec 18, 2026, with a single mechanism:
// after a sharp selloff into nearby support, losing that support forces
// leveraged-long liquidations into Friday options expiry, and thin
// year-end liquidity turns dealer hedging into additional spot selling.
// The result is a print below support rather than a clean reclaim.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "BTC $41,850 next Friday, Dec 18: losing support liquidates leveraged longs into options expiry, and thin year-end liquidity forces dealer spot selling.";

const OUTPUT_PATH = "/output/entry.txt";

// Gate checks from the competition kit: UTF-8 text, 1-160 characters,
// not only white space. Keep exactly one dollar figure so the call is
// unambiguous and checkable against Friday's print.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if (ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} characters; limit is 160`);
}
const dollarFigures = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (dollarFigures.length !== 1) {
  throw new Error(`entry must carry exactly one USD figure, found ${dollarFigures.length}`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, `${ENTRY}\n`, "utf8");
console.log(ENTRY);
