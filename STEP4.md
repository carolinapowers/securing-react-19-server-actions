# Step 4: Add an Authentication Gate to the Server Action

In this step, you'll add an authentication check to `registerForEvent` that runs before any validation or database writes. If the caller has no active session, the action returns an unauthorized error immediately. This ensures that even a direct `POST` request to the action endpoint is rejected unless the caller is signed in.

## Why the Auth Check Must Come First

The Zod schema you added in Step 3 validates input. Authentication is a separate concern: it verifies identity. These checks belong in a specific order. If you validate input before checking identity, you do unnecessary work on behalf of unknown callers. Checking authentication first fails fast, gives away no internal error details, and keeps the logic easy to audit.

## Task 1: Import the Session Helper

Add the `getServerSession` import to `app/actions/register.ts`.

- At the top of `app/actions/register.ts`, import `getServerSession` from `@/lib/auth`:

  ```typescript
  import { getServerSession } from '@/lib/auth'
  ```

  Place this import alongside the existing imports, before the schema definition.

- Open `lib/auth.ts` and confirm that `getServerSession` reads a session cookie and returns `null` when no cookie is present. This is the value you will check inside the action.

### Validation

```bash
npm test src/__tests__/step-4/tasks.test.ts
```

The tests pass when `app/actions/register.ts` imports `getServerSession` from `@/lib/auth`.

## Task 2: Reject Unauthenticated Callers

Add the auth gate as the first statement inside `registerForEvent`, before the Zod validation block.

- Inside `registerForEvent`, add the following as the very first lines of the function body:

  ```typescript
  const session = await getServerSession()
  if (!session) {
    return { error: 'Unauthorized' }
  }
  ```

  The function should now read session, check it, and only proceed to validation if a session exists.

The complete updated function body should look like this:

```typescript
export async function registerForEvent(
  _prevState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const session = await getServerSession()
  if (!session) {
    return { error: 'Unauthorized' }
  }

  const raw = Object.fromEntries(formData)
  const result = registrationSchema.safeParse(raw)

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors }
  }

  await saveRegistration(result.data)
  return { success: true }
}
```

### Validation

```bash
npm test src/__tests__/step-4/tasks.test.ts
```

The tests pass when:

- `registerForEvent` calls `getServerSession` inside the function body.
- The action returns `{ error: 'Unauthorized' }` before reaching the Zod block.

## Task 3: Verify the Gate Works End-to-End

Confirm the auth gate works by testing the signed-out and signed-in states in the browser.

- In **Terminal**, start the dev server:

  ```bash
  npm run dev
  ```

- Open `http://localhost:3000` in your browser. If you are signed in, click the **Sign Out** button in the header.
- Navigate to an event and click **Register**. Submit the form. Confirm the UI displays the `Unauthorized` error message above the form.
- Click **Sign In** in the header, enter any name and email address, and sign in.
- Return to the registration page and submit valid data. Confirm the registration succeeds and the success message appears.
- Stop the server when done (`Ctrl+C`).

### Validation

The unauthorized error appears for signed-out users, and valid submissions succeed for signed-in users.

## Summary

`registerForEvent` now checks the caller's session before doing any other work. Unauthenticated callers receive an `Unauthorized` error immediately. Authenticated callers proceed through Zod validation and then to the database write.

The lab is complete. Your server action now validates its inputs with a Zod schema and verifies the caller's identity on every request.
