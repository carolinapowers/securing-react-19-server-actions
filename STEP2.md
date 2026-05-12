# Step 2: Explore the Unprotected Server Action

In this step, you'll read the starting code to understand exactly what's missing before you fix it. You'll trace how form data flows from the browser into the server action, observe that no validation or authentication checks exist, and confirm the vulnerability by submitting bad data while the dev server is running.

## The Problem with Unprotected Server Actions

React Server Actions are regular async functions that run on the server. Because they are exposed as HTTP `POST` endpoints, anyone who can reach your server can call them directly. Without input validation, a caller can send empty strings, malformed emails, or arbitrary values. Without an authentication check, they can act on behalf of any user.

The starting app has a `registerForEvent` action that trusts every value it receives. Your job in the following steps is to fix that. First, understand the problem.

## Task 1: Review the Server Action

Open `app/actions/register.ts` in your editor and read through the `registerForEvent` function.

- Find the three lines that call `formData.get(...)` and note which field names are read: `name`, `email`, and `eventId`.
- Confirm that the values are passed directly to `saveRegistration` with no checks in between.
- Note that there is no `import` for a validation library and no call to any authentication helper before the data is saved.

### Validation

Run the tests to confirm the file matches the expected structure:

```bash
npm test src/__tests__/step-2/tasks.test.ts
```

The tests pass when:

- `app/actions/register.ts` exports a `registerForEvent` function.
- The function reads `name`, `email`, and `eventId` from `formData`.
- The function contains no Zod import and no call to `getServerSession`.

## Task 2: Test the Vulnerability in the Browser

Start the development server and submit the registration form with invalid data.

- In **Terminal**, run `npm run dev`.
- Open `http://localhost:3000` in your browser.
- Click **Register** on any event card.
- Leave the **Full Name** field empty, type `not-an-email` in **Email Address**, and click **Register Now**.
- Observe that the form submits successfully and returns a success confirmation, even though the data is invalid.
- Stop the server when done (`Ctrl+C`).

### Validation

The submission completes and the success message appears. No error is shown for the empty name or the malformed email address.

## Task 3: Inspect the Form Structure

Open `app/register/page.tsx` and find the `<form>` element.

- Locate the three `<input>` elements inside the form.
- Read the `name` attribute on each one: `name`, `email`, and `eventId`.
- Note that `eventId` is a hidden field populated from the URL query parameter.
- Confirm that these three values are the exact fields the server action receives via `FormData`.

### Validation

Run the tests again to verify the form fields match what the action expects:

```bash
npm test src/__tests__/step-2/tasks.test.ts
```

The tests pass when:

- `app/register/page.tsx` contains an input with `name="name"`.
- `app/register/page.tsx` contains an input with `name="email"`.
- `app/register/page.tsx` contains an input or hidden field with `name="eventId"`.

## Summary

You've confirmed that `registerForEvent` extracts three fields from `FormData` and writes them to the database with no validation or authentication checks. The form that submits these fields uses the field names `name`, `email`, and `eventId`.

In the next step, you'll define a Zod schema that describes what valid input looks like and use it to reject bad data before it reaches `saveRegistration`.

Continue to Step 3: Validate FormData with a Zod Schema
