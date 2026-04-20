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
        <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
        <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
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

export default function StreamingSuspensePprPage() {
  return (
    <DemoShell
      title="Streaming + Suspense (with PPR)"
      description="Use multiple Suspense boundaries so slow server work streams in independently, while the static shell (and any cached UI) paints immediately."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What it is</h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Streaming sends HTML in chunks. React aligns those chunks with{' '}
          <span className="font-mono">&lt;Suspense&gt;</span> boundaries: fallbacks
          render first, then real content streams in as each async Server
          Component resolves.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Example</h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Reload the page: each island resolves at a different time.
        </p>

        <div className="grid gap-4 lg:grid-cols-3">
          <CachedStaticSummary />
          <Suspense fallback={<SkeletonCard title="Island A (fast)" />}>
            <StreamedIsland label="Island A" delayMs={700} />
          </Suspense>
          <Suspense fallback={<SkeletonCard title="Island B (slow)" />}>
            <StreamedIsland label="Island B" delayMs={2400} />
          </Suspense>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <Suspense fallback={<SkeletonCard title="Island C (very slow)" />}>
            <StreamedIsland label="Island C" delayMs={4200} />
          </Suspense>
          <Card title="Tip">
            <p>
              To make the streaming effect obvious, run production mode
              (<span className="font-mono">npm run build</span> +{' '}
              <span className="font-mono">npm run start</span>) and throttle the
              network in DevTools.
            </p>
          </Card>
        </div>

        <CodeBlock
          caption="Sibling Suspense boundaries stream independently"
          code={`<div className="grid">\n  <Suspense fallback={<A.Skeleton />}>\n    <A />\n  </Suspense>\n  <Suspense fallback={<B.Skeleton />}>\n    <B />\n  </Suspense>\n</div>`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Test steps</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            Run <span className="font-mono">npm run build</span>
          </li>
          <li>
            Run <span className="font-mono">npm run start</span>
          </li>
          <li>
            Open <span className="font-mono">/streaming-suspense-ppr</span>
          </li>
          <li>
            Reload the page and watch each island fill in at different times
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Expected outcomes</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            You see fallbacks immediately for Island A/B/C
          </li>
          <li>
            Island A resolves first, then B, then C (progressive rendering)
          </li>
          <li>
            The cached summary stays stable across refreshes (until rebuild)
          </li>
        </ul>
      </section>
    </DemoShell>
  );
}

async function CachedStaticSummary() {
  "use cache";
  cacheLife("max");

  const buildId = crypto.randomUUID();

  return (
    <Card title="Cached summary (static shell)">
      <div className="space-y-2">
        <KeyValue label="Build ID" value={buildId} />
        <p className="pt-1 text-xs text-zinc-500 dark:text-zinc-400">
          Cached with <span className="font-mono">{"'use cache'"}</span> so it can
          be included in the shell.
        </p>
      </div>
    </Card>
  );
}

async function StreamedIsland({
  label,
  delayMs,
}: {
  label: string;
  delayMs: number;
}) {
  await connection();
  await sleep(delayMs);

  const requestId = crypto.randomUUID();
  const resolvedAt = new Date().toISOString();

  return (
    <Card title={`${label} (request-time)`}>
      <div className="space-y-2">
        <KeyValue label="Request ID" value={requestId} />
        <KeyValue label="Resolved at" value={resolvedAt} />
        <KeyValue label="Delay" value={`${delayMs}ms`} />
      </div>
    </Card>
  );
}
