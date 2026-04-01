'use client'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html>
      <body>
        <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">出错了！</h2>
            <button
              onClick={() => reset()}
              className="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
            >
              重试
            </button>
          </div>
        </main>
      </body>
    </html>
  )
}
