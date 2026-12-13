# Optional account synchronization

Guest study works independently of accounts. The account page supports manual synchronization. Sign-in alone never sends study records. There is no automatic upload, background queue or synchronization on reconnect.

## Enable a private preview

1. On an isolated Supabase instance, apply both files in `supabase/migrations` in timestamp order as the schema owner. Run both SQL files in `supabase/tests` separately with `psql -X -v ON_ERROR_STOP=1 -f FILE`. The suites roll back their fixtures. The older policy suite grants writes inside its test transaction to exercise the underlying RLS policies. The deployed authenticated role can only mutate through `academy_sync`.
2. Configure GitHub sign-in as described in the academy README. Confirm the audience, provider retention and backup schedule with the operator. Set `PUBLIC_ACADEMY_BACKUP_RETENTION` at build time to the actual public retention description. The privacy page displays that text. Leaving it blank keeps manual sync controls off. This is a UI gate. Only deploy the backend migration where the service is approved.
3. Test with two separate permanent accounts and two browsers for the same account. Check the privacy page, OAuth callback, owner isolation, conflicts, download, deletion, stale saves, network interruptions and sign-out before enabling real learner data. Local tests use a mocked provider and cannot verify deployed OAuth, provider retention or database configuration.

## Using two devices

Open Account, sign in and choose **Compare copies**. Inspect the browser and account records. Resolve any different edits and review the combined version before choosing **Save combined work to account and browser**. A new device can start with empty progress and follow the same steps. After studying offline, reconnect and compare again. Account operations require a connection. Export guest work from Progress before switching devices or if storage is unreliable.

The version 1 format includes lesson attempts, predictions, reflections, notes, the last lesson location, review anchors, project rubric selections and reflections. Preferences, legacy backups, workshop code, readiness and path finder responses, counts, pilot scores and authentication tokens stay outside the copy. Study counts remain independent of account data. The academy emits no analytics for sign-in, comparisons, conflicts, imports, saves, exports, deletion or sign-out. These operations never add an account identifier to a study summary.

A first comparison combines evidence, deduplicates repeated attempts, keeps the latest lesson location and the earlier review anchor. Later comparisons use the last successful shared snapshot for this browser and account. One-sided changes include deliberate clears. Conflicting values require a choice for each field. A missing lesson or project is missing data. Signing out removes the comparison copy, so signing in again starts a fresh comparison.

## Consistency and retention

The account page binds requests to the reviewed user. The RPC checks the authenticated owner and permanent-user claim, serializes operations on an owner revision row, and replaces the four study tables atomically. The database limits saves to 5 MiB of serialized JSONB. Invalid saves roll back. A stale revision or lost response triggers a read. Only the exact next revision with the approved result counts as success. Otherwise the learner reviews again. If offline, compare again when connected. Browser changes during a save are preserved and require another comparison.

**Export account** reads the current account backup. **Download and review deletion** downloads the reviewed version before a separate confirmation. Clearing removes synced study rows and increments a deletion revision, invalidating old baselines and pending writes. Only owner and revision metadata remain until the provider identity is deleted. Provider identity deletion cascades to those rows. Clearing synced work does not close a GitHub or Supabase account. A new explicit save can copy retained guest work back after a warning.

The combined copy is stored as browser guest progress and remains after clearing the account or signing out. Use a private device. Sign out and clear browser work separately on a shared computer. Other devices discard outdated comparisons on their next comparison. Provider backups follow the schedule disclosed on the privacy page.

## Local verification

Run `node --test tests/account*.test.mjs` in the academy directory. The SQL test applies the checked-in migrations and policy suites to an isolated in-memory PostgreSQL database through PGlite. Its local authentication functions simulate identity claims. Test the actual provider and OAuth configuration separately. Build and package the preview with `ACADEMY_SUPABASE_URL=https://auth.example.test`, `ACADEMY_SUPABASE_PUBLISHABLE_KEY=sb_publishable_fixture` and `PUBLIC_ACADEMY_BACKUP_RETENTION="Fixture only. No backups."`. Run `node tests/account-auth-browser.mjs` with those same variables. The mocked Chromium test uses two independent storage contexts, interrupts a save response, edits offline, resolves a conflict and checks that a stale device cannot silently restore deleted work.
