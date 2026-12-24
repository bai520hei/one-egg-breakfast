import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const title: string = "One Egg, One Seriously Upgraded Breakfast";
const line: string =
  "Fry the egg in miso butter and baste the white with the foaming butter, then slide it onto toast: salty-sweet, nutty, jammy, restaurant-level in three minutes.";

// Brief guard: one plain-text line, under 180 characters, no URLs or
// hashtags. Fail loudly rather than submit a line that breaks the rules.
if (line.length >= 180) {
  throw new Error(`Line is ${line.length} characters; the brief allows under 180.`);
}
if (/https?:\/\/|www\./i.test(line)) {
  throw new Error("Line contains a URL; the brief allows plain text only.");
}
if (line.includes("#")) {
  throw new Error("Line contains a hashtag; the brief allows plain text only.");
}

console.log(line);

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(
  join(outputDir, "dossier.json"),
  JSON.stringify({ title, line }, null, 2) + "\n",
  "utf8",
);
