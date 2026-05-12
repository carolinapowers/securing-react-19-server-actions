import Link from 'next/link'
import { getServerSession } from '@/lib/auth'
import { signOut } from '@/app/actions/auth'

export default async function Header() {
  const session = await getServerSession()

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-indigo-600 text-xl">&#9670;</span>
          <span className="font-bold text-gray-900 text-lg tracking-tight">CommunityHub</span>
        </Link>

        <div className="flex items-center gap-4">
          {session ? (
            <>
              <span className="text-sm text-gray-600 hidden sm:block">
                Signed in as{' '}
                <span className="font-semibold text-gray-900">{session.user.name}</span>
              </span>
              <form action={signOut}>
                <button
                  type="submit"
                  className="text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Sign Out
                </button>
              </form>
            </>
          ) : (
            <Link
              href="/login"
              className="text-sm font-semibold bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
