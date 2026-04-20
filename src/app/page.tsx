import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-12">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight">
            Next.js Advanced Concepts Demo
          </h1>
          <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">
            Three hands-on pages that demonstrate Partial Prerendering (PPR),
            RBAC/ACL authorization, and Streaming + Suspense working with PPR.
          </p>
        </header>

        <section className="grid gap-4 md:grid-cols-3">
          <Link
            href="/ppr"
            className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            <h2 className="text-lg font-semibold">PPR</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Static shell + deferred request-time island.
            </p>
          </Link>

          <Link
            href="/rbac-acl"
            className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            <h2 className="text-lg font-semibold">RBAC / ACL</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Role → permissions + resource-level access rules.
            </p>
          </Link>

          <Link
            href="/streaming-suspense-ppr"
            className="rounded-2xl border border-zinc-200 bg-white p-5 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:bg-zinc-900"
          >
            <h2 className="text-lg font-semibold">Streaming + Suspense</h2>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Multiple independent streaming boundaries.
            </p>
          </Link>
        </section>

        <section className="rounded-2xl border border-zinc-200 bg-white p-5 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          <p className="font-medium text-zinc-900 dark:text-zinc-50">Quick start</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Run <span className="font-mono">npm run dev</span> for local dev
            </li>
            <li>
              Prefer <span className="font-mono">npm run build</span> then{' '}
              <span className="font-mono">npm run start</span> to observe PPR
              behavior clearly
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
