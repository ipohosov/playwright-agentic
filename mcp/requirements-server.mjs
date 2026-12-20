#!/usr/bin/env node
// Local "Requirements Hub" MCP server — a training replacement for Inflectra SpiraPlan + Spira MCP.
// Storage: requirements/db.json (created from db.seed.json; reset: npm run reset:db).
// Transport: stdio. Wiring: see .mcp.json  ("requirements").
//
// IMPORTANT: a stdio server MUST NOT write anything but JSON-RPC to stdout. Logs go to stderr only.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DB = path.join(root, 'requirements', 'db.json');
const SEED = path.join(root, 'requirements', 'db.seed.json');

const load = () => {
  if (!fs.existsSync(DB)) fs.copyFileSync(SEED, DB);
  return JSON.parse(fs.readFileSync(DB, 'utf8'));
};
const save = (db) => fs.writeFileSync(DB, JSON.stringify(db, null, 2) + '\n');
const ok = (data) => ({ content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data, null, 2) }] });
const fail = (msg) => ({ isError: true, content: [{ type: 'text', text: msg }] });
const nextId = (items, prefix) =>
  `${prefix}-${Math.max(0, ...items.map((i) => Number(i.id.split('-')[1]))) + 1}`;

const server = new McpServer({ name: 'requirements-hub', version: '1.0.0' });

// ---------- READ ----------
server.registerTool(
  'list_requirements',
  {
    title: 'List requirements',
    description: 'List requirements (id, name, type, parentId, number of linked test cases). Optional text filter.',
    inputSchema: { filter: z.string().optional().describe('Case-insensitive substring of name/description') },
    annotations: { readOnlyHint: true },
  },
  async ({ filter }) => {
    const f = filter?.toLowerCase();
    const rows = load().requirements
      .filter((r) => !f || `${r.name} ${r.description}`.toLowerCase().includes(f))
      .map(({ id, name, type, parentId, testCaseIds }) => ({ id, name, type, parentId, coverage: testCaseIds.length }));
    return ok(rows);
  },
);

server.registerTool(
  'get_requirement',
  {
    title: 'Get requirement',
    description: 'Full requirement with description, acceptance criteria and linked test cases.',
    inputSchema: { id: z.string().regex(/^RQ-\d+$/).describe('e.g. RQ-790') },
    annotations: { readOnlyHint: true },
  },
  async ({ id }) => {
    const db = load();
    const r = db.requirements.find((x) => x.id === id);
    if (!r) return fail(`Requirement ${id} not found`);
    return ok({ ...r, testCases: db.testCases.filter((tc) => r.testCaseIds.includes(tc.id)) });
  },
);

server.registerTool(
  'get_test_case',
  {
    title: 'Get test case',
    description: 'Test case with steps, status and related incidents.',
    inputSchema: { id: z.string().regex(/^TC-\d+$/) },
    annotations: { readOnlyHint: true },
  },
  async ({ id }) => {
    const db = load();
    const tc = db.testCases.find((x) => x.id === id);
    if (!tc) return fail(`Test case ${id} not found`);
    return ok({ ...tc, incidents: db.incidents.filter((i) => i.testCaseId === id) });
  },
);

// ---------- WRITE (the agent changes an external system → Claude Code asks for confirmation) ----------
server.registerTool(
  'create_test_case',
  {
    title: 'Create test case',
    description: 'Create a test case linked to a requirement. Use after an automated test exists. Name must be unique.',
    inputSchema: {
      requirementId: z.string().regex(/^RQ-\d+$/),
      name: z.string().min(5),
      steps: z.array(z.object({ action: z.string(), expected: z.string() })).min(1),
      automatedTestPath: z.string().describe('Path of the Playwright spec, e.g. tests/books/add-book-happy.test.ts'),
    },
  },
  async ({ requirementId, name, steps, automatedTestPath }) => {
    const db = load();
    const r = db.requirements.find((x) => x.id === requirementId);
    if (!r) return fail(`Requirement ${requirementId} not found`);
    if (db.testCases.some((tc) => tc.name === name)) return fail(`Test case named "${name}" already exists (idempotency guard)`);
    const tc = {
      id: nextId(db.testCases, 'TC'),
      name,
      requirementId,
      status: 'Not Run',
      automatedTestPath,
      createdBy: 'AI',
      steps: steps.map((s, i) => ({ n: i + 1, ...s })),
    };
    db.testCases.push(tc);
    r.testCaseIds.push(tc.id);
    save(db);
    return ok(tc);
  },
);

server.registerTool(
  'record_test_run',
  {
    title: 'Record test run',
    description: 'Record an execution result of a test case (Passed/Failed/Blocked).',
    inputSchema: {
      testCaseId: z.string().regex(/^TC-\d+$/),
      status: z.enum(['Passed', 'Failed', 'Blocked']),
      notes: z.string().optional(),
    },
  },
  async ({ testCaseId, status, notes }) => {
    const db = load();
    const tc = db.testCases.find((x) => x.id === testCaseId);
    if (!tc) return fail(`Test case ${testCaseId} not found`);
    tc.status = status;
    const run = { id: nextId(db.testRuns.length ? db.testRuns : [{ id: 'TR-0' }], 'TR'), testCaseId, status, notes: notes ?? '', at: new Date().toISOString() };
    db.testRuns.push(run);
    save(db);
    return ok(run);
  },
);

server.registerTool(
  'create_incident',
  {
    title: 'Create incident',
    description: 'Report an application defect found by a test. Only for real app bugs, NOT for broken tests.',
    inputSchema: {
      testCaseId: z.string().regex(/^TC-\d+$/).optional(),
      name: z.string().min(5),
      description: z.string().min(10),
    },
  },
  async ({ testCaseId, name, description }) => {
    const db = load();
    const inc = { id: nextId(db.incidents, 'IN'), name, testCaseId: testCaseId ?? null, status: 'New', createdBy: 'AI', description };
    db.incidents.push(inc);
    save(db);
    return ok(inc);
  },
);

// ---------- RESOURCE + PROMPT (to round out the MCP picture) ----------
server.registerResource(
  'coverage-report',
  'requirements://coverage',
  { title: 'Coverage report', description: 'Requirements without linked test cases', mimeType: 'application/json' },
  async (uri) => {
    const db = load();
    const uncovered = db.requirements.filter((r) => r.type !== 'Epic' && r.testCaseIds.length === 0).map((r) => r.id);
    return { contents: [{ uri: uri.href, text: JSON.stringify({ uncovered }, null, 2) }] };
  },
);

server.registerPrompt(
  'plan-requirement',
  {
    title: 'Plan tests for a requirement',
    description: 'Gap analysis + prioritized Gherkin plan for one requirement',
    argsSchema: { id: z.string() },
  },
  ({ id }) => ({
    messages: [{
      role: 'user',
      content: {
        type: 'text',
        text: `Fetch ${id} with get_requirement. Explore the live app. Produce: gaps, clarifying questions, P0/P1/P2 coverage, Gherkin plan with "# Scenario-XX" ids. Save to specs/${id}.plan.md`,
      },
    }],
  }),
);

await server.connect(new StdioServerTransport());
console.error('[requirements-hub] ready, db =', DB);
