# Securing React 19 Server Actions

**Duration**: 45-60 minutes

## Description

In this lab, you'll harden a Next.js 15 application that uses React 19 Server Actions to process user-submitted forms. You'll integrate Zod to validate and sanitize incoming `FormData` before it reaches business logic, and you'll add server-side authentication gates that reject unauthorized callers entirely.

The starting app is a community event registration platform. When you first run it, the registration form submits data directly to a Server Action with no validation or auth checks — a malicious user could send empty fields, malformed email addresses, or register on behalf of other users. By the end of the lab, every action validates its inputs with a Zod schema and verifies the caller's session before processing any request.

## Prerequisites

- Familiarity with React components and hooks (including `useState` and `useEffect`)
- Basic understanding of Next.js App Router, Server Components, and the `"use server"` directive
- Comfort reading and writing TypeScript (types, interfaces, generics)
- Node.js 20+ and npm installed on your machine
- Awareness of HTML forms and the `FormData` API

## Application Overview

In this lab, you'll harden a Next.js 15 application that uses React 19 Server Actions to process user-submitted forms. You'll integrate Zod to validate and sanitize incoming `FormData` before it reaches business logic, and you'll add server-side authentication gates that reject unauthorized callers entirely.

The starting app is a community event registration platform. When you first run it, the registration form submits data directly to a Server Action with no validation or auth checks — a malicious user could send empty fields, malformed email addresses, or register on behalf of other users. By the end of the lab, every action validates its inputs with a Zod schema and verifies the caller's session before processing any request.

## Main Scenario Tasks

### Step 2: Explore the Unprotected Server Action

Open `app/actions/register.ts` and review the `registerForEvent` function
    - Locate where `FormData` fields are extracted and passed directly to the database helper
    - Note the absence of any input checks or authentication verification
  - Submit the registration form with invalid data to observe the problem
    - Start the dev server and open the event registration page in your browser
    - Submit the form with an empty name field and an invalid email address to confirm the action accepts any input
  - Review the existing form component to understand what data is submitted
    - Open `app/register/page.tsx` and inspect the `<form>` elements and their `name` attributes
    - Confirm the three fields sent to the action: `name`, `email`, and `eventId`

**Tasks:**
- Open `app/actions/register
- ts` and review the `registerForEvent` function
- Locate where `FormData` fields are extracted and passed directly to the database helper
- Note the absence of any input checks or authentication verification
- Submit the registration form with invalid data to observe the problem
- Start the dev server and open the event registration page in your browser
- Submit the form with an empty name field and an invalid email address to confirm the action accepts any input
- Review the existing form component to understand what data is submitted
- Open `app/register/page
- tsx` and inspect the `<form>` elements and their `name` attributes
- Confirm the three fields sent to the action: `name`, `email`, and `eventId`

### Step 3: Validate FormData with a Zod Schema

Define a Zod schema that describes valid registration input
    - Import `z` from `zod` at the top of `app/actions/register.ts`
    - Create a `registrationSchema` constant using `z.object` with rules for `name` (non-empty string), `email` (valid email format), and `eventId` (non-empty string)
  - Extract and parse the incoming `FormData` against the schema
    - Build a plain object from the `FormData` parameter using `Object.fromEntries`
    - Call `registrationSchema.safeParse` on that object and store the result
  - Return structured validation errors when parsing fails
    - Check the `success` property on the `safeParse` result
    - When `success` is `false`, return `{ errors: result.error.flatten().fieldErrors }` so the client can display per-field messages
  - Display validation errors in the registration form
    - Update `app/register/page.tsx` to read the `errors` property from the action's return value
    - Render each field error below its input using a `<p>` element with the `text-red-500` class

**Tasks:**
- Define a Zod schema that describes valid registration input
- Import `z` from `zod` at the top of `app/actions/register
- ts`
- Create a `registrationSchema` constant using `z
- object` with rules for `name` (non-empty string), `email` (valid email format), and `eventId` (non-empty string)
- Extract and parse the incoming `FormData` against the schema
- Build a plain object from the `FormData` parameter using `Object
- fromEntries`
- Call `registrationSchema
- safeParse` on that object and store the result
- Return structured validation errors when parsing fails
- Check the `success` property on the `safeParse` result
- When `success` is `false`, return `{ errors: result
- fieldErrors }` so the client can display per-field messages
- Display validation errors in the registration form
- Update `app/register/page
- tsx` to read the `errors` property from the action's return value
- Render each field error below its input using a `<p>` element with the `text-red-500` class

### Step 4: Add an Authentication Gate to the Server Action

Import the session helper at the top of the action file
    - Add `import { getServerSession } from "@/lib/auth"` to `app/actions/register.ts`
    - Review `lib/auth.ts` briefly to understand that `getServerSession` returns `null` when no session exists
  - Reject unauthenticated callers before any other processing
    - Call `await getServerSession()` as the first statement inside `registerForEvent`
    - Return `{ error: "Unauthorized" }` immediately when the result is `null`, before reaching the Zod validation block
  - Verify the gate works end-to-end in the browser
    - Sign out of the app using the **Sign Out** button in the header
    - Attempt to submit the registration form and confirm the UI displays the unauthorized error message
    - Sign back in and submit valid data to confirm a successful registration still works

**Tasks:**
- Import the session helper at the top of the action file
- Add `import { getServerSession } from "@/lib/auth"` to `app/actions/register
- ts`
- Review `lib/auth
- ts` briefly to understand that `getServerSession` returns `null` when no session exists
- Reject unauthenticated callers before any other processing
- Call `await getServerSession()` as the first statement inside `registerForEvent`
- Return `{ error: "Unauthorized" }` immediately when the result is `null`, before reaching the Zod validation block
- Verify the gate works end-to-end in the browser
- Sign out of the app using the **Sign Out** button in the header
- Attempt to submit the registration form and confirm the UI displays the unauthorized error message
- Sign back in and submit valid data to confirm a successful registration still works
