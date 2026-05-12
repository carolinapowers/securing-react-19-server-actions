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
