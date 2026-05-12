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
