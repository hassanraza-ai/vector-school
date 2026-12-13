# Academy pilot guide

The [AI walkthroughs](reviews/simulation/README.md) exercised an earlier preview and led to product fixes. Keep these simulations out of participant rosters, pilot counts and learning reports.

## Path overview usability check

Run a short session with a beginner who has no coding background and a learner who can write and run a basic Python script. Use the same [verified combined preview](README.md#preview-the-combined-site) for both and record its commit. Open each overview directly in a fresh guest profile for each learner. Start the beginner with [AI Foundations](http://127.0.0.1:4321/vector-school/academy/paths/ai-foundations/) and the Python-capable learner with [Machine Learning Engineer](http://127.0.0.1:4321/vector-school/academy/paths/machine-learning-engineer/). Then show each learner the other overview. If the preview uses a different host or base path, use its corresponding `paths/ai-foundations/` and `paths/machine-learning-engineer/` routes.

Ask the same questions on each page. “Imagine you’re deciding whether to take this path. Use the overview and explain in your own words what you’ll be able to do, what you need to know beforehand, where you’d start, what you’ll build, and what the time estimate covers. Show me how you’d take the first step.” Let the learner explore without pointing to a section or link. If an answer is unclear, ask “What on the page led you to that?” or “What would you do next?” Give any directional or content hint only after recording the unaided response. Save feedback until both overviews are scored.

Offer the prompt in writing or read it aloud. Let learners use their usual browser settings, zoom, keyboard, screen reader, or other assistive input, and answer aloud, in writing, or by typing. Allow extra time and record any barrier and where it occurs. These access supports preserve independent scoring when they leave the navigation and interpretation to the learner.

| Check | AI Foundations | Machine Learning Engineer |
|---|---|---|
| Outcomes | Explains a concrete skill such as checking an AI claim against evidence or assessing the risk of using AI in a decision. | Explains a concrete skill such as testing how well a baseline generalizes, preventing data leakage, or serving a model and planning for failure. |
| Prerequisites | Says they can begin without coding or prior AI knowledge. | Names basic Python and basic statistics and can point to the refresher for a gap. |
| First step | Opens *What counts as AI?* using the path’s start action or the first lesson link. | Opens *Prepare reproducible data* using the start action or first lesson link. If they identify a gap, they can open readiness first and show where the first lesson is on the overview. |
| Capstone | Describes an AI use-case audit with supporting evidence and a recommendation. | Describes building a small reproducible model service and reporting how it performs on held-out data. |
| Time estimate | Finds the available lesson minutes and the separate project-hour range, and explains which work each covers. | Finds the available lesson minutes and the separate project-hour range, and explains which work each covers. |

Keep one private observation per learner code and overview. Use a short paraphrase or observed action with each score, and include the route or section for any barrier. Leave out names and contact details.

`Learner code | audience | preview commit | path and order | device and input or assistive technology | outcomes | prerequisites | first step | capstone | time estimate | exact hint if given | barrier and location`

Use **independent pass** for a criterion met using the standard prompt and the site, **assisted** when a directional or content hint was needed to meet it, **incomplete** when a usable attempt missed it, and **unobserved** when there was no usable attempt. Count an overview as independently completed only when all five criteria pass independently. Report those counts by path and audience with the observed denominators and barriers. Keep these usability observations separate from the release pilot scores.

## Gradient Descent usability check

Run a short lab usability check with 3–5 learners. Use a verified combined preview build from GitHub Actions and record its commit. Include at least one keyboard learner and at least one learner who is comfortable with introductory machine learning. Ask a subject-matter expert and an accessibility reviewer who did not author the slice to review it. Record results against the preview commit using the [lab review packet](LAB-SPECS.md#gradient-descent-vertical-slice-paper-review).

### Tasks

1. Start in a fresh guest profile. Ask the learner to locate the Machine Learning Engineer path, say what skills it assumes, and find the optimization lesson.
2. Before the learner reads the worked example or sees the lab, ask what could happen when an optimizer takes a much larger step down a valley. Record their prediction in their own words.
3. Alternate the starting view across learners who can use both, beginning with 2D, then 3D. Let each learner use their usual input and assistive technology. If either view is unavailable or inaccessible, use the accessible view or the text alternative and record what happened. Give the same task in each session. “On the convex bowl, start at `(2, 0)` with momentum at zero. Compare the first two steps at rates `0.25` and `1.25`. What changed, and what in the readings supports your explanation?”
4. Ask the learner to find the same evidence in the other view without changing the run. Observe the keyboard learner using the rate and step controls and reading the table without pointer input.
5. Give this transfer prompt before any teaching feedback. “An optimizer crosses the bottom of a valley on each update, and the loss readings are `3 → 6 → 13 → 29`. What might explain this? What would you change in a follow-up run, and what readings would support your explanation?”
6. Let the learner finish the lesson. Ask them to leave and return in the same profile, find their saved progress, and explain what the review date means. Ask them to describe the next step they would take on their own.

### Record evidence

Use the scoring labels from the path overview check. An independent lab explanation cites the falling losses at `0.25` and the rising losses with larger crossings at `1.25`, and connects the difference to step size. An independent transfer response identifies possible overshooting, lowers only the learning rate from the same parameters and on the same data, and compares matching steps for smaller crossings or declining losses. Record the learner's first response before giving a directional or content hint.

Keep a private row per participant code. Report independent passes out of usable attempts for the lab explanation and transfer, along with the number unobserved and the observed barriers.

`Participant code | preview commit | device and input | assigned view order and actual views or fallback | task scores | initial prediction, lab explanation, and transfer evidence | hint if given | barrier and location`

Before expanding scene or lesson production, fix any finding that prevented an independent explanation or transfer. Record the finding, fix commit, and retest outcome. Retest the affected task on the corrected preview with a learner using the affected view, device, or input. For a transfer retest, use fresh readings such as `5 → 8 → 14 → 27` and apply the same criteria. Keep the finding open until the retest shows an independent pass.

## Foundations lab explanation and transfer

For each assigned lab, open the relevant lesson in a fresh guest profile. Alternate the initial view for learners who can use both. Use the same prompts and scoring in either view and record the actual view if the learner switches or the browser falls back to 2D. Ask for a prediction before changing the control. Then ask the learner to make the change, find the readings, and explain the difference. Score the manipulation and explanation separately. Offer the fresh task as written or spoken before the lesson's application answer or any teaching feedback. Learners may show their reasoning aloud, on paper, or by typing.

| Lab | Manipulation and explanation | Evidence required for an independent explanation |
|---|---|---|
| [Neural Network](src/content/lessons/forward-pass.mdx) | With inputs at `1` and `2` and both units connected, compare ReLU and Linear. What changes and how can you tell? | Reads scores `3` and `5`. The second unit's sum is `−1` in both runs. Its activation changes from zero to `−1`, so its weight of `−2` adds `2` to the score. |
| [Convolution](src/content/lessons/convolution.mdx) | Keep row `1`, column `2`, stride `1`, and padding off. Switch Left–right contrast to Top–bottom contrast. Why did the response change? | Reads `2` then `0` for the same patch. The two bright left pixels add under the first filter and cancel under the second. |
| [Embedding](src/content/lessons/embedding-space.mdx) | Select Bus timetable from the default of Bus delay. Use the table to explain why the two items still overlap when one is selected and why they may differ in the full space. | Identifies zero projected distance and full distance `3.00`. The first three coordinates match and the fourth differs by `3`. |
| [Attention](src/content/lessons/attention-context.mdx) | Keep the loan mask on. Compare Money and River context. Which token gains the most weight and what changes in the output? | Reads river increasing from about `5%` to `77%` and the output increasing from about `2.55` to `5.45`. Explains that the query changes which keys match, changing the weights over fixed values. |

| Lab | Fresh task for the learner | Evidence required for an independent transfer |
|---|---|---|
| Neural Network | Two connected hidden units have raw sums of `2` and `−3`. The output is the first activation minus twice the second. What are the scores with ReLU and with Linear? Why? | Calculates ReLU `2` and Linear `8`. Explains the second contribution goes from zero to `−2 × (−3) = 6`. |
| Convolution | Both top pixels are dark (`0`) and both bottom pixels are bright (`1`). The filter weights are `+1` across the top and `−1` across the bottom. What is the response and why? | Calculates `−2` from the two nonzero products and explains why the bright bottom row makes it negative. |
| Embedding | Query `[0, 1, 2, 4]` overlaps A, `[0, 1, 2, 0]`, in a plot of the first three coordinates. B is `[0, 1, 0, 4]`. Which candidate is closer in all four dimensions? Show your comparison. | Calculates distance `4` to A and `2` to B, and chooses B even though it does not overlap in the plot. |
| Attention | Two visible tokens have values `2` and `10` and weights `0.25` and `0.75`. What is the output? What is it if the second token is masked and the first is the only remaining token? | Calculates `8`, then `2`. Explains that the masked token contributes zero and the remaining weight becomes `1`. |

Use the scoring labels from the path overview check. Record manipulation as an independent pass when the learner reaches both requested settings unaided. Keep one private observation per learner and lab, including the participant code, preview commit, device, input, assigned and actual view, fallback reason if known, and separate scores for manipulation, explanation, and transfer. Record the first response and the precise hint or barrier. Report observed denominators separately by lab and view, alongside the count of unobserved attempts.

When a learner can change the control but cannot explain the result or solve the fresh task, record which evidence was difficult to find, what they inferred, and whether the difficulty persisted in the equivalent view. Update the affected prompt, visual cue, or reading if the observation supports a change. Retest it on a verified commit using the affected view or fallback and an unseen task scored against the same objective. Record the fix and retest alongside the [per-lab sign-offs](LAB-SPECS.md#reviewer-assignments-and-sign-offs).

## Release pilot

After independent review, recruit ten external learners across both launch audiences and verify that each completes at least three lessons. Use the academy’s `/pilot/` page for three-item matched forms. The page offers a distinct set of three lessons for each audience and keeps scores on the device. Record application work and intent to continue. The two delayed forms cover those same objectives using new examples. Have learners return in the same browser on days 7–13 and 30–37 after the post-check. Report matched scores, counts, accessibility findings, attrition, and limitations. Keep prototype usability findings separate from release efficacy figures.

### Facilitate and report the pilot

1. Assign an anonymous participant code in the facilitator’s roster and explain the voluntary download and sharing step. Record invitation count, completion, and consent separately from the score files.
2. Have the learner choose their path, submit the pre-check, complete the three linked lessons, and return in the same browser for the post-check. Learners can rate their confidence before submitting each form. Use the transfer task for their path below. Record the outcome, device category, barriers, and intent to continue.
3. Accept the latest file per participant and path. Replace an earlier export when the learner chooses to share a later one. Store files outside the repository. From the academy directory, run `python scripts/report-pilot.py path-to-score-reports`. Report matched pairs, means before and after, change, and the paired effect size where there is variation and more than one pair. Existing paired files remain readable.
4. Keep the detailed JSON private. Prepare a [quarterly report](#prepare-a-quarterly-report) for publication. Report attrition from the roster and the limitations of short forms. The report lists matched post-check and delayed scores separately for each window and gives the mean elapsed days. Use the roster to state how many participants had each full follow-up window and how many returned. The downloaded file contains elapsed days only. Keep exact dates and identifiers in the facilitator’s separate records.
5. Use the definitions below for the facilitator's evidence. Record the observation window and its end date before enrolling learners. Publish the same denominators for comparisons and explain any changes.

### Observe independent application

Use the same prompt and criteria for each learner on a path. Give the prompt after the post-check and before showing the criteria. Accept a spoken, typed, or written explanation. Reading the task aloud, enlarging it, and providing assistive input are access supports. Record a hint that suggests a reasoning step separately. Offer teaching feedback after scoring.

| Path and objective | Prompt for the learner | Evidence required for an independent pass |
|---|---|---|
| AI Foundations · [Judge generalization](src/content/lessons/classifier-generalization.mdx) | A recycling sorter learned from 30 labeled photos taken indoors and got 29 of those photos right. It got 9 of 15 previously unseen outdoor photos right. The team wants to use it outdoors. What do the results support, and what would you test before deciding? | Distinguishes the fitting photos from the outdoor test, recognizes six outdoor errors as evidence of weaker performance on that sample, and proposes evaluating an independent labeled set that represents real outdoor conditions. |
| ML Engineer · [Repair leakage](src/content/lessons/prevent-data-leakage.mdx) | A workshop predicts at intake whether a bicycle repair needs a second visit. It uses the problem category entered at intake and the final labor hours recorded after repair. A bicycle can arrive multiple times, and records for the same bicycle are randomly split between training and test. Deployment is on bicycles the shop has never seen. Which inputs and split would you use, and how would you verify the change? | Retains the intake category, removes final hours from prediction inputs and explains when they become available, and keeps all records for each bicycle on one side of the split with a check for zero shared bicycle IDs. |

Score each criterion before aggregating. Use **independent pass** when the response satisfies every criterion unaided, **assisted** when a content hint was needed to reach the criteria, **incomplete** when criteria were missed, and **unobserved** when there was no usable attempt. Record the observation by participant code and the linked lesson ID. Only an independent pass contributes application evidence, and the weekly north-star count also requires recall evidence for the same objective.

For 5–8 think-aloud sessions, ask learners to explain why they chose their path and show how they find the first lesson. Observe stopping and resuming, finding feedback, and identifying what evidence the next lesson or project needs. Use neutral prompts such as “What did you expect to happen?” Record the route, input or assistive technology, what happened, and whether help was needed. Ask at the end whether they would continue and give them room to explain why. Keep quotes private unless participants agree to publication.

### What counts as progress

During the pilot, the facilitator records dates and pass outcomes by participant code and lesson, module, or project ID for learners who agree to share them. The score export contains scores, elapsed follow-up days, and optional confidence totals by form and level. Keep the roster, consent record, and learner materials private. Agree on a retention period and a way to withdraw before collecting evidence. Publish aggregated counts with the number observed and the number missing.

**Weekly north-star count**. Use Monday through Sunday in the timezone agreed for the cohort. Count a learner once in a week when they pass the recall criterion and independently meet the application criterion for the same objective during that week. For the release pilot, record application from an observed transfer task or a project artifact judged against the relevant rubric. A submission or page visit alone does not qualify. Use the first qualifying pass for each objective in the window. Keep distinct learners who have started that week as the denominator when reporting a rate.

| Measure | Numerator or comparison | Denominator or eligible observations | Draft target |
|---|---|---|---|
| Activation | New learners who reach the end of their first lesson and submit its retrieval check | Consenting new learners who start a lesson | >60% |
| Lesson completion | Learner–lesson pairs that reach the final reflection or next step | Distinct learner–lesson pairs started in the observation window | >70% |
| Module mastery | Learner–module pairs with recall at the published threshold and a passed application check | Distinct learner–module pairs with a started module | >50% |
| 7-day return | Learners with a second study day within seven days of their first study day | New learners with seven days of observation | >30% |
| 30-day return | Learners with a second study day within 30 days of their first study day | New learners with 30 days of observation | >15% |
| Project submission | Learners who share a capstone artifact privately with the facilitator or through an optional public link | Learners who reach the capstone and have the full assigned project window | >20% |
| Review adherence | Due learner–lesson reviews completed by the end of their due date | Reviews due during the observation window | >40% |
| Calibration | Accuracy by reported confidence on the first attempt, compared between equivalent sets | First attempts with an explicit confidence selection, counted within each level | Improving |

Deduplicate repeated page visits and attempts using the participant code and content ID. A second study day means a recorded lesson, practice, or review activity on a later calendar date. Report return separately from scores on the delayed retention checks. If follow-up evidence is missing, include the learner in the eligible cohort and report how many outcomes could be observed. If the pilot cannot observe a metric, report it as unmeasured. Report accessibility barriers and performance profiles alongside learning outcomes.

The draft targets are hypotheses. For each path report the number invited, started, completed, and matched, the paired score results, the application criterion and how many met it, and the count interested in returning. Use a separate row for both delayed checks. Name the learning or accessibility issue behind each planned correction and identify which checks will show whether it improved. [Draft analytics and efficacy plan](../ai-academy-plan/11-analytics-and-efficacy.md)

### Report the draft targets

Add `--tallies facilitator-tally.json` to the report command to include the aggregate counts from the facilitator’s roster. Use `foundations` and `engineer` as path keys. Count the eligible units from the metric table, record how many outcomes were observed, and count successes among those observed. Leave unmeasured fields out. The script compares a result with the draft target when every eligible outcome was observed and labels partial results with their observed denominator.

```json
{
  "foundations": {
    "participation": {
      "enrollment": { "invited": 7, "started": 5, "completed": 4 },
      "application": { "independent_pass": 2, "assisted": 1, "incomplete": 0, "unobserved": 1 },
      "intent": { "yes": 2, "no": 0, "undecided": 1, "unobserved": 1 },
      "accessibility": { "barriers": 1, "observed": 5, "eligible": 5 },
      "retention": { "day7": { "eligible": 3, "completed": 2 } }
    },
    "metrics": {
      "activation": { "successes": 3, "observed": 5, "eligible": 5 },
      "lesson_completion": { "successes": 12, "observed": 14, "eligible": 15, "learners": 5 },
      "return_7_day": { "successes": 2, "observed": 3, "eligible": 5 }
    },
    "calibration": {
      "early": { "2": { "correct": 2, "attempts": 3, "learners": 2 } },
      "later": { "2": { "correct": 3, "attempts": 4, "learners": 3 } }
    }
  }
}
```

The example uses fictional counts. Use `activation`, `lesson_completion`, `module_mastery`, `return_7_day`, `return_30_day`, `project_submission`, and `review_adherence` for the metrics above. Calibration compares first attempts on equivalent early and later sets by confidence level and reports the counts beside accuracy. Use levels 1–3 for “I’m guessing,” “Somewhat sure,” and “Very sure.” Assess whether the pattern improved in light of the sample sizes.

The paired score files produce a separate `pilot_calibration` result when any learner shares confidence counts. It compares learners who rated at least one answer on each form, records the number of matched confidence pairs, and shows the number of rated questions compared with the available questions in each form. The optional facilitator `calibration` tally is for equivalent sets observed separately. Interpret both against the size and completeness of the observations.

For the enrollment tally, count learners who completed the three lessons and post-check before counting their optional matched score files. Use `unobserved` when a learner had no usable response for application or intent. For delayed retention, enter the number with a full opportunity to complete the form and the number among them who completed it. The report separately shows shared matched scores, which can include an early submission from a learner whose window is still open. Report barriers and planned corrections alongside the totals without identifying learners.

Count each completer once in each of the application and intent tallies, including those with unobserved outcomes. For accessibility, count eligible learners, the number observed and how many of those learners encountered at least one barrier. A learner who encountered several barriers contributes once. For lesson completion, module mastery, review adherence and each facilitator confidence level, include `learners`, the number of distinct learners behind **observed** units. A learner can contribute to several levels. The script derives contributor counts for paired confidence forms directly from the files.

### Prepare a quarterly report

See the [interim 2026 Q4 methods report](EFFICACY-2026-Q4.md). Choose learners by their first study date in the quarter using the cohort timezone. Keep their later observations with that cohort. Freeze a cutoff date and record it with the build and version of the forms. Provide a separate folder for that quarter because the score downloads contain no calendar dates. Remove withdrawn records and superseded exports before each run. Keep the inputs and the draft outside the repository.

```sh
python scripts/report-pilot.py ../../private/scores --quarter 2026-Q4 \
  --tallies ../../private/tallies.json --checks ../../private/checks.json > ../../private/draft.md
```

Use a private location outside the checkout in place of `../../private`. Both additional files are optional. An empty scores folder supports a methods-only draft. The command prints Markdown with `--quarter` and the detailed facilitator JSON otherwise. The Markdown draft withholds a result when fewer than five learners contributed or when the number of contributors is unknown. Review remaining counts for identifying combinations, including differences between reports. Suppress or combine affected groups before sharing. Never publish individual files, raw tallies, filenames, participant codes, or identifiable accounts of access barriers.

In the optional checks file, include only measured sections. For `axe`, supply `pages` screened and the total `critical` violations found on those pages. For `mobile`, supply `routes`, `samples_per_route` and `max_median_lcp_ms`, the largest route median from [the cold mobile test](tests/mobile-performance.mjs). Use nonnegative integer counts, with positive sample sizes and LCP. Record the tested pages, profile and build in the edited report. Keep automated findings separate from barriers observed with learners.

Before sharing, describe what changed in this build, explain any differences in who was observed, and include unchanged or declining scores. Record each proposed correction with its evidence, owner, retest and expected outcome. Describe any separately completed [presentation comparison](#gradient-descent-presentation-comparison) by original assignment. Keep missing observations explicit. Update the same report after the final day-13 and day-37 windows close and note the revised cutoff. Share the reviewed aggregate report with learners.

### Optional study counts

Study counts are off by default. Learners can turn them on under Privacy and progress and choose whether to share the download. The browser keeps at most 400 day-by-event rows across the last 30 UTC days. It drops expired rows on the next read or write and clears all counts on opt-out. It never transmits them. Downloads omit dates and free text, but item IDs, outcomes and option positions can reveal multiple-choice answers. Keep individual files private and agree on a deletion date. Publish only aggregates that protect small groups.

Keep one latest summary per consenting learner in a folder separate from paired scores and facilitator records. From `academy/`, run `node scripts/report-study.mjs path-to-study-summaries`. Report the number of files shared. Each row gives the number of contributing summaries. Missing count fields within a row mean zero. A missing row means no evidence. The report omits filenames and confidence levels. In the download, zero confidence means unrated.

Earlier opt-ins continue to produce version 1 summaries. Both versions contribute to overall attempts, hint opens, objective checks, lesson and project milestones, review outcomes by scheduled interval, and lab counts. A lesson start is a visit. A completion marks a transition to completed or mastered in guest progress. Review counts miss skipped reviews. A GitHub draft may be opened repeatedly. Only the facilitator roster establishes confirmed submissions, cohort eligibility, due-review denominators and actual returns.

For each objective, `objectiveChecks` shows designated recall and transfer attempts separately, with `null` for missing stages. The denominator for `objectiveMastery` includes only summaries with both items attempted. Its numerator counts summaries with a correct response on each, including retries. This describes the two checks and does not verify independent application.

New opt-ins produce version 2 summaries. Interpret these measures as exploratory.

- `firstAttempts` counts a response when the local log held no earlier attempt for that question at submission. Clearing, expiration or capacity limits can make a prior response invisible. The proportion correct estimates observed item difficulty. Formal items also retain their authored difficulty. `retries` counts further submissions of that item. An alternative question has its own ID. Hinted outcomes count answers after opening a hint on that attempt, even if it was then closed.
- `firstDistractors` gives one-based positions of wrong choices on first observations. Compare with the authored options for the same curriculum version. Typed answers are never recorded. `itemRest` is the Pearson correlation of the binary item score with the sum of the other items on that formal recall form. Only files with first observations for the whole form contribute. Fewer than three complete files or zero variation yields `null`. Small samples can give unstable estimates.
- `mastery` counts newly earned lesson or module mastery. Its mean uses only timed cases, counting UTC day boundaries from the earliest quiz attempt still present when mastery was earned. Zero means the same UTC day. Earlier progress can contribute to passing. This does not measure active minutes.
- `lessonHealth` counts lesson documents by navigation load time (under one second, one through three seconds, over three seconds, or unknown). The error rate is the share of observed documents in each range with at least one unhandled script error or promise rejection after the observer starts. It records once at the first page hide. It misses early errors, crashes and visits without that event. Use the controlled device tests for LCP and CLS.
- `observedSevenDayReturn` counts another study day in days 1–7 after the earliest retained lesson, quiz or review day. The export must occur after day 7 ends in UTC. Rolling logs cannot establish first-ever study or a complete 30-day follow-up. Use the roster for cohort return and delayed forms for retention.

A lab start marks the first recorded control use on a page. A completion counts the first scored transfer after an experiment change or optimizer run on that page, with pass and miss counts separate. Application attempts include retries. View controls count switches in both directions. Fallback reasons include unavailable graphics, load failures and context loss. Use observed sessions to establish presentation-specific denominators.

## Gradient Descent presentation comparison

Use the separate `/lab-study/` flow after the independent lab review and keyboard, screen-reader, and physical-device checks. Record the reviewed preview commit, opening date, eligibility and consent process, and the protocol below before recruitment. Keep these records separate from the launch pilot.

- Assign eligible volunteers to start with the 2D map or 3D view. The browser independently draws either arm with equal probability and keeps that assignment. Enroll someone once. Record the assigned mode under a private participant code before the lab. If a participant needs to clear or switch browsers, record that in the roster and retain the original assignment for analysis.
- Keep the learning task, instructions, parameters, timing, and assessment the same. Start at the same point in the convex bowl, keep momentum at zero, and compare two steps at 0.25 and 1.25. Allow everyone to use 2D, 3D, or the equivalent text and readings at any point. Record actual use and barriers separately.
- The primary outcome is passing both immediate items on divergence diagnosis and a controlled follow-up. Give the check after the exercise and before discussing the answers. The secondary outcome is passing both new transfer items on days 7–13, with no corrective teaching on those items in the interval.
- The proposed enrollment stop is the first 40 assignments or 28 calendar days after opening, whichever comes first. Finish the delayed windows for everyone who already completed the immediate check. Stop earlier for a serious access or safety barrier and record the reason. Review aggregated results after collection closes. This is an exploratory comparison.
- Retain the initial arm for every comparison, including view switches and unavailable 3D. Report observed pass rates with assigned, observed, and missing counts by arm, and publish the mixed-presentation counts and barriers. Show the range of differences when missing outcomes are treated as failures or passes in the two arms. Report inconclusive and negative results as well as positive ones.

Accept one latest voluntarily shared JSON file per participant. Keep reports, participant codes, and any calendar dates outside the repository. From the private roster, make a JSON object mapping each accepted report’s filename to that participant’s original `2D` or `3D` assignment, for example `{"participant-a.json":"2D","participant-b.json":"3D"}`. Save this file outside the reports folder. Run `node scripts/report-lab-study.mjs path-to-reports --assigned-2d N --assigned-3d N --original-assignments path-to-original-assignments.json` from the academy directory, substituting the arm totals from the full roster, including participants without a shared report. The summary groups both outcomes and presentation use by original assignment, and counts disagreements with the exported arm. Publish aggregates and limitations that protect small groups.

## Four-week cohort pilot

This is a blank protocol for a voluntary study group on one path. A facilitator can run it with guest access, private demonstrations and asynchronous check-ins. The [release pilot](#release-pilot) has its own recruitment, scoring and follow-up windows. Four weeks cannot establish 30-day return.

### Before enrollment

Appoint a volunteer facilitator to lead check-ins and a backup moderator to handle missed reviews, access barriers and conduct reports. Confirm both privately before inviting learners. Choose a path and a realistic project workload. Share the path overview, rubric, weekly time estimates, accessible meeting alternatives and [code of conduct](../CODE_OF_CONDUCT.md). Agree on the same four Monday–Sunday windows and final deadline for everyone.

Copy this worksheet to restricted storage outside the repository. Keep the contacts and consent record separate from the coded progress sheet. Share the retention deadline, who can see each record and a private withdrawal channel before collecting anything.

| Session setup | Record before invitations |
|---|---|
| Path, project, preview commit and rubric version | |
| Facilitator, backup and private reporting channel | |
| Week dates, timezone and asynchronous deadlines | |
| Selected lessons and weekly workload including project hours | |
| Private review method and accessible alternatives | |
| Data steward, withdrawal instructions and deletion date | |

Offer separate choices in plain language. “Would you like to join this free four-week group? May the facilitator keep a coded record of weekly milestones and include your progress in grouped counts? Would you like to exchange a redacted project excerpt with a peer, or work privately with the facilitator?” Record only affirmative permissions. Learners can study without tracking, decline peer exchange, skip a question or leave at any time. No public repository, account, recording, analytics export or showcase submission is required.

### Weekly goals and check-ins

At each check-in ask “What did you try? What evidence changed your mind? Where did you get stuck? What will you try next?” Accept a private spoken, typed or written response. Offer a catch-up session within the four weeks. For a missed pairing the backup gives the same rubric feedback.

| Week | Goal | Milestone evidence |
|---|---|---|
| 1 | Complete the selected entry lesson and scope the capstone. | Show the final reflection or next step and identify one decision, input and rubric criterion. |
| 2 | Apply a second lesson and produce a first result. | Demonstrate a reproducible calculation, test or source check and describe one limit. |
| 3 | Review a capstone draft. | Exchange structured feedback with a consenting peer or the facilitator and identify one revision to consider. |
| 4 | Revise and demonstrate the project privately. | Show the required project artifacts, explain a decision with evidence and describe how you handled the review. |

### Private capstone review

Pair only learners who both opted in. Use synthetic data and remove identifiers, secrets, contact details and file metadata. Share only the excerpt needed for the chosen criterion. A live walkthrough can replace file transfer. Reviewers should assess the work against the published rubric, avoid judging the author and keep the material within the pair. Delete shared excerpts after review. Send conduct concerns privately to the moderator.

Copy one card per criterion. The learner can explain why they declined a suggestion. Give reviewers a private thank-you and check whether the review format worked for them.

| Prompt | Response |
|---|---|
| Which criterion and rubric level does the excerpt support? | |
| Which specific result or step supports your judgment? | |
| What is unclear or difficult to verify? | |
| What one change would you try, and how could the author check it? | |
| Author response — what changed or stayed, why, and what did you verify? | |

### Completion worksheet

Freeze the measurement group at the start of week one. Assign a random code to each enrolled learner who agreed to tracking. Keep a single row per code and record only milestone status. Mark each week **met**, **incomplete** or **unobserved**. A later demonstration before the deadline can fill an earlier gap. Leave the status unobserved when evidence is missing. Keep optional feedback separate and summarize recurring barriers without identifying anecdotes.

| Code | Week 1 | Week 2 | Week 3 | Week 4 | All four met by deadline? |
|---|---|---|---|---|---|
| | | | | | |

Report completion as distinct learners meeting all four milestones by the deadline divided by all tracked enrollees at the start whose consent remains in force. Keep no-shows and early departures in that denominator while permission remains. On withdrawal of tracking consent, delete the row and contact link, adjust the denominator and explain the adjustment in aggregate where safe. Report an unavailable rate for a zero denominator. Report late joiners separately. Completion measures participation in the agreed work. Score mastery separately against the rubric and use the [progress definitions](#what-counts-as-progress) for product measures.

| Closeout field | Aggregate result |
|---|---|
| Observation dates, path and build | |
| Tracked denominator and consent exclusions where safe | |
| Met, incomplete and unobserved counts for each week | |
| All four met / eligible tracked learners and completion rate | |
| Common barrier, proposed change, owner and retest date | |
| Deletion confirmed by steward and date | |

At closeout ask “Which check-in helped you make a change? Which task was hardest to complete privately? What should we change next time?” Publish only grouped results that cannot single anyone out. Suppress small breakdowns, remove private files by the agreed deadline and record the deletion check. Leave the pilot pending until a facilitator has run all four weeks and documented the outcomes.

## Optional tutor boundary

The [tutor review protocol](TUTOR-REVIEW.md) sets out the first task, attempt requirement, factual checks, consent, data limits and fallback behavior for a future experiment. The current pilot uses authored assistance only.
