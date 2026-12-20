#!/usr/bin/env node
// Governance gate #2: UI tests contain no "raw" locators — only Page Object methods/fields.
// Allowed: tests/api/** (no pages there), tests/seed.spec.ts.
// A deterministic check is cheaper and more reliable than asking an LLM "not to use locators".
import fs from 'node:fs';
import path from 'node:path';

const FORBIDDEN = [
  /\bpage\.(locator|getBy\w+|\$\$?|click|fill|type|check|selectOption|press)\(/,
  /\belementHandle\b/i,
  /\bpage\.waitForTimeout\(/,
  /\bwaitForLoadState\(\s*['"]networkidle['"]/,
];
const ALLOW = [/^tests[\\/]api[\\/]/, /^tests[\\/]seed\.spec\.ts$/];

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? walk(p) : /\.(spec|test)\.ts$/.test(e.name) ? [p] : [];
  });

const violations = [];
for (const file of walk('tests')) {
  if (ALLOW.some((a) => a.test(file))) continue;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    if (line.trim().startsWith('//')) return;
    for (const re of FORBIDDEN) if (re.test(line)) violations.push(`${file}:${i + 1}: ${line.trim()}`);
  });
}

if (violations.length) {
  console.error('✖ Raw selectors / discouraged APIs in tests (move them into src/pages):');
  for (const v of violations) console.error('  ' + v);
  process.exit(1);
}
console.log('✔ no raw selectors in UI tests');
