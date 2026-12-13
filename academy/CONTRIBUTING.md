# Contribute to the academy preview

Use Node.js 24 or newer and pnpm 11. Run the commands from the academy directory.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm check
pnpm test
pnpm build
pnpm test:budgets
pnpm package:preview
pnpm test:links
pnpm exec playwright install chromium
pnpm test:browser
```

Run the build before testing search or offline access. Set `ACADEMY_RELEASE_BUILD=1` for a release build to require a review record on every published lesson. The static site mounts under `/vector-school/academy/` by default. The [legacy migration inventory](LEGACY-MIGRATION.md) tracks the existing school’s entry points and backup format.

## Add a lesson

- Choose one observable objective and an application that tests it in a fresh context.
- Follow the lesson scaffold and the Gradient Descent example for MDX order. The lesson filename becomes its public ID. Use unique order numbers within each module. [Lesson scaffold](../ai-academy-plan/templates/lesson.mdx) · [Gradient Descent](src/content/lessons/gradient-descent.mdx)
- Link existing prerequisite lessons through `priorLessons`. Describe any background the learner needs and include a quick check they can answer.
- Between the fully worked example and independent practice, give learners a new case with one or two steps still supplied. Ask them to finish the reasoning before revealing the answer in a native disclosure. Keep the practice case distinct from the assessed transfer item.
- Give each question plausible alternatives and feedback that explains the choices. Keep transfer evidence separate from recall.
- Give every recall, application, and review item its own stable ID across the curriculum. The static build checks that each stage has a question, choices are distinct, and each answer choice has feedback. Module recall forms also require equal lengths and links to review lessons in the same path.
- Rate each formal module item by the reasoning it asks for. Use 1 for recognizing a taught pattern, 2 for applying a rule to a new case, 3 for combining evidence or weighing a trade-off, and 4 for an extended decision under uncertainty. Match topic, review lesson, and authored level across retry forms. Confirm the rating against responses from the pilot.
- Add the lesson to the [objective evidence register](src/lib/objective-evidence.ts). In lesson objective order, record one stable objective ID, the recall and transfer item IDs, and what work would show the skill. For a lesson with multiple objectives, choose a distinct recall and application item for each objective. The lesson links to those questions and shows saved evidence for each objective. Link an existing capstone rubric criterion when the same skill is used there. For a numeric item, state the unit or rounding convention and set an absolute tolerance alongside the worked answer.
- Give each interactive a keyboard path, output that can be read as data or text, and an alternative that preserves the same learning and assessment. Verify mobile reflow and reduced-motion behavior.
- For a launch lab, add its title, objective ID, transfer item ID, and 2D alternative under `lab` in the lesson frontmatter. The lab catalog uses these fields. Keep the detailed controls and review checks in [the launch lab specifications](LAB-SPECS.md).
- Add a `SourceCitation` after the claim it supports. Use the exact chapter, paper section, or documentation page when available. Give the link a descriptive label and add its [registered ID](src/lib/source-register.ts) and purpose to the lesson frontmatter. Original examples, graphics, and starter materials should have a clear license and provenance.
- Use `LessonCallout` for a definition, an intuition that helps with practice, or a warning about a likely error. Keep any supporting citation in the callout. Use `EquationDetails` for optional MathML and supply a plain-language explanation.
- Use preview status during development. Record a version, reviewers, and review date after accuracy, teaching quality, and accessibility have been reviewed.

## Check executable content and public files

Treat MDX as application code. Inspect imports, expressions, file access and new dependencies before running contributions. The lesson and project collections use local files in `src/content`. Translated reading pages use the [reviewed catalog](TRANSLATIONS.md). Keep learner submissions and issue bodies out of those directories. Do not compile learner text or fetch remote Markdown during a build. A preview label leaves MDX executable at build time. Use an isolated checkout without deployment credentials when evaluating a contribution.

After packaging, run `node tests/reading-audit.mjs` to inspect static pages without loading the referenced sites. It checks resource origins and matches lesson links to the register, supporting resources and the repository issue route. Run `node scripts/report-source-links.mjs` separately to check the fixed destinations. Never include a prefilled form or learner URL in the network probe. Check `pnpm audit`, the generated browser dependency list under `dist/licenses/` and the packaged file scan before release. These checks complement human review of new boundaries and third-party code.

## Report or review a change

Use the correction link on a lesson and include the version, the issue, and the evidence. Keep learner notes, project code, and private data out of public reports. For a lesson pull request, include the objective, evidence of transfer, applicable fallback checks, and a short summary of what changed.

For launch review, use the lesson as rendered in the combined preview. Identify the lesson ID, version, and preview commit so a later reviewer can reproduce the result. Record findings against these checks.

Open **Review the curriculum by lesson** from Sources and corrections to browse the preview in path and lesson order. Download the Markdown worksheet to record checks and evidence against each lesson version, or use the JSON inventory for processing. Include the preview commit when sharing the evidence.

- Confirm claims and calculations against the cited sources. Check that each citation supports the nearby claim and that any examples or media have a documented source and reuse permission.
- Try the prerequisite check, worked example, intermediate exercise, independent application, and reflection in order. Check that the application requires the stated skill and that feedback explains mistakes.
- Run the supplied code or lab with the documented inputs. For a lab, use the 2D alternative and compare the readings and application evidence. Record what you observed and the device or browser used.
- Complete the core tasks by keyboard and check readability on mobile. Use the [physical device and assistive technology tasks](README.md#physical-devices-and-assistive-technology) for the release checks that need those devices.

Record a pass or a specific issue for each check on the pull request. Resolve blocking findings before setting the lesson to `reviewed`. Add the independent reviewers and use a quoted date in the lesson frontmatter, such as `lastReviewed: "2026-12-11"`. See the [curriculum review criteria](../ai-academy-plan/08-content-operations.md#5-qa-checklist).

| Contribution | What to include |
|---|---|
| Content error, outdated lesson, or broken link | Lesson and version, affected claim or URL, and a primary source or replacement. |
| Accessibility or lab problem | The task you were trying, device and browser, 2D or 3D mode, and the point where progress stopped. Include assistive technology when relevant. |
| New lesson, lab, or translation | Path and module or locale, expected learning outcome, practice and assessment, source and license, and a proposed reviewer. |
| Optional project showcase | A public artifact with reproducible evidence and limitations, and permission to contact you about featuring it. |

The forms live under [.github/ISSUE_TEMPLATE](../.github/ISSUE_TEMPLATE). Follow the [community standards](../CODE_OF_CONDUCT.md) and use the private reporting route described there when a report concerns personal data or harmful conduct.

## Handle a correction

The maintainer acknowledges the issue, checks it against the relevant source, and routes technical or instructional corrections to the relevant reviewer. Link the issue in the fixing pull request. Update the lesson version and review record when the correction passes review. Add a dated entry to the [public curriculum changelog](src/pages/changelog.astro) for changes that affect an exercise, recorded learning evidence, or a prerequisite. Link the affected lesson or path and the issue when it provides context. State the lesson version and how the change affects learners.

Both preview and release links select the published GitHub content form with the lesson ID and version prefilled. The five forms live under `.github/ISSUE_TEMPLATE/` on the default branch. Keep their field IDs aligned with the link tests. Inspect links without posting a test issue.

Use the [source register](SOURCES.md) to review linked references and reuse boundaries. Record permission before adapting any third-party asset.

## Review a showcase listing

Use the capstone rubric to check evidence, claimed results, limitations, and reproducibility. Check that the contributor can share the linked code, data, and images and that the public materials use synthetic or permitted data. Give the learner specific feedback when the evidence needs work.

An invitation to contact a learner starts a conversation. Before proposing a listing, ask the contributor in their project issue to confirm the public title, summary, link, and optional byline. Confirm that any collaborators agree to the material the listing would share. Record the confirmation in the project issue and record the review decision with rubric evidence in the issue or listing pull request. Keep learner records and private material out of both.

Add one record to the showcase registry in a pull request. Use a stable lowercase listing ID, a supported capstone ID, and the confirmed public fields. Set `consentOn` and `reviewedOn` to the confirmation and approval dates in YYYY-MM-DD format. Set `reviewRecord` to the GitHub issue or pull request containing the review. The optional byline is displayed as written. Open the preview to check its path grouping, link, and removal request before merging. [Showcase registry](src/content/project-showcase.json)

For a withdrawal, locate the listing by ID and confirm the request against its original contribution. Remove the registry entry, rebuild, and verify from the published URL that the listing and destination link are gone. Acknowledge the removal in the request. Escalate exposed personal information through the private reporting route in the community standards.

The monthly [source link workflow](../.github/workflows/academy-sources.yml) saves a report of registered references. Use it to investigate missing pages and destinations that require a manual visit. Review claim support and reuse terms separately before changing a source record.

## Review a completion certificate

Check the path’s required assessment results and application evidence. Review the individual capstone against its published rubric and record the documented learning hours. Keep the underlying evidence and consent correspondence in a private maintainer record. Confirm separately that the learner agrees to the public certificate fields and, if applicable, its capstone link. [Public criteria](src/pages/certificates/index.astro)

Add a UUID v4, the path ID, hours, result, assessment and capstone pass dates, publication consent date, and issue date to the registry. Include a public capstone URL and its consent date only when the learner agrees. Verify the built link, then share that link with the learner. [Certificate registry](src/content/certificates.json)

For a capstone link withdrawal, remove the URL and its consent date. For a full withdrawal, replace the issued entry with just its original ID and `"status": "revoked"`. Verify the rebuilt page after publication. Use private contact channels to acknowledge the change.

## Run the monthly maintenance review

After the normal frozen install, run `node scripts/report-maintenance.mjs > maintenance.json` from `academy/`. Pass a UTC date such as `2027-06-30` after the script name to forecast deadlines against this checkout. The monthly [source workflow](../.github/workflows/academy-sources.yml) also saves the JSON as `academy-maintenance`. Run `node --test tests/maintenance.test.mjs` after changing the calendar.

1. Start with `ownershipPending`. After a person accepts responsibility, record their agreed public name or handle in `owner` and a link to dated acceptance in `ownerAcceptance` in the path frontmatter. Verify the record against the [ownership checklist](../ai-academy-plan/13-risks-team-and-cost.md#launch-ownership-and-review-record). Presence checks cannot confirm agreement. Keep private evidence out of the report.
2. Route `reviewPending` lessons to an independent reviewer with the version and review worksheet. Previews have no inferred review date. Source access alone leaves source review pending. Check the claim, link and reuse terms before updating the source register.
3. Investigate `stale` entries due on or before the report date. Each path lists the earliest known deadline across its lessons and references, including overview citations. The [topic calendar](../ai-academy-plan/05-sources-and-alignment.md#4-review-cadence) uses three months for AI tools and transformer attention, six for deployment and risk audits, 24 for introductory literacy and representations, and 12 for remaining modules. Check the interval mapping when adding a module. Missing reviewers, duplicated material, sustained low completion or unsupported assessment claims warrant an earlier review. Record fixes and rechecks in the pull request and update the public changelog.

### Deprecate a lesson without losing progress

Keep the existing filename, route, assessment IDs, saved evidence and searchable listing. Mark the title as deprecated, explain the effective date and reason at the top of the lesson, and link the replacement when available. Keep the review status accurate. Update incoming prerequisites and navigation as appropriate, increment the version and announce the change in the public changelog. Check the old URL, search results, offline access and a returning learner’s saved progress before merging. If evidence requirements change, document and test the migration separately.
