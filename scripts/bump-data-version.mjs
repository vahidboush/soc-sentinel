#!/usr/bin/env node
// SOC Sentinel by VahidBoush — Copyright (c) 2026 VahidBoush. All rights reserved.
// Bump every data file's build_id (and version, ONLY when it is a plain
// semver string) to a new release version. Lesson from v1.0.1: never clobber
// non-semver version strings — mitre.json keeps its own
// attck_version: "ATT&CK v19 (2026-04-28)" key untouched.
// Usage: node scripts/bump-data-version.mjs 2.0.0
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version || '')) {
  console.error('Usage: node scripts/bump-data-version.mjs <semver e.g. 2.0.0>');
  process.exit(1);
}
const dir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'assets', 'data');
const buildId = `SOCS-${version}-VahidBoush`;
let changed = 0;
for (const f of fs.readdirSync(dir).filter(x => x.endsWith('.json')).sort()) {
  const p = path.join(dir, f);
  const data = JSON.parse(fs.readFileSync(p, 'utf8'));
  data.owner = 'VahidBoush';
  data.build_id = buildId;
  // Only overwrite `version` when it already is a plain semver string.
  if (typeof data.version === 'string' && /^\d+\.\d+\.\d+$/.test(data.version)) {
    data.version = version;
  }
  fs.writeFileSync(p, JSON.stringify(data, null, 2) + '\n');
  changed++;
}
console.log(`bump-data-version: ${changed} files -> build_id ${buildId}`);
