// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Syncs the single-sourced content (repo-root assets/data/*.json) into the
// React Native app (app/src/data/). Run: `npm run sync-data` (from app/).
// The JSON files stay single-sourced at the repo root; never edit the copies
// in src/data by hand — edit assets/data/*.json and re-run this script.
const fs = require('node:fs');
const path = require('node:path');

const SRC = path.resolve(__dirname, '..', '..', 'assets', 'data');
const DST = path.resolve(__dirname, '..', 'src', 'data');

fs.mkdirSync(DST, {recursive: true});
const files = fs.readdirSync(SRC).filter(f => f.endsWith('.json')).sort();
let totalBytes = 0;
for (const f of files) {
  const src = path.join(SRC, f);
  const dst = path.join(DST, f);
  const data = JSON.parse(fs.readFileSync(src, 'utf8'));
  if (data.owner !== 'VahidBoush' || !String(data.build_id || '').startsWith('SOCS-')) {
    throw new Error(`${f}: missing owner/build_id watermark — refusing to sync`);
  }
  fs.writeFileSync(dst, JSON.stringify(data, null, 2) + '\n');
  totalBytes += fs.statSync(dst).size;
}
console.log(`sync-data: ${files.length} files -> src/data/ (${totalBytes} bytes)`);
