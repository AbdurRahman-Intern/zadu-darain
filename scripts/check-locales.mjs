// Verifies every locale has exactly the same keys as English.
import { readFileSync } from 'node:fs';

const langs = ['en', 'ar', 'ps', 'fa'];
const load = (l) => JSON.parse(readFileSync(`src/locales/${l}/translation.json`, 'utf8'));
const flatten = (obj, prefix = '') =>
  Object.entries(obj).flatMap(([k, v]) =>
    typeof v === 'object' && v !== null ? flatten(v, `${prefix}${k}.`) : [`${prefix}${k}`],
  );

const base = new Set(flatten(load('en')));
let failed = false;
for (const l of langs.slice(1)) {
  const keys = new Set(flatten(load(l)));
  const missing = [...base].filter((k) => !keys.has(k));
  const extra = [...keys].filter((k) => !base.has(k));
  if (missing.length || extra.length) {
    failed = true;
    console.error(`[${l}] missing: ${missing.join(', ') || '-'} | extra: ${extra.join(', ') || '-'}`);
  } else console.log(`[${l}] OK (${keys.size} keys)`);
}
process.exit(failed ? 1 : 0);
