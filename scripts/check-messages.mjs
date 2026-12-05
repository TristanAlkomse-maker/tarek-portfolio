// Verifies that en.json and ar.json contain exactly the same keys.
import { readFileSync } from 'node:fs';
const flat = (o, p = '') => Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? flat(v, `${p}${k}.`) : [`${p}${k}`]));
const en = new Set(flat(JSON.parse(readFileSync('messages/en.json', 'utf8'))));
const ar = new Set(flat(JSON.parse(readFileSync('messages/ar.json', 'utf8'))));
const missingAr = [...en].filter((k) => !ar.has(k));
const missingEn = [...ar].filter((k) => !en.has(k));
if (missingAr.length || missingEn.length) {
  console.error({ missingAr, missingEn });
  process.exit(1);
}
console.log(`messages OK: ${en.size} keys in both locales`);
