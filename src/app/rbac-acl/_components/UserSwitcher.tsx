"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

import type { DemoUserKey } from "@/lib/demo-authz";

const options: Array<{ key: DemoUserKey; label: string }> = [
  { key: "alice", label: "Alice (admin)" },
  { key: "bob", label: "Bob (manager)" },
  { key: "cathy", label: "Cathy (client)" },
];

type UserSwitcherProps = {
  currentUserKey: DemoUserKey;
};

export function UserSwitcher({ currentUserKey }: UserSwitcherProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function setUser(userKey: DemoUserKey) {
    setError(null);

    const res = await fetch("/api/demo/session", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ userKey }),
    });

    if (!res.ok) {
      const data = await res.json().catch(() => null);
      setError(data?.error ?? `Failed to switch user (HTTP ${res.status})`);
      return;
    }

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = opt.key === currentUserKey;
          return (
            <button
              key={opt.key}
              type="button"
              disabled={isPending}
              onClick={() => setUser(opt.key)}
              className={
                "rounded-full px-3 py-1.5 text-sm transition-colors disabled:opacity-50 " +
                (isActive
                  ? "bg-zinc-900 text-zinc-50 dark:bg-zinc-50 dark:text-zinc-900"
                  : "border border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:bg-zinc-900")
              }
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}
    </div>
  );
}
