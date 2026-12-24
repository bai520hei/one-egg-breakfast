import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const title: string = "One Egg, One Seriously Upgraded Breakfast";
const line: string =
  "Fry the egg in miso butter and spoon the foaming butter over the white, then slide it onto toast: salty-sweet, nutty, jammy, restaurant-level in three minutes.";

console.log(line);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "dossier.json"),
  JSON.stringify({ title, line }, null, 2) + "\n",
  "utf8",
);
