import { cookies } from 'next/headers'

export interface Session {
  user: {
    name: string
    email: string
  }
}

export async function getServerSession(): Promise<Session | null> {
  const cookieStore = await cookies()
  const sessionCookie = cookieStore.get('session')

  if (!sessionCookie) {
    return null
  }

  try {
    return JSON.parse(sessionCookie.value) as Session
  } catch {
    return null
  }
}
