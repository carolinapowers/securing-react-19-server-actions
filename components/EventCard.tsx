import Link from 'next/link'
import type { Event } from '@/types'

const categoryColors: Record<string, string> = {
  Community: 'bg-green-100 text-green-800',
  Tech: 'bg-blue-100 text-blue-800',
  Volunteer: 'bg-orange-100 text-orange-800',
  Arts: 'bg-purple-100 text-purple-800',
}

export default function EventCard({ event }: { event: Event }) {
  const spotsLeft = event.capacity - event.registered
  const isFull = spotsLeft <= 0
  const isAlmostFull = spotsLeft > 0 && spotsLeft <= 5

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-3 mb-3">
          <span
            className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${
              categoryColors[event.category] ?? 'bg-gray-100 text-gray-700'
            }`}
          >
            {event.category}
          </span>
          {isFull && (
            <span className="text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded-full">
              Full
            </span>
          )}
          {isAlmostFull && (
            <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-full">
              Almost Full
            </span>
          )}
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-2 leading-snug">{event.title}</h2>

        <p className="text-sm text-gray-500 mb-1">
          <span className="font-medium text-gray-700">{formatDate(event.date)}</span> &middot;{' '}
          {event.time}
        </p>
        <p className="text-sm text-gray-500 mb-4">{event.location}</p>

        <p className="text-sm text-gray-600 line-clamp-2 mb-6 flex-1">{event.description}</p>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-xs text-gray-400">
            {event.registered} / {event.capacity} registered
          </span>
          <Link
            href={`/register?eventId=${event.id}`}
            className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
              isFull
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed pointer-events-none'
                : 'bg-indigo-600 text-white hover:bg-indigo-700'
            }`}
            aria-disabled={isFull}
          >
            {isFull ? 'Sold Out' : 'Register'}
          </Link>
        </div>
      </div>
    </div>
  )
}

function formatDate(dateStr: string): string {
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'long',
    day: 'numeric',
  })
}
