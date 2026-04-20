"use client";

import { useMemo, useState } from "react";

type ApiCallPanelProps = {
  title: string;
  url: string;
};

type ResultState =
  | { status: number; ok: boolean; bodyText: string; json: unknown | null }
  | { error: string };

export function ApiCallPanel({ title, url }: ApiCallPanelProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ResultState | null>(null);

  const pretty = useMemo(() => {
    if (!result) return null;
    if ("error" in result) return result.error;
    if (result.json !== null) return JSON.stringify(result.json, null, 2);
    return result.bodyText;
  }, [result]);

  async function callApi() {
    setIsLoading(true);
    try {
      const res = await fetch(url, { cache: "no-store" });
      const bodyText = await res.text();
      const json = (() => {
        try {
          return JSON.parse(bodyText) as unknown;
        } catch {
          return null;
        }
      })();

      setResult({ status: res.status, ok: res.ok, bodyText, json });
    } catch (e) {
      setResult({ error: e instanceof Error ? e.message : "Unknown error" });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
            {title}
          </p>
          <p className="mt-1 truncate font-mono text-xs text-zinc-600 dark:text-zinc-400">
            {url}
          </p>
        </div>
        <button
          type="button"
          onClick={callApi}
          disabled={isLoading}
          className="rounded-full bg-zinc-900 px-3 py-1.5 text-sm text-zinc-50 transition-colors hover:bg-zinc-800 disabled:opacity-50 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          {isLoading ? "Calling..." : "Call"}
        </button>
      </div>

      {result ? (
        <div className="mt-4 space-y-2">
          {"error" in result ? (
            <p className="text-sm text-red-600 dark:text-red-400">
              {result.error}
            </p>
          ) : (
            <p
              className={
                "text-sm font-medium " +
                (result.ok
                  ? "text-emerald-700 dark:text-emerald-400"
                  : "text-amber-700 dark:text-amber-400")
              }
            >
              HTTP {result.status} ({result.ok ? "OK" : "Blocked"})
            </p>
          )}

          <pre className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-950 p-4 text-xs text-zinc-50 dark:border-zinc-800">
            <code>{pretty}</code>
          </pre>
        </div>
      ) : (
        <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
          No calls yet.
        </p>
      )}
    </div>
  );
}
