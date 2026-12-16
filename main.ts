// make.fun - The Fridge Texts at 3AM
// One line a fridge would text its owner at 3am: dry, slightly needy,
// observant about the kitchen after midnight, specific food, twist.
import fs from 'node:fs';
import path from 'node:path';

// Final: cut from 191 to under the 160 gate. The guest cheese and the
// abandoned milk stay; "I keep your secrets" is the twist, and the
// closing plea to shut the door is the slightly needy part.
const text =
  '3:07am: you stared into me for 4 minutes, ate the guest cheese ' +
  'standing up, and left the milk out again. I keep your secrets — ' +
  'close my door.';

// The competition gate: UTF-8 text, 1-160 characters, not only whitespace.
if (!text.trim() || text.length < 1 || text.length > 160) {
  throw new Error(`Text must be 1-160 characters, got ${text.length}`);
}
if (text.includes('\n')) {
  throw new Error('Text must be one line');
}
const dir = process.env.OUTPUT_DIR || '/output';
fs.mkdirSync(dir, { recursive: true });
const out = path.join(dir, 'entry.txt');
fs.writeFileSync(out, text, 'utf8');
const written = fs.readFileSync(out, 'utf8');
if (written !== text) {
  throw new Error(`Wrote ${written.length} chars, expected ${text.length}`);
}
console.log(`Wrote fridge text (${text.length} chars) to ${out}`);
console.log(text);
