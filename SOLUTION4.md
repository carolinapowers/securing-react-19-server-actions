# Solution for Step 4: Add an Authentication Gate to the Server Action

## Task 1: Import the Session Helper

**File:** `app/actions/register.ts`

**Find:**
```typescript
'use server'

import { z } from 'zod'
import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'
```

**Replace with:**
```typescript
'use server'

import { z } from 'zod'
import { getServerSession } from '@/lib/auth'
import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'
```

## Task 2: Reject Unauthenticated Callers

**File:** `app/actions/register.ts`

**Find (inside `registerForEvent`):**
```typescript
  const raw = Object.fromEntries(formData)
```

**Replace with:**
```typescript
  const session = await getServerSession()
  if (!session) {
    return { error: 'Unauthorized' }
  }

  const raw = Object.fromEntries(formData)
```

## Final State of `app/actions/register.ts`

```typescript
'use server'

import { z } from 'zod'
import { getServerSession } from '@/lib/auth'
import { saveRegistration } from '@/lib/data'
import type { RegistrationState } from '@/types'

const registrationSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Enter a valid email address'),
  eventId: z.string().min(1, 'Event ID is required'),
})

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

## Verification

```bash
npm test src/__tests__/step-4/tasks.test.ts
```

All 6 tests should pass.
