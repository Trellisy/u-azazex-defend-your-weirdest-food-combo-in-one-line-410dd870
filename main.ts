import { mkdirSync, writeFileSync } from "node:fs";

// Defend Your Weirdest Food Combo in One Line — one line, 1–199 characters.
// The combo: fries in a milkshake. The defense reframes it: hot, salty,
// cold, sweet — not weird at all, but a four-course meal that fits in one
// hand. The argument wins by making the strange sound inevitable.
const LINE =
  "Fries in a milkshake: hot, salty, cold, sweet — it's not weird, it's a four-course meal that fits in one hand.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
