import Link from "next/link";
import type { ReactNode } from "react";

type DemoShellProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

const navLinks: Array<{ href: string; label: string }> = [
  { href: "/ppr", label: "PPR" },
  { href: "/rbac-acl", label: "RBAC/ACL" },
  { href: "/streaming-suspense-ppr", label: "Streaming + Suspense" },
];

export function DemoShell({ title, description, children }: DemoShellProps) {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-50">
      <header className="border-b border-zinc-200 bg-white/70 backdrop-blur dark:border-zinc-800 dark:bg-black/40">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4 px-6 py-4">
          <div className="min-w-0">
            <Link href="/" className="block truncate text-sm font-semibold">
              Next.js Advanced Concepts Demo
            </Link>
            <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">
              PPR • RBAC/ACL • Streaming
            </p>
          </div>

          <nav className="flex flex-wrap justify-end gap-x-4 gap-y-1 text-sm">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-50"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl px-6 py-10">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {description ? (
          <p className="mt-2 max-w-3xl text-zinc-600 dark:text-zinc-400">
            {description}
          </p>
        ) : null}

        <div className="mt-8 space-y-10">{children}</div>
      </main>
    </div>
  );
}
