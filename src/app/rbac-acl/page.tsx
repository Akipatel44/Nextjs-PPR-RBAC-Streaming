import { Suspense } from "react";

import { CodeBlock } from "@/components/demo/CodeBlock";
import { DemoShell } from "@/components/demo/DemoShell";
import { canAccessCampaign, permissionsForRole } from "@/lib/demo-authz";
import { DEMO_CAMPAIGNS } from "@/lib/demo-data";
import { getCurrentDemoUser } from "@/lib/demo-session";

import { ApiCallPanel } from "./_components/ApiCallPanel";
import { UserSwitcher } from "./_components/UserSwitcher";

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

function ExampleSkeleton() {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card title="Loading session...">
        <div className="space-y-2 animate-pulse">
          <div className="h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-10 w-full rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </Card>
      <Card title="Loading access rules...">
        <div className="space-y-2 animate-pulse">
          <div className="h-4 w-3/4 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-1/2 rounded bg-zinc-200 dark:bg-zinc-800" />
          <div className="h-4 w-2/3 rounded bg-zinc-200 dark:bg-zinc-800" />
        </div>
      </Card>
    </div>
  );
}

export default function RbacAclPage() {
  return (
    <DemoShell
      title="RBAC / ACL Authorization"
      description="A minimal demo showing RBAC (role → permissions) and ACL (resource-level rules), plus server-side enforcement via protected API routes."
    >
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">What it is</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            <span className="font-semibold">RBAC</span>: grant capabilities via
            roles (e.g., <span className="font-mono">admin</span> can read finance
            data).
          </li>
          <li>
            <span className="font-semibold">ACL</span>: allow/deny access to a
            specific resource based on ownership/assignment (e.g., manager can
            access only assigned clients).
          </li>
          <li>
            UI checks are helpful, but the server must enforce authorization.
          </li>
        </ul>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Example</h2>
        <p className="text-sm text-zinc-700 dark:text-zinc-300">
          Switch demo users (cookie-based), then call protected APIs to verify the
          server enforces the rules.
        </p>

        <Suspense fallback={<ExampleSkeleton />}>
          <RbacAclExample />
        </Suspense>

        <CodeBlock
          caption="Rules in this demo"
          code={`// RBAC: role -> permissions\nadmin:   finance:read, campaign:read, campaign:write\nmanager: campaign:read, campaign:write\nclient:  campaign:read\n\n// ACL: campaign access\nadmin:   all campaigns\nmanager: campaigns where ownerClientId in assignedClientIds\nclient:  campaigns where ownerClientId === clientId`}
        />
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Test steps</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            Run <span className="font-mono">npm run build</span> then{' '}
            <span className="font-mono">npm run start</span>
          </li>
          <li>
            Open <span className="font-mono">/rbac-acl</span>
          </li>
          <li>
            Switch to <span className="font-mono">Cathy (client)</span>, then
            call the finance API (should be 403)
          </li>
          <li>
            Switch to <span className="font-mono">Bob (manager)</span>, then try
            fetching <span className="font-mono">cmp_c</span> (should be 403)
          </li>
          <li>
            Switch to <span className="font-mono">Alice (admin)</span>, then all
            APIs should succeed (200)
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Expected outcomes</h2>
        <ul className="list-disc space-y-1 pl-5 text-sm text-zinc-700 dark:text-zinc-300">
          <li>
            Finance API returns 403 for manager/client, 200 for admin
          </li>
          <li>
            Campaign ACL API returns 403 when the campaign is not owned/assigned
          </li>
          <li>
            The UI “allowed campaigns” list changes when you switch users
          </li>
        </ul>
      </section>
    </DemoShell>
  );
}

async function RbacAclExample() {
  const user = await getCurrentDemoUser();
  const permissions = permissionsForRole(user.role);

  const allowedCampaigns = DEMO_CAMPAIGNS.filter((c) => canAccessCampaign(user, c));

  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Session (demo cookie)">
          <div className="space-y-3">
            <p>
              Current user: <span className="font-semibold">{user.displayName}</span>
            </p>
            <UserSwitcher currentUserKey={user.key} />
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              This is just a demo session switcher. In real apps, roles and
              permissions come from your auth provider and database.
            </p>
          </div>
        </Card>

        <Card title="RBAC: effective permissions">
          <ul className="list-disc space-y-1 pl-5">
            {permissions.map((p) => (
              <li key={p}>
                <span className="font-mono">{p}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="ACL: campaigns allowed by UI gating">
          <p className="mb-2 text-sm text-zinc-700 dark:text-zinc-300">
            Campaigns visible to this user:
          </p>
          {allowedCampaigns.length ? (
            <ul className="list-disc space-y-1 pl-5">
              {allowedCampaigns.map((c) => (
                <li key={c.id}>
                  <span className="font-mono">{c.id}</span> — {c.name} (owner{' '}
                  <span className="font-mono">{c.ownerClientId}</span>)
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              No campaigns are visible for this user.
            </p>
          )}
        </Card>

        <ApiCallPanel
          title="Server enforcement (RBAC): /api/rbac/finance-summary"
          url="/api/rbac/finance-summary"
        />
      </div>

      <div className="space-y-2">
        <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
          Server enforcement (ACL): try fetching each campaign
        </p>
        <div className="grid gap-4 lg:grid-cols-3">
          {DEMO_CAMPAIGNS.map((c) => (
            <ApiCallPanel
              key={c.id}
              title={`GET /api/acl/campaign/${c.id}`}
              url={`/api/acl/campaign/${c.id}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
