'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import type { Session } from '@/lib/auth'

export async function signIn(formData: FormData): Promise<void> {
  const name = ((formData.get('name') as string) ?? '').trim()
  const email = ((formData.get('email') as string) ?? '').trim()

  if (!name || !email) {
    redirect('/login')
  }

  const session: Session = { user: { name, email } }
  const cookieStore = await cookies()

  cookieStore.set('session', JSON.stringify(session), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7,
    path: '/',
  })

  redirect('/')
}

export async function signOut() {
  const cookieStore = await cookies()
  cookieStore.delete('session')
  redirect('/')
}
