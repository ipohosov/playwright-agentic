#!/usr/bin/env node
// Governance gate №1: «Five-star review».
// Finds all files with the `// Created By AI` tag in tests/ and src/ and builds a "to review" report.
// Modes:
//   node scripts/audit-ai-tags.mjs                 — report (exit 0)
//   node scripts/audit-ai-tags.mjs --strict        — exit 1 if there are AI files without a review mark
//   node scripts/audit-ai-tags.mjs --require-tag <files...>  — exit 1 if any of the listed NEW files lacks the tag
//
// Tag lifecycle:  `// Created By AI`  →  (a human reviewed it)  →  `// Created By AI | Reviewed-by: <name> <yyyy-mm-dd>`
import fs from 'node:fs';
import path from 'node:path';

const TAG = /\/\/\s*Created By AI/;
const REVIEWED = /\/\/\s*Created By AI\s*\|\s*Reviewed-by:\s*\S+/;
const ROOTS = ['tests', 'src'];
const args = process.argv.slice(2);

const walk = (dir) =>
  fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
        const p = path.join(dir, e.name);
        return e.isDirectory() ? walk(p) : /\.(ts|mjs|js)$/.test(e.name) ? [p] : [];
      })
    : [];

if (args[0] === '--require-tag') {
  const missing = args.slice(1).filter((f) => fs.existsSync(f) && !/\/\/\s*Created By (AI|Human)/.test(fs.readFileSync(f, "utf8").split("\n")[0]));
  if (missing.length) {
    console.error('✖ New files without "// Created By AI" on line 1:\n  ' + missing.join('\n  '));
    console.error('  If a human wrote the file, add "// Created By Human" on line 1 to make it explicit.');
    process.exit(1);
  }
  console.log('✔ all new files carry an authorship tag');
  process.exit(0);
}

const rows = [];
for (const file of ROOTS.flatMap(walk)) {
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  lines.forEach((l, i) => {
    if (TAG.test(l)) rows.push({ file, line: i + 1, reviewed: REVIEWED.test(l) });
  });
}

const pending = rows.filter((r) => !r.reviewed);
console.log(`AI-authored markers: ${rows.length}  (reviewed: ${rows.length - pending.length}, pending review: ${pending.length})`);
for (const r of rows) console.log(`  ${r.reviewed ? '✔' : '•'} ${r.file}:${r.line}`);

if (args.includes('--strict') && pending.length) {
  console.error(`\n✖ ${pending.length} AI marker(s) are not reviewed. A human must review and append "| Reviewed-by: <name> <date>".`);
  process.exit(1);
}
