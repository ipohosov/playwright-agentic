#!/usr/bin/env node
// Claude Code PostToolUse hook (Write): if the agent CREATED a new .ts file in tests/ or src/
// without the tag on the first line, we send the model a note (exit 2 → stderr goes into Claude's context)
// and it adds the tag itself. This is the "soft" gate while working; the "hard" one is in CI (audit-ai-tags --require-tag).
import fs from 'node:fs';
import path from 'node:path';

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  const input = JSON.parse(raw || '{}');
  const file = input.tool_input?.file_path;
  if (!file || !/\.ts$/.test(file)) process.exit(0);
  const rel = path.relative(input.cwd ?? process.cwd(), path.resolve(input.cwd ?? process.cwd(), file)).replaceAll('\\', '/');
  if (!/^(tests|src)\//.test(rel) || !fs.existsSync(file)) process.exit(0);
  const first = fs.readFileSync(file, 'utf8').split('\n')[0];
  if (!/\/\/\s*Created By (AI|Human)/.test(first)) {
    console.error(`Governance: ${rel} must start with "// Created By AI" on line 1. Add it now.`);
    process.exit(2);
  }
  process.exit(0);
});
