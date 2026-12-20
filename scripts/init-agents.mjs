#!/usr/bin/env node
// Safe wrapper around `npx playwright init-agents`.
// Problem (verified on Playwright 1.66): init-agents OVERWRITES .mcp.json,
// leaving only "playwright-test" — our "requirements" server disappears.
// The wrapper saves the existing servers and merges them back.
//
// Usage: node scripts/init-agents.mjs [--loop=claude|codex|copilot|opencode|vscode]
import fs from 'node:fs';
import { execSync } from 'node:child_process';

const loop = process.argv.find((a) => a.startsWith('--loop='))?.split('=')[1] ?? 'claude';
const before = fs.existsSync('.mcp.json') ? JSON.parse(fs.readFileSync('.mcp.json', 'utf8')) : { mcpServers: {} };

execSync(`npx playwright init-agents --loop=${loop} --project=chromium`, { stdio: 'inherit' });

if (fs.existsSync('.mcp.json')) {
  const after = JSON.parse(fs.readFileSync('.mcp.json', 'utf8'));
  after.mcpServers = { ...before.mcpServers, ...after.mcpServers };
  fs.writeFileSync('.mcp.json', JSON.stringify(after, null, 2) + '\n');
  console.log('✔ .mcp.json merged, servers:', Object.keys(after.mcpServers).join(', '));
}
