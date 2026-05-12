import { describe, it, expect } from 'vitest';
import { ast, includes, query } from '@phenomnomnominal/tsquery';
import { readFile } from '../../lib/helpers.js';

// ─── Task 1: Install Zod and Define the Schema ───────────────────────────────

describe('Step 3 – Task 1: Define the Zod Schema', () => {
  const actionFile = readFile('app/actions/register.ts');
  const actionAst = ast(actionFile, 'ts');

  it('app/actions/register.ts imports z from zod @3.1', () => {
    const result = includes(
      actionAst,
      'ImportDeclaration StringLiteral[value="zod"]',
    );
    expect(
      result,
      'Add `import { z } from "zod"` at the top of app/actions/register.ts.',
    ).toBe(true);
  });

  it('a registrationSchema constant is defined using z.object @3.2', () => {
    const result = includes(actionAst, 'Identifier[name="registrationSchema"]');
    expect(
      result,
      'Define a `registrationSchema` constant using `z.object(...)` in app/actions/register.ts.',
    ).toBe(true);
  });

  it('the schema validates the name field @3.3', () => {
    const result = includes(actionAst, 'PropertyAssignment > Identifier[name="name"]');
    expect(
      result,
      'Add a `name` field to registrationSchema using z.string().min(1, ...).',
    ).toBe(true);
  });

  it('the schema validates the email field with z.string().email() @3.4', () => {
    const result = includes(
      actionAst,
      'PropertyAccessExpression > Identifier[name="email"]',
    );
    expect(
      result,
      'Add an `email` field to registrationSchema using z.string().email(...).',
    ).toBe(true);
  });

  it('the schema validates the eventId field @3.5', () => {
    const result = includes(actionAst, 'PropertyAssignment > Identifier[name="eventId"]');
    expect(
      result,
      'Add an `eventId` field to registrationSchema using z.string().min(1, ...).',
    ).toBe(true);
  });
});

// ─── Task 2: Parse FormData and Return Validation Errors ─────────────────────

describe('Step 3 – Task 2: Parse and Return Errors', () => {
  const actionFile = readFile('app/actions/register.ts');
  const actionAst = ast(actionFile, 'ts');

  it('the action calls safeParse on the schema @3.6', () => {
    const result = includes(actionAst, 'Identifier[name="safeParse"]');
    expect(
      result,
      'Call `registrationSchema.safeParse(raw)` inside registerForEvent to validate the form data.',
    ).toBe(true);
  });

  it('the action calls Object.fromEntries to build the raw object @3.7', () => {
    const result = includes(actionAst, 'Identifier[name="fromEntries"]');
    expect(
      result,
      'Use `Object.fromEntries(formData)` to convert FormData into a plain object before parsing.',
    ).toBe(true);
  });

  it('the action returns an errors object when validation fails @3.8', () => {
    const result = includes(actionAst, 'Identifier[name="fieldErrors"]');
    expect(
      result,
      'Return `{ errors: result.error.flatten().fieldErrors }` when safeParse returns success: false.',
    ).toBe(true);
  });

  it('the action calls saveRegistration with result.data @3.9', () => {
    const nodes = query(actionAst, 'PropertyAccessExpression > Identifier[name="data"]');
    const result = nodes.length > 0;
    expect(
      result,
      'Pass `result.data` to saveRegistration instead of the raw formData.get() values.',
    ).toBe(true);
  });
});

// ─── Task 3: Display Errors in the Registration Form ─────────────────────────

describe('Step 3 – Task 3: Display Errors in the Form', () => {
  const pageFile = readFile('app/register/page.tsx');
  const pageAst = ast(pageFile, 'tsx');

  it('app/register/page.tsx renders name errors with text-red-500 @3.10', () => {
    // Check for text-red-500 class and errors.name reference
    const hasRedClass = includes(
      pageAst,
      'JsxAttribute StringLiteral[value="text-red-500 text-xs mt-1"]',
    );
    const hasRedClassAlt = pageFile.includes('text-red-500');
    expect(
      hasRedClass || hasRedClassAlt,
      'Render name errors below the name input using a <p> element with the `text-red-500` class.',
    ).toBe(true);
  });

  it('app/register/page.tsx reads errors.name from action state @3.11', () => {
    const result = includes(pageAst, 'Identifier[name="errors"]');
    expect(
      result,
      'Read `state?.errors?.name` from the action state and display the first error message.',
    ).toBe(true);
  });

  it('app/register/page.tsx reads errors.email from action state @3.12', () => {
    const result = pageFile.includes('errors?.email') || pageFile.includes('errors.email');
    expect(
      result,
      'Read `state?.errors?.email` from the action state and display the first error message.',
    ).toBe(true);
  });
});
