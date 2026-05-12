import type { Event, Registration } from '@/types'

export const events: Event[] = [
  {
    id: 'evt-001',
    title: 'Downtown Farmers Market Kickoff',
    date: '2026-06-07',
    time: '8:00 AM – 1:00 PM',
    location: 'Central Plaza, 400 Main St',
    description:
      'Join us for the opening day of the summer farmers market. Local vendors, live music, and fresh produce from over 40 regional farms.',
    capacity: 200,
    registered: 143,
    category: 'Community',
  },
  {
    id: 'evt-002',
    title: 'React & Next.js Workshop',
    date: '2026-06-14',
    time: '10:00 AM – 4:00 PM',
    location: 'TechHub, 221 Innovation Dr',
    description:
      'A hands-on workshop covering React 19 Server Actions, the App Router, and full-stack patterns. Bring your laptop: you\'ll write code from the start.',
    capacity: 40,
    registered: 38,
    category: 'Tech',
  },
  {
    id: 'evt-003',
    title: 'Community Trail Cleanup',
    date: '2026-06-21',
    time: '9:00 AM – 12:00 PM',
    location: 'Riverside Park, North Entrance',
    description:
      'Volunteer with neighbors to clear debris and restore the riverside trail. Gloves and bags provided. All ages welcome.',
    capacity: 60,
    registered: 22,
    category: 'Volunteer',
  },
  {
    id: 'evt-004',
    title: 'Summer Art in the Park',
    date: '2026-06-28',
    time: '11:00 AM – 6:00 PM',
    location: 'Meadow Park Amphitheater',
    description:
      'An afternoon of local art, craft vendors, food trucks, and live performances. Free admission — bring a blanket and enjoy the day.',
    capacity: 500,
    registered: 211,
    category: 'Arts',
  },
]

export function getEventById(id: string): Event | undefined {
  return events.find((e) => e.id === id)
}

export async function saveRegistration(registration: Registration): Promise<void> {
  // Simulates a database write — no validation happens here
  console.log('[db] Saving registration:', registration)
}
