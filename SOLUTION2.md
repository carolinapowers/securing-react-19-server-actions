# Solution for Step 2: Explore the Unprotected Server Action

Step 2 is an exploration step. No code changes are required. The tasks guide you to read the existing files and observe the problem firsthand.

## What You Should Have Observed

### Task 1: The Server Action

In `app/actions/register.ts`, the `registerForEvent` function:

```typescript
'use server'

import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'

export async function registerForEvent(
  _prevState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const eventId = formData.get('eventId') as string

  await saveRegistration({ name, email, eventId })

  return { success: true }
}
```

The action:
- Extracts `name`, `email`, and `eventId` directly from `FormData` with no parsing.
- Passes them straight to `saveRegistration` with no validation.
- Has no `import` from `zod` or any validation library.
- Does not call `getServerSession` or any authentication helper.

### Task 2: The Vulnerability in the Browser

When you submit the form with an empty name and `not-an-email` as the email address, the registration succeeds. The server action accepts any input and returns `{ success: true }`.

### Task 3: The Form Structure

In `app/register/page.tsx`, the form sends exactly three fields to the server action:

```tsx
<input type="hidden" name="eventId" value={eventId} />

<input
  id="name"
  type="text"
  name="name"
  ...
/>

<input
  id="email"
  type="text"
  name="email"
  ...
/>
```

The field names `name`, `email`, and `eventId` map directly to the `formData.get(...)` calls in the server action.

## Verification

Run the step 2 tests to confirm the code matches the expected starting state:

```bash
npm test src/__tests__/step-2/tasks.test.ts
```

All 9 tests should pass. These tests confirm:
- `registerForEvent` reads all three fields from `FormData`.
- The action does not import `zod` or call `getServerSession`.
- The form in `app/register/page.tsx` uses the field names `name`, `email`, and `eventId`.
