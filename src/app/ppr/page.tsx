import { Suspense } from "react";
import { cacheLife } from "next/cache";
import { connection } from "next/server";

import { CodeBlock } from "@/components/demo/CodeBlock";
import { DemoShell } from "@/components/demo/DemoShell";

type CardProps = {
  title: string;
  children: React.ReactNode;
};

function Card({ title, children }: CardProps) {
  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        {title}
      </div>
      <div className="mt-3 text-sm text-zinc-700 dark:text-zinc-300">
        {children}
      </div>
    </div>
  );
}

function SkeletonCard({ title }: { title: string }) {
  return (
    <Card title={title}>
      <div className="space-y-2 animate-pulse">
        <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
      </div>
    </Card>
  );
}

function KeyValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="text-zinc-600 dark:text-zinc-400">{label}</div>
      <div className="font-mono text-xs text-zinc-900 dark:text-zinc-50">
        {value}
      </div>
    </div>
  );
}

function sleep(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

export default function PprPage() {
  return (
    <DemoShell
      title="Partial Prerendering (PPR)"
      description="Build a static HTML shell at build-time, then resume rendering and stream dynamic parts at request-time (powered by Suspense boundaries)."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What it is</h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          With <span className="font-mono">cacheComponents</span> enabled,
          Next.js extracts a <span className="font-semibold">static shell</span>
          during build and uses <span className="font-mono">&lt;Suspense&gt;</span>{" "}
          fallbacks to mark where request-time content will appear. The request-
          time parts are rendered later and streamed in.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Example</h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          The left card is cached (included in the shell). The right card is
          request-time and intentionally delayed so you can see the fallback
          first.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <CachedBuildCard />
          <Suspense fallback={<SkeletonCard title="Request-time island (streams in)" />}>
            <RequestTimeCard />
          </Suspense>
        </div>

        <CodeBlock
          caption="Key idea (cached vs request-time)"
          code={`// Cached: included in the static shell\nasync function CachedBuildCard() {\n  'use cache'\n  cacheLife('max')\n  const buildId = crypto.randomUUID()\n  return <p>{buildId}</p>\n}\n\n// Request-time: deferred + streamed\nasync function RequestTimeCard() {\n  await connection()\n  const requestId = crypto.randomUUID()\n  return <p>{requestId}</p>\n}`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Test steps</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            In a terminal, run <span className="font-mono">npm run build</span>
          </li>
          <li>
            Start production server: <span className="font-mono">npm run start</span>
          </li>
          <li>
            Open <span className="font-mono">/ppr</span> in the browser
          </li>
          <li>
            Refresh a few times and compare the two cards
          </li>
          <li>
            View page source: you should see the cached card content and the
            fallback UI for the request-time card
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Expected outcomes</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            <span className="font-semibold">Build ID</span> stays the same across
            refreshes (until you rebuild)
          </li>
          <li>
            <span className="font-semibold">Request ID</span> changes on every
            refresh
          </li>
          <li>
            The request-time card shows a loading fallback briefly, then swaps
            in real content
          </li>
        </ul>
      </section>
    </DemoShell>
  );
}

async function CachedBuildCard() {
  "use cache";
  cacheLife("max");

  const buildId = crypto.randomUUID();
  const builtAt = new Date().toISOString();

  return (
    <Card title="Cached shell content (build-time)">
      <div className="space-y-2">
        <KeyValue label="Build ID" value={buildId} />
        <KeyValue label="Built at" value={builtAt} />
        <p className="pt-1 text-xs text-zinc-500 dark:text-zinc-400">
          This component is cached with{" "}
          <span className="font-mono">{"'use cache'"}</span>.
        </p>
      </div>
    </Card>
  );
}

async function RequestTimeCard() {
  await connection();
  await sleep(1400);

  const requestId = crypto.randomUUID();
  const now = new Date().toISOString();

  return (
    <Card title="Request-time content (deferred + streamed)">
      <div className="space-y-2">
        <KeyValue label="Request ID" value={requestId} />
        <KeyValue label="Now" value={now} />
        <p className="pt-1 text-xs text-zinc-500 dark:text-zinc-400">
          This runs per request (after <span className="font-mono">connection()</span>
          ).
        </p>
      </div>
    </Card>
  );
}
