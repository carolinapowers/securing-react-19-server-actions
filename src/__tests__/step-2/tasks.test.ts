import { describe, it, expect } from 'vitest';
import { ast, includes, query } from '@phenomnomnominal/tsquery';
import { readFile } from '../../lib/helpers.js';

// ─── Task 1: Review the Server Action ────────────────────────────────────────

describe('Step 2 – Task 1: Review the Server Action', () => {
  const actionFile = readFile('app/actions/register.ts');
  const actionAst = ast(actionFile, 'ts');

  it('app/actions/register.ts exports a registerForEvent function @2.1', () => {
    const result = includes(actionAst, 'Identifier[name="registerForEvent"]');
    expect(
      result,
      'Open app/actions/register.ts and locate the registerForEvent function.',
    ).toBe(true);
  });

  it('registerForEvent reads "name" from FormData @2.2', () => {
    const result = includes(actionAst, 'StringLiteral[value="name"]');
    expect(
      result,
      'The registerForEvent function should call formData.get("name") to read the name field.',
    ).toBe(true);
  });

  it('registerForEvent reads "email" from FormData @2.3', () => {
    const result = includes(actionAst, 'StringLiteral[value="email"]');
    expect(
      result,
      'The registerForEvent function should call formData.get("email") to read the email field.',
    ).toBe(true);
  });

  it('registerForEvent reads "eventId" from FormData @2.4', () => {
    const result = includes(actionAst, 'StringLiteral[value="eventId"]');
    expect(
      result,
      'The registerForEvent function should call formData.get("eventId") to read the eventId field.',
    ).toBe(true);
  });

  it('registerForEvent does not import zod (no validation yet) @2.5', () => {
    const result = includes(actionAst, 'ImportDeclaration StringLiteral[value="zod"]');
    expect(
      result,
      'The starting action should not import zod. You will add validation in Step 3.',
    ).toBe(false);
  });

  it('registerForEvent does not call getServerSession (no auth yet) @2.6', () => {
    const result = includes(actionAst, 'Identifier[name="getServerSession"]');
    expect(
      result,
      'The starting action should not call getServerSession. You will add authentication in Step 4.',
    ).toBe(false);
  });
});

// ─── Task 3: Inspect the Form Structure ──────────────────────────────────────

describe('Step 2 – Task 3: Inspect the Form Structure', () => {
  const pageFile = readFile('app/register/page.tsx');
  const pageAst = ast(pageFile, 'tsx');

  function hasJsxAttributeWithValue(value: string): boolean {
    // Find all JsxAttribute nodes whose full text is exactly `name="<value>"`
    const attrs = query(pageAst, 'JsxAttribute');
    return attrs.some((node) => node.getText() === `name="${value}"`);
  }

  it('app/register/page.tsx has an input with name="name" @2.7', () => {
    const result = hasJsxAttributeWithValue('name');
    expect(
      result,
      'Open app/register/page.tsx and find the <input> element whose name attribute is "name".',
    ).toBe(true);
  });

  it('app/register/page.tsx has an input with name="email" @2.8', () => {
    const result = hasJsxAttributeWithValue('email');
    expect(
      result,
      'Open app/register/page.tsx and find the <input> element whose name attribute is "email".',
    ).toBe(true);
  });

  it('app/register/page.tsx has a field with name="eventId" @2.9', () => {
    const result = hasJsxAttributeWithValue('eventId');
    expect(
      result,
      'Open app/register/page.tsx and find the hidden <input> whose name attribute is "eventId".',
    ).toBe(true);
  });
});
