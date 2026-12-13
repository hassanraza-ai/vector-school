# Academy maintenance report

Run from `academy/` with Node 24 and the project dependencies installed. The optional date defaults to today in UTC. The [monthly workflow](../.github/workflows/academy-sources.yml) uses only repository data.

```sh
node scripts/report-maintenance.mjs
node scripts/report-maintenance.mjs 2026-12-12 --private < "$HOME/academy-records.json"
```

Use the first command to find path and lab IDs. Lesson labs use the lesson ID and previews use the route slug. The second command reads one JSON object from standard input. Keep the private file and output outside the repository, CI logs and public artifacts. The report omits private evidence references but includes names, dates, hours and spending. Use aggregate counts only.

## Proposed calendar

The [review calendar](https://hassanraza-ai.github.io/vector-school/academy/review-calendar.ics) has six recurring all-day entries. The weekly triage starts 14 December 2026. The other reviews start in January 2027 and cover one, three, six, twelve and twenty-four month intervals. Dates are proposed. Importing the calendar does not accept ownership or supply review evidence. The scheduled source workflow requires its source tree on the default branch. The current Pages branch contains the rendered preview and forms. Run these checks directly from the expansion branch until source-based scheduling is in place.

## Example private input

These fictional records illustrate the format. Each section is optional. Supply only confirmed assignments, documented reviews and actual costs. Omit missing checks and months so they stay pending or absent.

```json
{
  "months": [{
    "month": "2026-11", "phase": "mvp", "evidence": "sample ledger",
    "maintainerHours": 12, "reviewHours": 4.5, "reviewCapacityHours": 4,
    "cents": {
      "pages": 0, "domains": 1200, "analytics": 0, "accounts": 0,
      "ci": 0, "media": 0, "design": 0
    }
  }],
  "paths": {
    "deep-learning": {
      "owner": { "name": "Example A", "accepted": "2026-09-01", "evidence": "sample acceptance" },
      "sme": { "name": "Example B", "accepted": "2026-09-02", "evidence": "sample reviewer agreement" },
      "review": {
        "reviewer": "Example B", "date": "2026-12-01", "evidence": "sample review",
        "checks": {
          "distinct": "pass", "assessment": "issue",
          "completion": {
            "targetPercent": 30,
            "cohorts": [
              { "end": "2026-10-31", "starts": 10, "completions": 2 },
              { "end": "2026-11-30", "starts": 12, "completions": 3 }
            ]
          }
        }
      }
    }
  },
  "labs": {
    "tensor-explorer": {
      "review": {
        "reviewer": "Example C", "date": "2026-12-01", "evidence": "sample device review",
        "checks": { "transfer": "pass", "alternatives": "pass", "mobile": "issue" }
      }
    }
  }
}
```

## Reading the report

- Record one row per month through the reporting date. Include all seven categories in whole US cents, using zero for confirmed free services. Count annual and one-time payments in the month paid. The comparison uses inclusive [draft cash ranges](../ai-academy-plan/13-risks-team-and-cost.md#4-cost-model) of $0–30 for `mvp` and $30–250 for `growth`. Review time is included in maintainer time. Negative `reviewHoursRemaining` means reviewers exceeded planned capacity. Check overspending and available time before adding commitments.
- Each path or lab can have an accepted owner and subject-matter reviewer (`sme`). A recorded risk review alone leaves unassigned roles open. Follow up on `missingOwner` and `missingReviewer` with dated acceptance evidence. Inspect lesson and source `reviewPending` separately. A path becomes `stale` on the earliest lesson or source due date.
- Review each item in `triggers` with its owner. For paths, mark `issue` for duplication without distinct value or an assessment without supporting evidence. For completion, supply two successive comparable cohorts in increasing end-date order through the review date, each with at least one start. Both must fall strictly below the agreed percentage to trigger follow-up.
- For labs, mark `issue` for failed transfer, inconsistent alternatives or blocked mobile access. Use `pass` for a documented successful check. Investigate `pendingChecks` before drawing conclusions. The script validates record structure and dates. Human verification of evidence, assignments and release decisions remains open.

## Certificate totals

The report derives `certificateCounts` from the public [registry](src/content/certificates.json). Each `certificate_issued` row contains only a path ID and count. Validation checks the approval and consent dates and rejects duplicate IDs. Only currently issued entries dated on or before the report day count. Withdrawal removes an entry from every subsequent snapshot, including reruns for earlier dates. Do not sum successive snapshots. A verifier visit never counts as an issuance, and the browser cannot submit issuance events. An empty registry produces an empty list.
