import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const wordInput = await rl.question("Anna sana: ");
rl.close();

const cleaned = wordInput.trim().toLowerCase();
const reversed = cleaned.split("").reverse().join("");

if (cleaned.length === 0) {
  console.log("Et antanut sanaa.");
} else if (cleaned === reversed) {
  console.log(`Sana "${wordInput.trim()}" on palindromi.`);
} else {
  console.log(`Sana "${wordInput.trim()}" ei ole palindromi.`);
}