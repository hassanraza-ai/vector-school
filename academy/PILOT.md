# Gradient Descent preview pilot

Run a short lab usability check with 3–5 learners before scaling lesson and scene production. Use a verified preview build from GitHub Actions. Include at least one learner who prefers 2D or keyboard input and at least one who is comfortable with introductory machine learning. The preview has one lesson with automated build and browser checks. Record independent instructional and technical review before release.

## Tasks

1. Ask the learner to locate the Machine Learning Engineer path, say what skills it assumes, and find the optimization lesson.
2. Before showing the lab, ask what could happen when an optimizer takes a much larger step down a valley. Record their prediction in their own words.
3. Have them run a small-rate and a large-rate trial from the same start. Ask them to use the readings to explain the difference.
4. Give the learner their preferred presentation mode. Ask them to find the same evidence using the alternative. Ask a keyboard learner to operate the controls and table without pointer input.
5. Give an unseen loss sequence with widening oscillations. Ask the learner to diagnose it, choose a controlled experiment, and explain which evidence would support their conclusion.
6. Ask the learner to return to saved progress and explain what the review date means. Ask them to describe the next step they would take on their own.

## Record evidence

For each participant, record mode, device category, unaided completion, initial prediction, explanation, transfer result, navigation or interaction barriers, and issues to fix. Use participant codes and keep personal details out of public notes. A proficient transfer response recognizes growing loss as possible instability, changes the learning rate while holding the data and initial parameters fixed, and uses the result to support or revise the diagnosis.

## Release pilot

After independent review, recruit ten external learners across both launch audiences and verify that each completes at least three lessons. Use the academy’s `/pilot/` page for three-item matched forms. The page offers a distinct set of three lessons for each audience and keeps scores on the device. Record application work and intent to continue. Follow up at 7 and 30 days for retention. Report matched scores, counts, accessibility findings, attrition, and limitations. Keep prototype usability findings separate from release efficacy figures.


### Facilitate and report the pilot

1. Assign an anonymous participant code in the facilitator’s roster and explain the voluntary download and sharing step. Record invitation count, completion, and consent separately from the score files.
2. Have the learner choose their path, submit the pre-check, complete the three linked lessons, and return in the same browser for the post-check. Observe one application task per learner. Record whether they passed the evidence standard, device category, barriers, and intent to continue.
3. Accept one paired file per participant and path. Store files outside the repository. From the academy directory, run `python scripts/report-pilot.py path-to-score-reports`. Report matched pairs, means before and after, change, and the paired effect size where there is variation and more than one pair.
4. Publish aggregated results. Report attrition from the roster and the limitations of short forms. Follow up at 7 and 30 days and record response counts. Report delayed retention separately from the immediate check.
5. Use the [draft KPI definitions](../ai-academy-plan/11-analytics-and-efficacy.md). For the weekly north-star count during the pilot, tally each distinct consenting learner once when they meet both the mastery and application criteria on linked concepts.
