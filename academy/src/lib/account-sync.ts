import { accountProgress } from "./account-migration.ts";
import type { GuestProgress } from "./progress-model.ts";
import type { createAccountAuth } from "./account-auth-client.ts";

export type Snapshot = { revision: number; cleared: number; progress: GuestProgress };
export type Identity = { origin: string; publishableKey: string; user: string; auth: ReturnType<typeof createAccountAuth> };
export type Mutation = { operation: "save"; payload: GuestProgress } | { operation: "clear" };

export function snapshot(value: unknown): Snapshot {
  const { revision, cleared, progress } = value as Snapshot;
  if (!Number.isSafeInteger(revision) || !Number.isSafeInteger(cleared) || cleared < 0 || revision < cleared) {
    throw new Error("Invalid revision");
  }
  return { revision, cleared, progress: accountProgress(progress) };
}

const baselinePrefix = "vector-school.academy.sync:";

export function clearSyncBaselines() {
  for (let index = localStorage.length - 1; index >= 0; index--) {
    const key = localStorage.key(index);
    if (key?.startsWith(baselinePrefix)) localStorage.removeItem(key);
  }
}

export function baselineKey(origin: string, user: string) {
  return `${baselinePrefix}${origin}:${user}`;
}

export function previousProgress(key: string, remote: Snapshot) {
  const saved = localStorage.getItem(key);
  if (!saved) return;
  try {
    const previous = snapshot(JSON.parse(saved));
    if (previous.cleared === remote.cleared && previous.revision <= remote.revision) return previous.progress;
  } catch {
    // Invalid cache entries require a fresh comparison.
  }
  localStorage.removeItem(key);
}

function canonical(value: unknown): string {
  return JSON.stringify(value, (_, item) => item && typeof item === "object" && !Array.isArray(item)
    ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item);
}

export function sameProgress(a: GuestProgress, b: GuestProgress) {
  return canonical(accountProgress(a)) === canonical(accountProgress(b));
}

export async function accountRequest(identity: Identity, change?: Mutation & { expected_revision: number }) {
  const { origin, publishableKey, user, auth } = identity;
  const { data: { session } } = await auth.getSession();
  if (!session || session.user.id !== user) throw new Error("Session changed");
  const response = await fetch(`${origin}/rest/v1/rpc/academy_sync`, {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(20000),
    headers: { apikey: publishableKey, Authorization: `Bearer ${session.access_token}`, "Content-Type": "application/json" },
    body: JSON.stringify({ expected_user: user, operation: "read", ...change }),
  });
  if (!response.ok) throw new Error("Account operation failed");
  return snapshot(await response.json());
}

// A lost response may hide a successful commit. Read before offering a new
// comparison. Never replay a mutation with a newer revision automatically.
export async function commit(
  request: (change?: Mutation & { expected_revision: number }) => Promise<Snapshot>,
  previous: Snapshot, change: Mutation,
) {
  const current = await request({ ...change, expected_revision: previous.revision }).catch(() => request());
  const applied = current.revision === previous.revision + 1 &&
    (change.operation === "clear" ? current.cleared === current.revision :
      current.cleared === previous.cleared && sameProgress(current.progress, change.payload));
  return { current, applied };
}
