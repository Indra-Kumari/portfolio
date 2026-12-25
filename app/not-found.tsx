import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <h1 className="text-7xl font-bold text-accent">404</h1>
        <p className="mb-8 mt-4 text-gray-400">This page does not exist.</p>
        <Link href="/" className="btn btn-primary">Back home</Link>
      </div>
    </main>
  );
}
