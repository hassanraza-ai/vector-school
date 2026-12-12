# Optional account migration

Guest study writes to this browser. GitHub sign-in establishes an optional account session. Copying study work to an account requires a separate confirmation after the learner reviews the data.

## What to copy

Use the version 1 backup format for lesson attempts, predictions, reflections, notes, the last lesson location, the review anchor, and project rubric selections and reflections. The migration planner validates the backup and builds a new object from those fields. Reading preferences, legacy backups and workshop code, readiness and path finder answers, study counts, pilot scores, and authentication tokens stay outside the account copy.

## Merging edits

- For a first copy, compare the device with the account. Keep evidence from both, deduplicate repeated attempts, preserve the latest lesson location, and keep the earlier review anchor. Apply the existing review schedule to the merged evidence.
- For a later copy, compare the device and account with their last shared snapshot. Keep a change made on one side, including a cleared note or rubric level. Ask the learner which value to keep when both sides change the same note, prediction, reflection, or rubric level differently. Show both values before they choose. The planner returns conflicts with no upload candidate until all decisions are available.
- Treat a missing lesson or project on one device as missing data. Account-wide deletion is a separate action. On a shared browser, verify the account identity again before showing a previous comparison or accepting a decision.

Use one transaction for an account save. The request needs the last account revision the learner reviewed. If another device writes first, fetch its current snapshot and repeat the comparison. If the response is lost, fetch the current revision before retrying and compare the stored result with the approved copy. Store a new shared snapshot only after the save succeeds. The current planner has no network or storage side effects.

## Export, deletion, and retention

Keep the version 1 export available in guest mode. Account export should read the account snapshot and produce the same format. Provide a copy before clearing synced data. After a confirmed deletion, invalidate pending writes and their baselines so a stale device cannot restore cleared work. Sign-out discards account-session state and returns the browser to guest study. Keep the original guest copy unless the learner explicitly clears it.

Store synced study work for as long as the learner keeps it. Account deletion needs confirmation and should remove the account’s study rows. Review provider backup retention before enabling uploads, and explain the actual schedule on the privacy page. Keep analytics independent of sign-in and exclude account identifiers and synced contents from study counts.

The migration planner and its tests are available in the branch. Account upload, revision checks, deletion, and cross-device acceptance remain pending.
