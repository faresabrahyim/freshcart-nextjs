import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-page py-24 text-center">
      <p className="text-6xl font-extrabold text-green-700">404</p>
      <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
      <Link href="/" className="mt-6 inline-block rounded-lg bg-green-700 px-5 py-3 text-white">Back to home</Link>
    </main>
  );
}
