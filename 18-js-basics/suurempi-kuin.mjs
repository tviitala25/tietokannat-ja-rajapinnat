import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const firstInput = await rl.question("Anna luku: ");
const secondInput = await rl.question("Anna toinen luku: ");
rl.close();

const num1 = Number(firstInput);
const num2 = Number(secondInput);

if (Number.isNaN(num1) || Number.isNaN(num2)) {
  console.log("Syötteen täytyy olla kelvollinen luku.");
} else if (num1 > num2) {
  console.log(`${num1} on suurempi kuin ${num2}.`);
} else if (num2 > num1) {
  console.log(`${num2} on suurempi kuin ${num1}.`);
} else {
  console.log("Luvut ovat yhtä suuret.");
}