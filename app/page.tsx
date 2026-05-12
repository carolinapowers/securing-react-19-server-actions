import EventCard from '@/components/EventCard'
import { events } from '@/lib/data'

export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Upcoming Events</h1>
        <p className="text-gray-500">
          Browse local events and claim your spot before they fill up.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {events.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </main>
  )
}
