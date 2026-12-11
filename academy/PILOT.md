# Academy pilot guide

## Gradient Descent usability check

Run a short lab usability check with 3–5 learners. Use a verified combined preview build from GitHub Actions and record its commit. Include at least one learner who prefers 2D or keyboard input and at least one who is comfortable with introductory machine learning. Record independent instructional and technical review before release.

### Tasks

1. Ask the learner to locate the Machine Learning Engineer path, say what skills it assumes, and find the optimization lesson.
2. Before showing the lab, ask what could happen when an optimizer takes a much larger step down a valley. Record their prediction in their own words.
3. Have them run a small-rate and a large-rate trial from the same start. Ask them to use the readings to explain the difference.
4. Give the learner their preferred presentation mode. Ask them to find the same evidence using the alternative. Ask a keyboard learner to operate the controls and table without pointer input.
5. Give an unseen loss sequence with widening oscillations. Ask the learner to diagnose it, choose a controlled experiment, and explain which evidence would support their conclusion.
6. Ask the learner to return to saved progress and explain what the review date means. Ask them to describe the next step they would take on their own.

### Record evidence

For each participant, record mode, device category, unaided completion, initial prediction, explanation, transfer result, navigation or interaction barriers, and issues to fix. Use participant codes and keep personal details out of public notes. A proficient transfer response recognizes growing loss as possible instability, changes the learning rate while holding the data and initial parameters fixed, and uses the result to support or revise the diagnosis.

## Release pilot

After independent review, recruit ten external learners across both launch audiences and verify that each completes at least three lessons. Use the academy’s `/pilot/` page for three-item matched forms. The page offers a distinct set of three lessons for each audience and keeps scores on the device. Record application work and intent to continue. The two delayed forms cover those same objectives using new examples. Have learners return in the same browser on days 7–13 and 30–37 after the post-check. Report matched scores, counts, accessibility findings, attrition, and limitations. Keep prototype usability findings separate from release efficacy figures.


### Facilitate and report the pilot

1. Assign an anonymous participant code in the facilitator’s roster and explain the voluntary download and sharing step. Record invitation count, completion, and consent separately from the score files.
2. Have the learner choose their path, submit the pre-check, complete the three linked lessons, and return in the same browser for the post-check. Observe one application task per learner. Record whether they passed the evidence standard, device category, barriers, and intent to continue.
3. Accept the latest file per participant and path. Replace an earlier export when the learner chooses to share a later one. Store files outside the repository. From the academy directory, run `python scripts/report-pilot.py path-to-score-reports`. Report matched pairs, means before and after, change, and the paired effect size where there is variation and more than one pair. Existing paired files remain readable.
4. Publish aggregated results. Report attrition from the roster and the limitations of short forms. The report lists matched post-check and delayed scores separately for each window and gives the mean elapsed days. Use the roster to state how many participants had each full follow-up window and how many returned. The downloaded file contains elapsed days only. Keep exact dates and identifiers in the facilitator’s separate records.
5. Use the definitions below for the facilitator's evidence. Record the observation window and its end date before enrolling learners. Publish the same denominators for comparisons and explain any changes.

### What counts as progress

During the pilot, the facilitator records dates and pass outcomes by participant code and lesson, module, or project ID for learners who agree to share them. The score export contains paired totals only. Keep the roster, consent record, and learner materials private. Agree on a retention period and a way to withdraw before collecting evidence. Publish aggregated counts with the number observed and the number missing.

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
    "metrics": {
      "activation": { "successes": 3, "observed": 5, "eligible": 5 },
      "return_7_day": { "successes": 2, "observed": 3, "eligible": 5 }
    },
    "calibration": {
      "early": { "2": { "correct": 2, "attempts": 3 } },
      "later": { "2": { "correct": 3, "attempts": 4 } }
    }
  }
}
```

The example uses fictional counts. Use `activation`, `lesson_completion`, `module_mastery`, `return_7_day`, `return_30_day`, `project_submission`, and `review_adherence` for the metrics above. Calibration compares first attempts on equivalent early and later sets by confidence level and reports the counts beside accuracy. Use levels 1–3 for “I’m guessing,” “Somewhat sure,” and “Very sure.” Assess whether the pattern improved in light of the sample sizes.

### Optional study counts

Learners can opt in on Privacy and progress and share the resulting download separately. Use it for descriptive counts such as which item IDs drew incorrect answers, how often participants opened the available hint, and where a graphics fallback appeared. Quiz confidence zero means the learner skipped the confidence question. A path choice, lesson visit, or opened GitHub draft may repeat. Count published submissions from the facilitator roster, and verify lesson and application criteria from the work learners share. Use the roster to establish eligible learners, timing, first attempts, and returns.

The download contains event totals and a count of days with activity. The browser keeps at most 400 day-by-event rows across the last 30 UTC days. The academy never transmits these counts. Use the separately consented facilitator records for participant-level outcomes and the delayed forms for retention. Report how many participants shared a summary before interpreting the counts.
