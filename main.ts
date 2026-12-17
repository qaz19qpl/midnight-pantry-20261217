import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const card = [
  "MIDNIGHT PEANUT-CHILI NOODLES + CRISPY CHICKPEAS",
  "10 min, for 1 hungry, one pot + one pan.",
  "",
  "NEED",
  "100g spaghetti or instant noodles",
  "1/2 tin (200g) chickpeas, drained, patted dry",
  "2 tbsp peanut butter + 1 tbsp soy sauce",
  "1 tsp each: vinegar/lime, sugar, chili crisp",
  "1/2 tsp garlic powder; 1 tbsp oil; pinch salt",
  "Handful peas (optional)",
  "",
  "DO IT",
  "1. Boil noodles in salted water till nearly done: ~7 min spaghetti, 3 min instant. Peas in last 1 min. Save mug of water; drain.",
  "2. Meanwhile fry chickpeas in oil + salt, medium-high, 4-5 min, shaking twice, till golden-crisp.",
  "3. Whisk peanut butter, soy, vinegar, sugar, chili, garlic + 2 tbsp hot noodle water to glossy pouring-cream sauce.",
  "4. Off heat, toss noodles in sauce 30 sec; loosen 1 tsp water at a time if thick. Top with chickpeas, extra chili.",
  "",
  "PRO TIP: Pat chickpeas dry in a tea towel while water boils - wet ones steam, never crisp. Don't crowd pan.",
].join("\n") + "\n";

// Gate is 1-1000 characters; the brief asks for 600-950. Fail loudly
// rather than write a card outside the requested range.
const chars = [...card].length;
if (chars < 600 || chars > 950) {
  throw new Error(`recipe card is ${chars} characters, outside 600-950`);
}
if (!card.includes("PRO TIP:")) {
  throw new Error("recipe card is missing its pro tip");
}

const out = "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, card, "utf8");
chmodSync(out, 0o644);
console.log(card);
console.log(`characters: ${[...card].length}`);
