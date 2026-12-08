// One-Shot TypeScript Prompt Formula — make.fun entry
// (u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).
//
// Writes the reusable prompt formula to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local runs).
// Deterministic: the same code always writes the same bytes.
// No network, no clock, no randomness, standard library only.
//
// Local run:
//   MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = `You are a senior TypeScript engineer. Build [APP]: [ONE-LINE GOAL], for [WHO]. Must-have: [LIST]. Stack: TypeScript 5 strict, [FRAMEWORK]; no new deps without asking.

Rules — all non-negotiable:
1. Strict types everywhere: no any, no casts, no @ts-ignore/@ts-expect-error, no non-null assertions. Model states as discriminated unions; validate unknown input at the boundary (zod or guards).
2. Handle every failure: no silent catch, no unhandled promise, no TODO/FIXME left in. Every error carries context and a user-safe message.
3. Test the logic: one unit test per pure function and edge case; run them.
4. Ship gate: \`npm run build\` (tsc --noEmit, zero errors) and \`npm run lint\` must both pass clean. If either fails, fix the code, never the config.

Before calling it done, verify: run build, lint and tests; fix every failure; then show (a) the commands run, (b) their outputs, (c) the three riskiest edge cases and how each is handled. If anything is ambiguous, stop and ask — never guess.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
