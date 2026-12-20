import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-start px-5 py-24 sm:px-8">
      <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">
        This page is not on the map.
      </h1>
      <Link
        href="/"
        className="mt-8 inline-flex h-12 items-center rounded-full bg-pine px-5 text-sm font-medium text-chalk"
      >
        Back to wrunn
      </Link>
    </main>
  );
}
