import { useEffect, useRef, useState } from "react";
import { accountProgress, planAccountMigration } from "../lib/account-migration";
import { accountRequest, baselineKey, commit, previousProgress, sameProgress, type Identity, type Mutation, type Snapshot } from "../lib/account-sync";
import { readProgress, writeProgress, isProgressTemporary } from "../lib/progress";
import { progressBackup } from "../lib/progress-backup";
import type { GuestProgress } from "../lib/progress-model";
import { academyUrl } from "../lib/routes";

type Comparison = { browser: GuestProgress; remote: Snapshot; previous?: GuestProgress };
type Decisions = NonNullable<Parameters<typeof planAccountMigration>[0]["decisions"]>;

function backup(progress: GuestProgress) {
  const link = document.createElement("a");
  link.href = URL.createObjectURL(progressBackup(progress));
  link.download = "academy-account-v1.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export default function AccountSync({ identity }: { identity: Identity }) {
  const [comparison, setComparison] = useState<Comparison>();
  const [choices, setChoices] = useState<Decisions>({});
  const [deleting, setDeleting] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const active = useRef(true);
  const key = baselineKey(identity.origin, identity.user);

  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);

  async function verify() {
    const { data: { session } } = await identity.auth.getSession();
    if (!active.current || session?.user.id !== identity.user) throw new Error("Session changed");
  }

  async function review(remote: Snapshot, notice: string) {
    const browser = accountProgress(await readProgress());
    await verify();
    setChoices({});
    setDeleting(false);
    setComparison({ browser, remote, previous: previousProgress(key, remote) });
    setMessage(notice);
  }

  async function run(action: "compare" | "export" | Mutation) {
    if (busy) return;
    setBusy(true);
    setMessage("Checking account…");
    try {
      if (typeof action === "string") {
        const remote = await accountRequest(identity);
        await verify();
        if (action === "compare") return await review(remote, "Review both copies before saving.");
        backup(remote.progress);
        setMessage("Account download requested.");
        return;
      }
      if (!comparison) return;
      if (action.operation === "save" && !sameProgress(await readProgress(), comparison.browser)) {
        return await review(await accountRequest(identity), "Browser work changed. Review again.");
      }
      await verify();
      const { current, applied } = await commit(change => accountRequest(identity, change), comparison.remote, action);
      await verify();
      if (!applied) return await review(current, "Save not confirmed. Review the latest copies before trying again.");
      setComparison(undefined);
      if (action.operation === "clear") {
        localStorage.removeItem(key);
        setMessage("Account work cleared. Browser work kept.");
        return;
      }
      let replaced = false;
      await writeProgress(latest => {
        replaced = active.current && sameProgress(latest, comparison.browser);
        return replaced ? current.progress : latest;
      });
      await verify();
      if (!replaced || isProgressTemporary()) {
        setMessage("Account saved. Browser storage changed or is temporary. Export your work and compare again.");
        return;
      }
      try {
        localStorage.setItem(key, JSON.stringify(current));
        setMessage("Account and browser saved.");
      } catch {
        setMessage("Both copies saved. Storage is full, so the next comparison may ask about earlier changes.");
      }
    } catch {
      setComparison(undefined);
      setMessage("Could not confirm account data. Continue studying locally. Reconnect and compare again to check what was saved.");
    } finally {
      setBusy(false);
    }
  }

  function plan(decisions: Decisions) {
    if (comparison) return planAccountMigration({ ...comparison, account: comparison.remote.progress, decisions });
  }
  const candidate = plan(choices)?.progress;
  return (
    <section>
      <h2>Manual sync</h2>
      <p>Account ID {identity.user}. Compare lesson attempts, notes, predictions, reflections, reviews and project assessments. Saving copies the combined work to Supabase and this browser. It stays here after sign-out. Use a private device.</p>
      <p>Study offline, then return here to compare again. Nothing uploads automatically. <a href={academyUrl("privacy")}>Privacy and retention</a></p>
      <button type="button" disabled={busy} onClick={() => run("compare")}>Compare copies</button>{" "}
      <button type="button" disabled={busy} onClick={() => run("export")}>Export account</button>
      <p role="status">{message}</p>
      {comparison && <fieldset disabled={busy}>
        <legend>Account revision {comparison.remote.revision}</legend>
        {comparison.remote.cleared > 0 && !comparison.previous &&
          <p>This account was cleared. Saving can restore work from this browser. Check it carefully.</p>}
        <details><summary>Browser copy</summary><pre>{JSON.stringify(comparison.browser, null, 2)}</pre></details>
        <details><summary>Account copy</summary><pre>{JSON.stringify(comparison.remote.progress, null, 2)}</pre></details>
        {plan({})?.conflicts.map(({ record, field, browser, account }) =>
          <fieldset key={record + field}>
            <legend>Choose which {field} to keep for {record}</legend>
            {(["browser", "account"] as const).map(side =>
              <label key={side}>
                <input type="radio" name={record + ":" + field} checked={choices[record]?.[field] === side}
                  onChange={() => setChoices({ ...choices, [record]: { ...choices[record], [field]: side } })} />
                {side} — {(side === "browser" ? browser : account) || "(cleared)"}
              </label>)}
          </fieldset>)}
        {candidate && <details><summary>Combined copy to save</summary><pre>{JSON.stringify(candidate, null, 2)}</pre></details>}
        <button type="button" disabled={!candidate || deleting}
          onClick={() => candidate && run({ operation: "save", payload: candidate })}>Save combined work to account and browser</button>
        <hr />
        {deleting ? <>
          <p>Delete all synced study records? Your browser copy and sign-in remain. A backup download was requested. Check it before confirming.</p>
          <button type="button" onClick={() => run({ operation: "clear" })}>Confirm deletion of account work</button>{" "}
          <button type="button" onClick={() => setDeleting(false)}>Cancel</button>
        </> : <button type="button" onClick={() => { backup(comparison.remote.progress); setDeleting(true); }}>Download and review deletion</button>}
      </fieldset>}
    </section>
  );
}
