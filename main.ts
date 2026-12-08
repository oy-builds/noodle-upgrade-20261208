// One Packet, One Genius Upgrade — writes one vivid noodle-upgrade sentence.
// Node 22, no dependencies. Output: /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Whisk a spoonful of white miso into the broth, then crown the bowl with blistered shishito peppers and toasted sesame oil, turning one packet smoky, salty, and restaurant-grade.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
