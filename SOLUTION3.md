# Solution for Step 3: Validate FormData with a Zod Schema

## Task 1: Install Zod and Define the Schema

### 1. Install Zod

```bash
npm install zod
```

### 2. Update `app/actions/register.ts`

**Find:**
```typescript
'use server'

import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'
```

**Replace with:**
```typescript
'use server'

import { z } from 'zod'
import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'

const registrationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Enter a valid email address'),
  eventId: z.string().min(1, 'Event ID is required'),
})
```

## Task 2: Parse FormData and Return Validation Errors

**Find (inside `registerForEvent`):**
```typescript
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const eventId = formData.get('eventId') as string

  await saveRegistration({ name, email, eventId })

  return { success: true }
```

**Replace with:**
```typescript
  const raw = Object.fromEntries(formData)
  const result = registrationSchema.safeParse(raw)

  if (!result.success) {
    return { errors: result.error.flatten().fieldErrors }
  }

  await saveRegistration(result.data)
  return { success: true }
```

## Task 3: Display Errors in the Registration Form

**File:** `app/register/page.tsx`

After the `name` input (before the closing `</div>` of that field group), add:

```tsx
{state?.errors?.name && (
  <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
)}
```

After the `email` input, add:

```tsx
{state?.errors?.email && (
  <p className="text-red-500 text-xs mt-1">{state.errors.email[0]}</p>
)}
```

## Verification

```bash
npm test src/__tests__/step-3/tasks.test.ts
```

All 12 tests should pass.
