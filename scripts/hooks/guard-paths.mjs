#!/usr/bin/env node
// Claude Code PreToolUse hook: a deterministic guardrail.
// Blocks any Edit/Write/MultiEdit outside the allowed directories — above all demo-app/
// (in the TAU course the Healer once "fixed" a test by editing the app's HTML).
// A "don't touch the app" prompt is a request. A hook is the law: it always fires.
//
// Protocol: JSON on stdin { tool_name, tool_input: { file_path, ... }, cwd, ... }.
// exit 2 + message on stderr => the tool call is blocked and the model sees the message.
import path from 'node:path';

const ALLOWED = ['tests/', 'src/', 'specs/', 'test-artifacts/', 'prompts/'];
const PROTECTED_HINT = {
  'demo-app/': 'This is the APPLICATION UNDER TEST. Never change it to make a test pass. Report the defect instead (create_incident).',
  'requirements/': 'Requirements are changed only through the requirements MCP tools, never by editing files.',
  '.claude/': 'Agent/skill definitions are changed by humans only.',
  'scripts/': 'Governance scripts are changed by humans only.',
};

let raw = '';
process.stdin.on('data', (c) => (raw += c));
process.stdin.on('end', () => {
  const input = JSON.parse(raw || '{}');
  const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
  if (!file) process.exit(0);
  const rel = path.relative(input.cwd ?? process.cwd(), path.resolve(input.cwd ?? process.cwd(), file)).replaceAll('\\', '/');

  const hit = Object.keys(PROTECTED_HINT).find((p) => rel.startsWith(p));
  if (hit) {
    console.error(`BLOCKED by guard-paths: ${rel}. ${PROTECTED_HINT[hit]}`);
    process.exit(2);
  }
  if (!rel.startsWith('..') && !ALLOWED.some((p) => rel.startsWith(p))) {
    console.error(`BLOCKED by guard-paths: ${rel} is outside allowed folders (${ALLOWED.join(', ')}).`);
    process.exit(2);
  }
  process.exit(0);
});
