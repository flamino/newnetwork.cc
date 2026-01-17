/**
 * Home page component - Generic domain parking landing page
 * Serves as a welcoming page for parked domains
 * @returns {JSX.Element} Home page JSX
 */
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      {/* Main Content */}
      <main className="flex min-h-screen items-center justify-center px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Welcome Icon */}
          <div className="mb-8 flex justify-center">
            <div className="rounded-full bg-gradient-to-br from-blue-100 to-purple-100 p-6 dark:from-blue-900 dark:to-purple-900">
              <svg
                className="h-16 w-16 text-blue-600 dark:text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418"
                />
              </svg>
            </div>
          </div>

          {/* Welcome Message */}
          <h1 className="mb-6 text-5xl font-bold tracking-tight text-zinc-900 sm:text-6xl lg:text-7xl dark:text-zinc-100">
            Welcome!
          </h1>
          
          <div className="mb-8 text-2xl font-semibold text-zinc-700 sm:text-3xl dark:text-zinc-300">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              This domain is parked
            </span>
          </div>

          <p className="mb-12 text-lg leading-8 text-zinc-600 sm:text-xl dark:text-zinc-400">
            This is a place to park domains. This domain is currently not in active use,
            but it's being held for future purposes.
          </p>

          {/* Decorative Elements */}
          <div className="flex items-center justify-center gap-2 text-zinc-400 dark:text-zinc-600">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-zinc-700" />
            <div className="text-2xl">✨</div>
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-zinc-300 to-transparent dark:via-zinc-700" />
          </div>

          {/* Additional Info */}
          <div className="mt-12 rounded-2xl border border-zinc-200 bg-white/50 p-8 shadow-sm backdrop-blur-sm dark:border-zinc-800 dark:bg-zinc-900/50">
            <p className="text-sm leading-6 text-zinc-600 dark:text-zinc-400">
              Thank you for visiting. This domain is part of a collection of parked domains.
              If you have any inquiries about this domain, please feel free to reach out.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="container mx-auto border-t border-zinc-200 px-4 py-8 dark:border-zinc-800 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            © {new Date().getFullYear()} Flamino 5.0, LLC. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
