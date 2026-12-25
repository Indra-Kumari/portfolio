"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <h1 className="text-4xl font-bold">Something went wrong</h1>
        <p className="mb-8 mt-4 text-gray-400">Please try again in a moment.</p>
        <button type="button" onClick={reset} className="btn btn-primary">Try again</button>
      </div>
    </main>
  );
}
