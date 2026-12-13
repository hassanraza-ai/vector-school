# Curriculum release checks

The [Academy workflow](../.github/workflows/academy.yml) builds previews on pull requests and pushes. A manual release from main sets `ACADEMY_RELEASE_BUILD=1` before the static build. A validation error fails that build before CI packages the Pages release.

## Reproduce a refusal

Run these commands from `academy` with the [development dependencies](CONTRIBUTING.md) installed.

```sh
node --test tests/curriculum-validation.test.mjs tests/assessment-item.test.mjs tests/diagnostic.test.mjs tests/module-assessment.test.mjs tests/objective-evidence.test.mjs tests/source-register.test.mjs
ACADEMY_RELEASE_BUILD=1 pnpm build
```

The tests exercise both passing and failing examples. The build reads the actual publication records. While reviews are pending, expect a nonzero exit with lesson and source IDs. Dates use the UTC build day. To inspect a draft after testing a release, rebuild with `pnpm build`, then run `pnpm package:preview` and `pnpm test:links`.

## Resolve a failure

| Check | What to inspect |
| --- | --- |
| [Content IDs and metadata](src/content.config.ts) | Use the lowercase filename stem as the public ID. An explicit ID or slug must agree. Check source registrations, citation uses and duplicate prerequisites. |
| [Curriculum](src/lib/curriculum.ts) | Check parent IDs, unique positions within each parent, and prerequisites in path order. Each path needs modules, each module needs lessons and a check, and each core path needs placement. Check objective, application, project and rubric references. |
| [Question banks](src/lib/assessment-validation.ts) | Use distinct IDs across practice, formal checks, generated form IDs and placement. Supply distinct choices, one valid key and a rationale for each choice. Numeric questions need a finite answer, a nonnegative finite tolerance, an explanation and a hint. |
| [Module checks](src/lib/module-assessment.ts) and [placement](src/lib/diagnostic.ts) | Match topics, review lessons and difficulty across recall forms. Match application retry levels. Module items use levels 1–4. Placement items use levels 1–3 and must cover each module in path order. |
| [Lesson lab](LAB-SPECS.md) | Keep the launch lab block, its 2D alternative and the transfer item for the stated objective. Compare the two views during accessibility review. |
| [Release reviews](src/lib/curriculum-validation.ts) | After independent review, set lesson status to `reviewed`, add the names to `reviewers` and record `lastReviewed`. In the [source register](src/lib/source-register.ts), record `review.reviewer` and `review.date` after checking the cited use and reuse terms. Use real calendar dates in YYYY-MM-DD format, no later than the build day. A URL access date alone leaves a source pending. |
| [Packaged links](scripts/check-site-links.mjs) | Inspect the reported page and destination, including the deployment base path, anchor or asset. The [source workflow](../.github/workflows/academy-sources.yml) checks external references separately. |

The checks validate the recorded evidence. Independent reviewers still need to judge instructional accuracy, item difficulty and equivalent fallback behavior. Record findings using the [contribution guide](CONTRIBUTING.md#report-or-review-a-change).
