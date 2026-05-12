'use client'

import { use, useActionState } from 'react'
import Link from 'next/link'
import { registerForEvent } from '@/app/actions/register'
import { events } from '@/lib/data'
import type { RegistrationState } from '@/types'

export default function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ eventId?: string }>
}) {
  const params = use(searchParams)
  const eventId = params.eventId ?? ''
  const event = events.find((e) => e.id === eventId)

  const [state, action, pending] = useActionState<RegistrationState, FormData>(
    registerForEvent,
    null,
  )

  if (state?.success) {
    return (
      <main className="max-w-lg mx-auto px-4 sm:px-6 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
          <div className="text-5xl mb-4">&#10003;</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">You&apos;re registered!</h2>
          <p className="text-gray-500 mb-6">
            {event ? (
              <>
                We&apos;ll see you at <span className="font-semibold">{event.title}</span>.
              </>
            ) : (
              'Your registration was received.'
            )}
          </p>
          <Link
            href="/"
            className="inline-block text-sm font-semibold bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Back to Events
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="max-w-lg mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <Link href="/" className="text-sm text-indigo-600 hover:underline">
          &larr; Back to Events
        </Link>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Register for Event</h1>
        {event && (
          <p className="text-gray-500 text-sm mb-6">
            {event.title} &middot; {event.location}
          </p>
        )}

        {state?.error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
            {state.error}
          </div>
        )}

        <form action={action} className="space-y-5">
          <input type="hidden" name="eventId" value={eventId} />

          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Jane Smith"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {state?.errors?.name && (
              <p className="text-red-500 text-xs mt-1">{state.errors.name[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="text"
              name="email"
              placeholder="jane@example.com"
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            {state?.errors?.email && (
              <p className="text-red-500 text-xs mt-1">{state.errors.email[0]}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 disabled:opacity-60 transition-colors"
          >
            {pending ? 'Registering…' : 'Register Now'}
          </button>
        </form>
      </div>
    </main>
  )
}
