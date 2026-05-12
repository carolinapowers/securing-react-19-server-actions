export interface Event {
  id: string
  title: string
  date: string
  time: string
  location: string
  description: string
  capacity: number
  registered: number
  category: string
}

export interface Registration {
  name: string
  email: string
  eventId: string
}

export type RegistrationState = {
  success?: boolean
  error?: string
  errors?: {
    name?: string[]
    email?: string[]
    eventId?: string[]
  }
} | null
