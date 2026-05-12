# Step 3: Validate FormData with a Zod Schema

In this step, you'll add input validation to the `registerForEvent` server action. You'll define a Zod schema that describes what valid registration data looks like, parse the incoming `FormData` against it, and return structured error messages when the data doesn't meet the rules. Then you'll update the registration form to display those per-field errors to the user.

## Why Validate on the Server?

Client-side validation (HTML `required`, `type="email"`, etc.) is easy to bypass. A user can disable JavaScript, use `curl`, or send a raw `POST` request directly to your server action. Zod runs on the server, where the caller has no control, so it's the only validation you can truly rely on.

## Task 1: Install Zod and Define the Schema

Install the `zod` package and add a validation schema to `app/actions/register.ts`.

- In **Terminal**, install Zod:

  ```bash
  npm install zod
  ```

- At the top of `app/actions/register.ts`, import `z` from `zod`:

  ```typescript
  import { z } from 'zod'
  ```

- Below the imports and above the `registerForEvent` function, add a `registrationSchema` constant:

  ```typescript
  const registrationSchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Enter a valid email address'),
    eventId: z.string().min(1, 'Event ID is required'),
  })
  ```

### Validation

Run the tests to confirm the schema is in place:

```bash
npm test src/__tests__/step-3/tasks.test.ts
```

The tests pass when:

- `app/actions/register.ts` imports `z` from `zod`.
- A `registrationSchema` constant using `z.object` exists in the file.
- The schema includes rules for `name`, `email`, and `eventId`.

## Task 2: Parse FormData and Return Validation Errors

Replace the raw `formData.get` calls with a `safeParse` call against the schema.

- Inside `registerForEvent`, replace the three individual `formData.get` lines with a single object built from `Object.fromEntries`:

  ```typescript
  const raw = Object.fromEntries(formData)
  const result = registrationSchema.safeParse(raw)
  ```

- Check the `success` property and return field errors when validation fails:

  ```typescript
  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors }
  }
  ```

- Update the `saveRegistration` call to use the validated data from `result.data`:

  ```typescript
  await saveRegistration(result.data)
  ```

The complete updated function body should look like this:

```typescript
export async function registerForEvent(
  _prevState: RegistrationState,
  formData: FormData,
): Promise<RegistrationState> {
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
npm test src/__tests__/step-3/tasks.test.ts
```

The tests pass when:

- `registrationSchema.safeParse` is called inside `registerForEvent`.
- The action returns `{ errors: ... }` when validation fails.
- The action calls `saveRegistration` with `result.data`.

## Task 3: Display Errors in the Registration Form

Update `app/register/page.tsx` to read the `errors` property from the action state and render per-field error messages.

- After the `name` input, add a paragraph that displays the first name error when it exists:

  ```tsx
  {state?.errors?.name && (
    <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
  )}
  ```

- After the `email` input, add the same pattern for the email error:

  ```tsx
  {state?.errors?.email && (
    <p className="text-red-500 text-xs mt-1">{state.errors.email[0]}</p>
  )}
  ```

### Validation

```bash
npm test src/__tests__/step-3/tasks.test.ts
```

The tests pass when:

- `app/register/page.tsx` contains elements with the `text-red-500` class.
- The errors are read from `state?.errors?.name` and `state?.errors?.email`.

## Summary

You've added server-side validation to `registerForEvent` using a Zod schema. The action now rejects empty names, malformed emails, and missing event IDs before any data reaches `saveRegistration`. The registration form displays per-field error messages returned from the action.

In the next step, you'll add an authentication gate that rejects callers who aren't signed in.

Continue to Step 4: Add an Authentication Gate to the Server Action
