import Link from 'next/link'
import { signIn } from '@/app/actions/auth'

export default function LoginPage() {
  return (
    <main className="max-w-md mx-auto px-4 sm:px-6 py-16">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-gray-900 mb-1">Sign In</h1>
          <p className="text-sm text-gray-500">
            Enter your details to access event registration.
          </p>
        </div>

        <form action={signIn} className="space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              placeholder="Jane Smith"
              required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="jane@example.com"
              required
              className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors"
          >
            Sign In
          </button>
        </form>

        <p className="mt-6 text-xs text-center text-gray-400">
          This is a demo app.{' '}
          <Link href="/" className="text-indigo-500 hover:underline">
            Browse events without signing in.
          </Link>
        </p>
      </div>
    </main>
  )
}
