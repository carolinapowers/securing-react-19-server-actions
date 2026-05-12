import { describe, it, expect } from 'vitest';
import { ast, includes } from '@phenomnomnominal/tsquery';
import { readFile } from '../../lib/helpers.js';

// ─── Task 1: Import the Session Helper ───────────────────────────────────────

describe('Step 4 – Task 1: Import the Session Helper', () => {
  const actionFile = readFile('app/actions/register.ts');
  const actionAst = ast(actionFile, 'ts');

  it('app/actions/register.ts imports getServerSession from @/lib/auth @4.1', () => {
    const result = includes(
      actionAst,
      'ImportDeclaration StringLiteral[value="@/lib/auth"]',
    );
    expect(
      result,
      'Add `import { getServerSession } from "@/lib/auth"` to app/actions/register.ts.',
    ).toBe(true);
  });

  it('the import includes getServerSession @4.2', () => {
    const result = includes(
      actionAst,
      'ImportSpecifier Identifier[name="getServerSession"]',
    );
    expect(
      result,
      'Import getServerSession by name: `import { getServerSession } from "@/lib/auth"`.',
    ).toBe(true);
  });
});

// ─── Task 2: Reject Unauthenticated Callers ──────────────────────────────────

describe('Step 4 – Task 2: Reject Unauthenticated Callers', () => {
  const actionFile = readFile('app/actions/register.ts');
  const actionAst = ast(actionFile, 'ts');

  it('registerForEvent calls getServerSession @4.3', () => {
    const result = includes(
      actionAst,
      'CallExpression Identifier[name="getServerSession"]',
    );
    expect(
      result,
      'Call `await getServerSession()` as the first statement inside registerForEvent.',
    ).toBe(true);
  });

  it('the action returns an Unauthorized error when session is null @4.4', () => {
    const result = includes(
      actionAst,
      'StringLiteral[value="Unauthorized"]',
    );
    expect(
      result,
      'Return `{ error: "Unauthorized" }` when getServerSession() returns null.',
    ).toBe(true);
  });

  it('the auth check appears before the Zod safeParse call @4.5', () => {
    const sessionIdx = actionFile.indexOf('getServerSession');
    const safeParseIdx = actionFile.indexOf('safeParse');
    const result = sessionIdx !== -1 && safeParseIdx !== -1 && sessionIdx < safeParseIdx;
    expect(
      result,
      'Place the `await getServerSession()` call before `registrationSchema.safeParse(raw)` inside registerForEvent.',
    ).toBe(true);
  });

  it('the Zod validation from Step 3 is still present @4.6', () => {
    const result = includes(
      actionAst,
      'Identifier[name="registrationSchema"]',
    );
    expect(
      result,
      'Keep the registrationSchema and safeParse call from Step 3 — only add the auth check before it.',
    ).toBe(true);
  });
});
