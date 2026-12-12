import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const review =
  "4/5: My human apologizes to the Roomba he kicked, calls my 6 a.m. bathroom-door stare 'dramatic,' yet warms my blanket in the dryer nightly. Awful management; unbeatable heated bedding. Would renew.";

const outputPath = "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, review, "utf8");
