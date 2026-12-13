import { assessments as agentsAssessments } from "./agents-questions.ts";
import { assessments as roboticsAssessments } from "./robotics-questions.ts";
import { assessments as safetyAssessments } from "./safety-questions.ts";
import { assessments as edgeAssessments } from "./edge-questions.ts";
import { assessments as mediaAssessments } from "./media-questions.ts";
import { assessments as domainAssessments } from "./domain-questions.ts";
import { assessments as architectAssessments } from "./architect-questions.ts";
import { assessments as dataengAssessments } from "./dataeng-questions.ts";
import { assessments as genaiAssessments } from "./genai-assessments.ts";
import { assessments as mlopsAssessments } from "./mlops-assessments.ts";
import { assessments as visionAssessments } from "./vision-assessments.ts";
import { assessments as nlpAssessments } from "./nlp-assessments.ts";
import { assessments as productAssessments } from "./product-assessments.ts";
import { assessments as researchAssessments } from "./research-assessments.ts";
import { moduleItem, type ModuleAssessment } from "./module-assessment.ts";

export const assessments: Record<string, ModuleAssessment> = {
  ...genaiAssessments,
  ...mlopsAssessments,
  ...visionAssessments,
  ...nlpAssessments,
  ...productAssessments,
  ...researchAssessments,
  ...agentsAssessments,
  ...roboticsAssessments,
  ...safetyAssessments,
  ...edgeAssessments,
  ...mediaAssessments,
  ...domainAssessments,
  ...architectAssessments,
  ...dataengAssessments,
  "ai-use-case-audit": {
    id: "module-check-ai-use-case-audit",
    threshold: 0.8,
    forms: [
      [
        moduleItem("foundation-module-recall-1-coverage", "Coverage gaps", "sampling-gaps", 2,
          "A museum surveys only visitors who booked a morning tour. Which result remains uncertain?", 1, [
            ["How many morning-tour surveys were returned.", "The survey can count its own responses."],
            ["Whether evening visitors face the same barriers.", "People attending in the evening had no chance to answer."],
            ["Whether an individual morning visitor answered yes.", "Individual recorded answers can establish that."],
          ]),
        moduleItem("foundation-module-recall-1-privacy", "Privacy in prompts", "safe-prompting", 1,
          "You want help drafting an appointment reminder. What should the example contain?", 2, [
            ["A real name with the date removed.", "The name is unnecessary for drafting the reminder."],
            ["The client’s record with its title removed.", "Removing the title leaves potentially identifying details."],
            ["A fictional name and the necessary scheduling rules.", "This keeps the drafting task realistic without exposing a client record."],
          ]),
        moduleItem("foundation-module-recall-1-verification", "Claim verification", "verify-generated-claims", 2,
          "A tool says the city pool allows evening lessons. Its source describes the hours but never mentions lessons. How should you record the claim?", 0, [
            ["Evening lessons are unverified.", "Opening hours alone do not establish a class schedule."],
            ["Evening lessons are confirmed.", "The source does not show what classes are offered."],
            ["Evening lessons are cancelled.", "An absence of evidence in these hours is not evidence of cancellation."],
          ]),
        moduleItem("foundation-module-recall-1-ownership", "Ownership of mitigations", "ai-risk-decisions", 2,
          "A booking assistant occasionally creates duplicate reservations. Which mitigation has a clear escalation owner?", 1, [
            ["Ask the team to pay more attention.", "This names no one with authority to intervene."],
            ["Have the duty coordinator pause automatic booking when a duplicate is confirmed.", "A specific role and trigger make it possible to act."],
            ["Assume customers will report every duplicate.", "Incomplete reporting leaves failures undetected and assigns no intervention owner."],
          ]),
        moduleItem("foundation-module-recall-1-baseline", "Comparing against a baseline", "audit-an-ai-use-case", 2,
          "An AI tool drafts school announcements. What is the most informative baseline?", 0, [
            ["Have staff draft the same announcements using their current process.", "Comparing the same tasks makes the improvement claim testable."],
            ["Use the best draft the AI tool has ever produced.", "One selected AI output does not represent current staff practice."],
            ["Record how many people opened the new tool.", "Adoption does not establish the quality or speed of the drafting workflow."],
          ]),
      ],
      [
        moduleItem("foundation-module-recall-2-coverage", "Coverage gaps", "sampling-gaps", 2,
          "A housing office tests its online assistant only with desktop users. Which result remains uncertain?", 0, [
            ["Whether people applying by phone can complete the same steps.", "Phone users are missing from the evidence."],
            ["Whether every recorded desktop test used a desktop.", "That is known from the test setup."],
            ["How many desktop users finished the test.", "The completion count comes from the tests already run."],
          ]),
        moduleItem("foundation-module-recall-2-privacy", "Privacy in prompts", "safe-prompting", 1,
          "A staff member wants formatting help with a complaint reply. What can they safely use for the formatting exercise?", 1, [
            ["An actual complaint with the last name shortened.", "The narrative and remaining details may still identify the person."],
            ["An invented scenario with the same formatting requirements.", "The exercise preserves the needed structure without using a real complaint."],
            ["A full record with a private label attached.", "A label alone does not remove private details."],
          ]),
        moduleItem("foundation-module-recall-2-verification", "Claim verification", "verify-generated-claims", 2,
          "A generated answer says a grant closes on Friday. A source lists last year’s deadline only. What should you record?", 2, [
            ["The current deadline is Friday.", "Last year’s date does not verify this year’s deadline."],
            ["The current grant has closed.", "The source does not establish that the current grant is closed."],
            ["The current deadline is unverified.", "Find the current notice before relying on the claim."],
          ]),
        moduleItem("foundation-module-recall-2-ownership", "Ownership of mitigations", "ai-risk-decisions", 2,
          "A tool sometimes suggests inaccessible rooms for an event. Which mitigation can actually be carried out?", 0, [
            ["Have the venue coordinator stop automated room suggestions after one confirmed access mismatch.", "Someone who can intervene has a clear stopping condition."],
            ["Say that the organization values accessible events.", "A statement of intent neither assigns ownership nor sets a trigger."],
            ["Ask attendees to solve access problems themselves.", "People affected by the error may have no authority to correct it."],
          ]),
        moduleItem("foundation-module-recall-2-baseline", "Comparing against a baseline", "audit-an-ai-use-case", 2,
          "An assistant summarizes intake calls. What is a fair comparison with the current process?", 2, [
            ["Compare assistant summaries of easy calls with staff summaries of difficult calls.", "Changing case difficulty confounds the comparison."],
            ["Count how many words the assistant generated.", "Length alone does not show improvement over staff work."],
            ["Have staff and the assistant summarize the same fictional calls against the same criteria.", "A shared case set and scoring method make the comparison interpretable."],
          ]),
      ],
    ],
    application: [
      {
        id: "foundation-module-application-1",
        difficulty: 3,
        prompt: "A college tests an enrollment assistant against staff answers. It meets the accuracy target for routine questions but repeatedly gives incorrect fee-waiver eligibility advice. Which pilot scope best fits these results?",
        options: [
          "Pilot a limited routine FAQ and route fee-waiver questions to staff before the tool answers them.",
          "Pilot both types of questions and have staff review a weekly sample of the answers already sent.",
          "Pilot fee-waiver replies first and route only questions the tool marks as uncertain to staff.",
        ],
        correct: 0,
        feedback: [
          "The pilot uses the tested strength and puts the observed failure under staff control before a reply goes out.",
          "A weekly sample can reveal new errors, but students could act on an incorrect waiver answer before review.",
          "The test showed errors on waiver questions and gave no evidence that the tool can reliably identify its own uncertainty.",
        ],
      },
      {
        id: "foundation-module-application-2",
        difficulty: 3,
        prompt: "A repair cooperative tests an assistant using staff-checked answers. It meets the target for opening hours and drop-off instructions but repeatedly gets item-specific repair prices wrong. Which pilot scope best fits these results?",
        options: [
          "Pilot answers to routine and price questions and correct any prices that customers report as wrong.",
          "Pilot hours and drop-off replies and route requests for repair prices to staff before sending a quote.",
          "Pilot price replies for common items and route questions to staff only when the assistant gives no quote.",
        ],
        correct: 1,
        feedback: [
          "Customer reports come after a reply and may miss prices that people accept as correct.",
          "The pilot covers the tasks that met the target and leaves item-specific quotes with staff.",
          "This lets the assistant give an incorrect quote. The evidence does not establish reliable pricing even for common items.",
        ],
      },
    ],
  },
  "ml-evaluation": {
    id: "module-check-ml-evaluation",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ml-module-recall-1-baseline", "Baselines", "fit-a-first-model", 2,
          "A regression model predicts delivery time. Which constant is a reasonable baseline to compare by mean absolute error?", 1, [
            ["The median delivery time from the held-out set.", "A baseline fitted to evaluation outcomes gets information the model should not see."],
            ["The median delivery time from the training set.", "The training median is a simple baseline suited to absolute error."],
            ["The largest delivery time across all cases.", "Using held-out cases breaks independence, and the largest value has no general link to typical error."],
          ]),
        moduleItem("ml-module-recall-1-leakage", "Data leakage", "prevent-data-leakage", 1,
          "You predict late shipments when they leave the warehouse. Which feature would leak future information?", 2, [
            ["The warehouse departure hour.", "Departure hour is already known when the prediction is made."],
            ["The planned destination region.", "Destination region is known before the shipment leaves."],
            ["The date the shipment actually arrived.", "Actual arrival is recorded after the prediction should be made."],
          ]),
        moduleItem("ml-module-recall-1-grouped", "Grouped validation", "estimate-generalization", 2,
          "Several readings come from each physical meter. The model will be used on new meters. How should validation divide those readings?", 0, [
            ["Keep all readings from each meter in a single fold.", "Holding out meters matches the intended use on new meters."],
            ["Put some readings from every meter in every fold.", "The model could exploit traits of meters seen during training."],
            ["Split on the sign of the target measurement.", "That split does not keep related readings together."],
          ]),
        moduleItem("ml-module-recall-1-threshold", "Thresholds and error costs", "evaluate-classifier", 2,
          "A team can review at most 12 alerts per day. What should accompany recall when choosing a threshold on development data?", 2, [
            ["The highest score assigned to any single alert.", "The highest score does not reveal how many alerts the team must handle."],
            ["The number of available features.", "Feature count does not measure workload."],
            ["How many cases the threshold would flag.", "The flagged count assesses workload against the review limit."],
          ]),
        moduleItem("ml-module-recall-1-pipeline", "Preprocessing inside a pipeline", "build-a-pipeline", 2,
          "A model imputes missing temperatures with the median. Where should each fold learn its median?", 1, [
            ["From all records once before validation.", "That would let validation rows influence training."],
            ["From that fold’s training records only.", "The fitted median is then reused when evaluating the fold."],
            ["From validation records just before scoring.", "That refits the rule using the data the evaluation is meant to hold out."],
          ]),
      ],
      [
        moduleItem("ml-module-recall-2-baseline", "Baselines", "fit-a-first-model", 2,
          "A model predicts daily customer visits. Which comparison fairly evaluates a constant median baseline?", 0, [
            ["Learn the median on training days and score both predictors on the same reserved days.", "Both predictions use the same independent target values and scoring rule."],
            ["Learn the median separately on the reserved days.", "The baseline would have access to the evaluation answers."],
            ["Score the baseline on training days and the model on reserved days.", "Different evaluation sets cannot establish which predictor performed better."],
          ]),
        moduleItem("ml-module-recall-2-leakage", "Data leakage", "prevent-data-leakage", 1,
          "A repair shop estimates job cost before an inspection. Which value is unavailable at that moment?", 1, [
            ["The requested work category.", "The request is already known before inspection."],
            ["The final amount charged on the completed invoice.", "The invoice is created after the prediction and reveals the outcome."],
            ["The machine model supplied by the customer.", "The customer provides it before the inspection."],
          ]),
        moduleItem("ml-module-recall-2-grouped", "Grouped validation", "estimate-generalization", 2,
          "A garden classifier uses multiple photos of each plant. It must work on new plants. How should folds be formed?", 2, [
            ["Randomly place each photo in a fold without tracking its plant.", "Related photos could appear in both the training and validation sides."],
            ["Put dark photos in one fold and bright photos in another.", "Lighting alone does not separate individual plants."],
            ["Keep all photos of a plant together and hold out entire plants.", "The test then measures performance on plants unseen during fitting."],
          ]),
        moduleItem("ml-module-recall-2-threshold", "Thresholds and error costs", "evaluate-classifier", 2,
          "Lowering an alert threshold catches more positive cases in development. What must you check before recommending that change?", 0, [
            ["Whether the resulting review count fits the team’s available capacity.", "Higher recall can require more reviews than the team can handle."],
            ["Whether the most confident case keeps the same score.", "The decision threshold can change workload without changing any scores."],
            ["Whether the held-out set can be used to pick the best threshold.", "Choosing based on held-out outcomes removes the independent evaluation."],
          ]),
        moduleItem("ml-module-recall-2-pipeline", "Preprocessing inside a pipeline", "build-a-pipeline", 2,
          "An encoder learns category columns from training. What should happen to its fitted columns at validation time?", 1, [
            ["Rebuild the columns from the validation records.", "Refitting changes the input representation and uses reserved evidence."],
            ["Keep the training columns and apply the configured behavior for unseen categories.", "A fixed mapping makes validation representative of new requests."],
            ["Add any unseen column and train again on the validation case.", "This lets the validation data shape the model it is meant to evaluate."],
          ]),
      ],
    ],
    application: [
      {
        id: "ml-module-application-1",
        difficulty: 3,
        prompt: "A model uses several sensor readings per building and will predict equipment faults in buildings it has never seen. Some sensor values are missing. Which validation plan best estimates performance on a new building?",
        options: [
          "Hold out whole buildings in each fold and learn replacement values from that fold’s training buildings.",
          "Hold out whole buildings in each fold and learn replacement values once from all buildings before validation.",
          "Split individual readings at random and learn replacement values from each fold’s training readings.",
        ],
        correct: 0,
        feedback: [
          "The fold holds out unseen buildings and uses only its training data to fit both the replacement rule and model.",
          "The groups stay separate, but readings from the held-out buildings influence the fitted replacement values.",
          "The replacement rule uses only training rows, but the same building’s readings can still appear on both sides.",
        ],
      },
      {
        id: "ml-module-application-2",
        difficulty: 3,
        prompt: "A classifier uses measurements from several pages per book and must detect damaged pages in books it has never seen. The pipeline learns a scale for each measurement. Which validation plan best estimates performance on a new book?",
        options: [
          "Split pages at random and learn scaling parameters from each fold’s training pages.",
          "Hold out whole books in each fold and learn scaling parameters from that fold’s training books.",
          "Hold out whole books in each fold and learn scaling parameters once from the entire collection.",
        ],
        correct: 1,
        feedback: [
          "The scaling rule uses only training pages, but pages from the same book can still appear on both sides.",
          "The fold tests unseen books and limits both scaling and model fitting to the training books.",
          "The groups stay separate, but pages from held-out books influence the fitted scaling parameters.",
        ],
      },
    ],
  },
  "analytics-records": {
    id: "module-check-analytics-records",
    threshold: 0.8,
    forms: [
      [
        moduleItem("analytics-records-recall-1-1", "Visit keys", "audit-arrivals", 2,
          "Which key distinguishes repeated visits to a stop on a loop within one trip?", 1, [
            ["Stop name", "Both visits share the same name."],
            ["Stop sequence number", "Sequence distinguishes the first and second pass."],
          ]),
        moduleItem("analytics-records-recall-1-2", "Duplicate records", "audit-arrivals", 1,
          "A sensor sent the same event twice with the same ID. How many visits does it establish?", 1, [
            ["Two", "Counting messages inflates visits."],
            ["One", "A repeated transmission adds no new visit."],
          ]),
        moduleItem("analytics-records-recall-1-3", "Clock arithmetic", "clean-arrival-times", 2,
          "Which delay fits 09:57 scheduled and 10:06 observed on the same day?", 1, [
            ["49 minutes", "Subtracting minute fields ignores the hour."],
            ["9 minutes", "Three minutes plus six cross the hour."],
          ]),
        moduleItem("analytics-records-recall-1-4", "Invalid values", "clean-arrival-times", 2,
          "How should an impossible clock value like 09:78 enter a delay calculation?", 1, [
            ["Convert it to 10:18 automatically", "Overflow may hide a transcription error."],
            ["Flag it for verification and exclude it pending correction", "It cannot support a measured delay."],
          ]),
        moduleItem("analytics-records-recall-1-5", "Match counts", "join-arrivals", 2,
          "Three schedule rows each match two logs. How many rows result from an inner join?", 0, [
            ["6", "Every match contributes a row."],
            ["3", "That assumes one match per trip."],
          ]),
      ],
      [
        moduleItem("analytics-records-recall-2-1", "Visit keys", "audit-arrivals", 2,
          "What distinguishes trips sharing a departure time and route on different days?", 0, [
            ["Service date", "It separates the daily departures."],
            ["Route length", "A route can keep the same length for weeks."],
          ]),
        moduleItem("analytics-records-recall-2-2", "Duplicate records", "audit-arrivals", 1,
          "Should two buses arriving together at the same stop count as duplicate visits?", 1, [
            ["Yes", "Time alone cannot identify a visit."],
            ["No", "Different buses can share the same timestamp."],
          ]),
        moduleItem("analytics-records-recall-2-3", "Clock arithmetic", "clean-arrival-times", 2,
          "Which delay fits 09:05 scheduled and 08:59 observed on the same morning?", 1, [
            ["6 minutes", "The sign distinguishes early from late."],
            ["−6 minutes", "Arrival precedes the schedule by six minutes."],
          ]),
        moduleItem("analytics-records-recall-2-4", "Invalid values", "clean-arrival-times", 2,
          "A blank time is exported as zero. What should happen before computing delays?", 1, [
            ["Treat every zero as midnight", "That creates false observations."],
            ["Recover the missing-value indicator", "Midnight and missing time have different meanings."],
          ]),
        moduleItem("analytics-records-recall-2-5", "Match counts", "join-arrivals", 2,
          "A left join preserves four schedule rows. One matches two logs and the rest match once. How many output rows result?", 1, [
            ["4", "Preserving keys does not prevent repetition."],
            ["5", "One extra match adds a row."],
          ]),
      ],
    ],
    application: [
      {
        id: "analytics-records-application-1",
        difficulty: 3,
        prompt: "A cleaned table has exactly as many rows as the schedule after an inner join. Can one lost trip hide behind another with two matches?",
        options: ["Yes, compare key sets and per-key counts", "No, matching totals establish complete coverage"],
        correct: 0,
        feedback: ["One extra row offsets a missing row.", "Totals cannot reveal substitutions."],
      },
      {
        id: "analytics-records-application-2",
        difficulty: 3,
        prompt: "A report shows 100% on-time arrivals after dropping invalid times. Fifteen of 40 scheduled trips had invalid times. What should the reviewer request?",
        options: ["Show 25 valid observations and investigate the 15 exclusions", "Apply the 100% figure to all 40 trips"],
        correct: 0,
        feedback: ["The excluded trips could change the overall result.", "No valid delay exists for the excluded cases."],
      },
    ],
  },
  "analytics-comparison": {
    id: "module-check-analytics-comparison",
    threshold: 0.8,
    forms: [
      [
        moduleItem("analytics-comparison-recall-1-1", "Threshold rules", "compare-late-rates", 1,
          "A rule marks delays of five minutes or more as late. Does exactly five count?", 0, [
            ["Yes", "The boundary is included."],
            ["No", "That would require a strict inequality."],
          ]),
        moduleItem("analytics-comparison-recall-1-2", "Denominators", "compare-late-rates", 2,
          "Eight trips are late and 32 on time. What fraction of observed trips ran late?", 1, [
            ["25%", "Eight over 32 compares late with punctual trips."],
            ["20%", "Eight of forty ran late."],
          ]),
        moduleItem("analytics-comparison-recall-1-3", "Extreme cases", "bound-missing-arrivals", 2,
          "Among 25 scheduled trips, 4 are late and 3 unknown. What is the maximum late rate?", 1, [
            ["16%", "This assumes all unknowns are punctual."],
            ["28%", "Seven of 25 could be late."],
          ]),
        moduleItem("analytics-comparison-recall-1-4", "Comparability", "chart-route-reliability", 2,
          "A route uses a two-minute late cutoff and another uses ten minutes. What should precede a direct comparison?", 0, [
            ["Recalculate with a common rule", "The same delay must receive the same label."],
            ["Round both rates equally", "Rounding cannot align definitions."],
          ]),
        moduleItem("analytics-comparison-recall-1-5", "Displaying uncertainty", "chart-route-reliability", 2,
          "What should endpoints on a missing-data range represent?", 1, [
            ["Earliest and latest arrivals", "Those are clock times."],
            ["Extreme possible rates", "They correspond to assigning unknowns to either outcome."],
          ]),
      ],
      [
        moduleItem("analytics-comparison-recall-2-1", "Threshold rules", "compare-late-rates", 1,
          "The late cutoff is at least five minutes. Does a delay of four qualify?", 1, [
            ["Yes", "The delay must reach five."],
            ["No", "Four is below the cutoff."],
          ]),
        moduleItem("analytics-comparison-recall-2-2", "Denominators", "compare-late-rates", 2,
          "Of 60 runs, 10 are unobserved and 15 late. What is the observed late fraction?", 0, [
            ["30%", "Fifteen divided by fifty is 0.30."],
            ["25%", "Sixty includes unknown outcomes."],
          ]),
        moduleItem("analytics-comparison-recall-2-3", "Extreme cases", "bound-missing-arrivals", 2,
          "Among 40 trips, 8 are late and 4 unknown. What is the minimum late rate?", 0, [
            ["20%", "Eight of forty are confirmed late."],
            ["30%", "That puts every unknown in the late group."],
          ]),
        moduleItem("analytics-comparison-recall-2-4", "Comparability", "chart-route-reliability", 2,
          "One chart reports late rates and another on-time rates for fully observed trips. How can they share a late-rate axis?", 1, [
            ["Divide the on-time percentage by two", "Halving has no link to the complement."],
            ["Subtract the on-time percentage from 100%", "The categories are complementary."],
          ]),
        moduleItem("analytics-comparison-recall-2-5", "Displaying uncertainty", "chart-route-reliability", 2,
          "A route has zero observed trips. How should its observed rate appear?", 1, [
            ["0% late", "That implies evidence of punctuality."],
            ["Unavailable", "The denominator is zero."],
          ]),
      ],
    ],
    application: [
      {
        id: "analytics-comparison-application-1",
        difficulty: 3,
        prompt: "Route A has 8 late trips and 4 unknown in 100. Route B has 15 late in 100 with complete data. Is A lower even in its worst case?",
        options: ["No", "Yes"],
        correct: 1,
        feedback: ["Four unknowns cannot close a seven-trip gap.", "Twelve percent remains below fifteen percent."],
      },
      {
        id: "analytics-comparison-application-2",
        difficulty: 3,
        prompt: "A has 4 known late and 6 unknown in 50. B has 7 late in 50 with complete data. Is A guaranteed to have fewer late trips?",
        options: ["Yes", "No"],
        correct: 1,
        feedback: ["The known four are only a lower bound.", "Ten late trips are possible for A."],
      },
    ],
  },
  "analytics-decisions": {
    id: "module-check-analytics-decisions",
    threshold: 0.8,
    forms: [
      [
        moduleItem("analytics-decisions-recall-1-1", "Available inputs", "forecast-arrivals", 1,
          "Can a forecast made before departure use the actual destination arrival for this trip?", 1, [
            ["Yes", "Being in the final file does not imply availability."],
            ["No", "That outcome lies in the future."],
          ]),
        moduleItem("analytics-decisions-recall-1-2", "Simple forecasts", "forecast-arrivals", 2,
          "A group has 3 late trips among 12 observations. What is its historical frequency forecast?", 1, [
            ["0.75", "This describes punctuality."],
            ["0.25", "Three divided by twelve is one quarter."],
          ]),
        moduleItem("analytics-decisions-recall-1-3", "Binary Brier score", "score-reserved-days", 2,
          "Two trips had forecasts 0.2 and 0.6. Both were punctual. What is the Brier score?", 1, [
            ["0.40", "The sum of losses needs division by two."],
            ["0.20", "Average 0.04 and 0.36."],
          ]),
        moduleItem("analytics-decisions-recall-1-4", "Trial comparison", "test-a-schedule", 2,
          "A trial changes timetables and adds drivers together. Can it isolate the timetable effect?", 1, [
            ["Yes", "A before-after difference bundles both changes."],
            ["No", "Staffing also changed."],
          ]),
        moduleItem("analytics-decisions-recall-1-5", "Reporting scope", "investigate-bus-reliability", 2,
          "Only winter weekdays were sampled. What scope does the report directly support?", 1, [
            ["A year-round estimate with no qualifications", "Seasonal variation is unknown."],
            ["Observed winter weekdays", "Other seasons and weekends remain untested."],
          ]),
      ],
      [
        moduleItem("analytics-decisions-recall-2-1", "Available inputs", "forecast-arrivals", 1,
          "Can a morning prediction use yesterday’s verified delay known last night?", 0, [
            ["Yes", "It was available at forecast time."],
            ["No", "Historical outcomes can be legitimate inputs."],
          ]),
        moduleItem("analytics-decisions-recall-2-2", "Simple forecasts", "forecast-arrivals", 2,
          "A route has four late and six punctual trips. What probability of lateness does its empirical rate predict?", 1, [
            ["0.6", "This is the share of punctual trips."],
            ["0.4", "Divide four by the total of ten."],
          ]),
        moduleItem("analytics-decisions-recall-2-3", "Binary Brier score", "score-reserved-days", 2,
          "Two trips had forecasts 0.8 and 0.4. Both were late. What is the Brier score?", 1, [
            ["0.40", "The two losses must be averaged."],
            ["0.20", "Square the gaps to one and average 0.04 and 0.36."],
          ]),
        moduleItem("analytics-decisions-recall-2-4", "Trial comparison", "test-a-schedule", 2,
          "A trial always assigns the new schedule to quieter routes. Is route selection a concern?", 1, [
            ["No", "A larger trial can still preserve this bias."],
            ["Yes", "Demand may explain shorter delays."],
          ]),
        moduleItem("analytics-decisions-recall-2-5", "Reporting scope", "investigate-bus-reliability", 2,
          "One depot supplied all logs. What does a citywide recommendation need?", 0, [
            ["Evidence from other depots", "Conditions can differ by location."],
            ["More decimal places in the depot average", "Numerical precision cannot improve coverage."],
          ]),
      ],
    ],
    application: [
      {
        id: "analytics-decisions-application-1",
        difficulty: 3,
        prompt: "The candidate and baseline tie on reserved days, but training error favors the candidate. What can you conclude?",
        options: ["No measured reserved-day gain", "The candidate predicts future days better"],
        correct: 0,
        feedback: ["Training fit cannot override the tied independent comparison.", "The reserved results do not show improvement."],
      },
      {
        id: "analytics-decisions-application-2",
        difficulty: 3,
        prompt: "A new forecast wins on common days but fails to return values on storm days. The baseline always works. What should a deployment comparison include?",
        options: ["Coverage and storm-day fallback errors", "Only days when both returned values"],
        correct: 0,
        feedback: ["A complete operating policy must handle missing predictions.", "This removes the candidate’s hardest failures."],
      },
    ],
  },
  "deep-tensors": {
    id: "module-check-deep-tensors",
    threshold: 0.8,
    forms: [
      [
        moduleItem("deep-tensors-recall-1-1", "Layout", "trace-image-axes", 1,
          "Where is the channel axis in NHWC?", 1, [
            ["Second", "That describes NCHW."],
            ["Last", "C follows width."],
          ]),
        moduleItem("deep-tensors-recall-1-2", "Element counts", "trace-image-axes", 2,
          "How many values describe a single 4×5 RGB image?", 1, [
            ["20", "This counts pixels only."],
            ["60", "Each of twenty pixels has three values."],
          ]),
        moduleItem("deep-tensors-recall-1-3", "Preserving batches", "trace-image-axes", 2,
          "Flatten (5, 2, 3, 4) while preserving five examples. What shape results?", 0, [
            ["(5, 24)", "The three feature axes multiply to 24."],
            ["(1, 120)", "That combines examples."],
          ]),
        moduleItem("deep-tensors-recall-1-4", "Affine scores", "reproduce-logits", 2,
          "For input [3, 1], weights [2, 4] and bias −2, what is the raw score?", 1, [
            ["10", "The offset is missing."],
            ["8", "Six plus four minus two gives eight."],
          ]),
        moduleItem("deep-tensors-recall-1-5", "Class ordering", "reproduce-logits", 2,
          "Logits for A, B and C are [−4, −1, −2]. Which class wins by argmax?", 1, [
            ["A", "Largest magnitude is a different rule."],
            ["B", "Negative one is greatest."],
          ]),
      ],
      [
        moduleItem("deep-tensors-recall-2-1", "Layout", "trace-image-axes", 1,
          "Which axis comes first in NCHW?", 1, [
            ["Height", "H follows the channel axis."],
            ["Batch", "N counts examples."],
          ]),
        moduleItem("deep-tensors-recall-2-2", "Element counts", "trace-image-axes", 2,
          "How many values are in two 6×6 grayscale images with one channel?", 1, [
            ["36", "That covers a single image."],
            ["72", "Each image has 36 values."],
          ]),
        moduleItem("deep-tensors-recall-2-3", "Preserving batches", "trace-image-axes", 2,
          "Flatten (3, 1, 8, 8) for a per-image classifier. What shape results?", 1, [
            ["(64, 3)", "The leading batch axis would be lost."],
            ["(3, 64)", "There are 64 features per example."],
          ]),
        moduleItem("deep-tensors-recall-2-4", "Affine scores", "reproduce-logits", 2,
          "For input [1, 5], weights [−2, 2] and bias 3, what is the raw score?", 0, [
            ["11", "Negative two plus ten plus three gives eleven."],
            ["15", "The first weight is negative."],
          ]),
        moduleItem("deep-tensors-recall-2-5", "Class ordering", "reproduce-logits", 2,
          "Which class wins after adding 10 to both scores A=1 and B=3?", 0, [
            ["B", "A common shift preserves ordering."],
            ["A", "A gains no relative advantage."],
          ]),
      ],
    ],
    application: [
      {
        id: "deep-tensors-application-1",
        difficulty: 3,
        prompt: "A classifier expects 12 features per image. Four 2×2 RGB images became a single vector of 48. What restores per-image predictions?",
        options: ["Reshape the ordered images to (4, 12)", "Expand the weight matrix to 48 inputs"],
        correct: 0,
        feedback: ["Each example then matches the learned matrix.", "That would process all images jointly."],
      },
      {
        id: "deep-tensors-application-2",
        difficulty: 3,
        prompt: "A classifier trained on flattened channel-first inputs receives flattened channel-last data. Lengths match but scores differ. What should you check?",
        options: ["Ignore layout because lengths match", "Reorder axes before flattening to match training"],
        correct: 1,
        feedback: ["A valid matrix product can still use misplaced values.", "Each weight needs its original feature."],
      },
    ],
  },
  "deep-training": {
    id: "module-check-deep-training",
    threshold: 0.8,
    forms: [
      [
        moduleItem("deep-training-recall-1-1", "Local slope", "check-gradients", 1,
          "With a positive gradient, which small change lowers a lone weight’s loss locally?", 0, [
            ["Decrease the weight", "Move against the positive slope."],
            ["Increase the weight", "That follows the slope uphill."],
          ]),
        moduleItem("deep-training-recall-1-2", "Update magnitude", "check-gradients", 2,
          "Plain gradient descent starts at 1 with gradient −2 and rate 0.25. Where does it land?", 1, [
            ["0.5", "This ignores the gradient sign."],
            ["1.5", "Subtracting a negative half increases the value."],
          ]),
        moduleItem("deep-training-recall-1-3", "Chain rule", "check-gradients", 2,
          "The gradient arriving at y = 3w is 2. What reaches w?", 0, [
            ["6", "Multiply by the local derivative three."],
            ["5", "Adding ignores composition."],
          ]),
        moduleItem("deep-training-recall-1-4", "Checkpoint choice", "compare-loss-curves", 2,
          "Validation loss is 0.7, 0.4, 0.5 across three epochs. Which minimizes it?", 0, [
            ["Epoch 2", "The middle checkpoint has the smallest loss."],
            ["Epoch 3", "The latest checkpoint worsened."],
          ]),
        moduleItem("deep-training-recall-1-5", "Comparing runs", "compare-loss-curves", 2,
          "A second run changed batch size and learning rate. Can it isolate the learning rate effect?", 0, [
            ["No", "Two factors changed together."],
            ["Yes", "A loss difference alone cannot isolate either factor."],
          ]),
      ],
      [
        moduleItem("deep-training-recall-2-1", "Local slope", "check-gradients", 1,
          "With a negative gradient, which small change locally reduces loss?", 0, [
            ["Increase the weight", "Loss falls as the weight grows locally."],
            ["Decrease the weight", "This follows the uphill direction."],
          ]),
        moduleItem("deep-training-recall-2-2", "Update magnitude", "check-gradients", 2,
          "Plain gradient descent starts at −1 with gradient 3 and rate 0.2. Where does it land?", 0, [
            ["−1.6", "Subtract 0.6 from negative one."],
            ["−0.4", "This adds the update magnitude."],
          ]),
        moduleItem("deep-training-recall-2-3", "Chain rule", "check-gradients", 2,
          "The upstream derivative at y = −2w is 4. What reaches w?", 0, [
            ["−8", "Multiply four by negative two."],
            ["8", "The local slope is negative."],
          ]),
        moduleItem("deep-training-recall-2-4", "Checkpoint choice", "compare-loss-curves", 2,
          "Training loss falls during all epochs while validation loss is 0.3, 0.5, 0.6. Which epoch wins by validation loss?", 0, [
            ["Epoch 1", "It has the lowest validation loss."],
            ["Epoch 3", "It wins only on training fit."],
          ]),
        moduleItem("deep-training-recall-2-5", "Comparing runs", "compare-loss-curves", 2,
          "Which comparison measures the effect of batch size more directly?", 0, [
            ["Keep the learning rate and data fixed", "The batch size is the intended change."],
            ["Also swap the training dataset", "New examples introduce another difference."],
          ]),
      ],
    ],
    application: [
      {
        id: "deep-training-application-1",
        difficulty: 3,
        prompt: "A unit computes ReLU(3w) at w = 1. The upstream loss derivative is 2. A trace reports a weight gradient of 2. What was missed?",
        options: ["The ReLU should block the gradient", "The factor of three from the input"],
        correct: 1,
        feedback: ["Its input is positive.", "The active ReLU passes two and multiplication by three yields six."],
      },
      {
        id: "deep-training-application-2",
        difficulty: 3,
        prompt: "A unit computes ReLU(2w) at w = −1. The upstream derivative is 3. A trace reports a weight gradient of 6. What was missed?",
        options: ["The weight should receive three", "The inactive ReLU blocks the derivative"],
        correct: 1,
        feedback: ["That would also ignore the inactive gate.", "The negative input gives a zero local slope."],
      },
    ],
  },
  "deep-images": {
    id: "module-check-deep-images",
    threshold: 0.8,
    forms: [
      [
        moduleItem("deep-images-recall-1-1", "Spatial sharing", "fit-image-filters", 1,
          "Does shifting a patch to another interior location change the learned kernel coefficients?", 0, [
            ["No", "The same filter scans the image."],
            ["Yes", "The input can change while coefficients stay fixed."],
          ]),
        moduleItem("deep-images-recall-1-2", "Filter response", "fit-image-filters", 2,
          "A filter [−1, 1] covers [2, 7] in order. What is the dot product?", 0, [
            ["5", "Subtract two from seven."],
            ["9", "The negative coefficient matters."],
          ]),
        moduleItem("deep-images-recall-1-3", "Output shape", "fit-image-filters", 2,
          "At stride one without padding, how wide is a width-5 filter’s output on width 9?", 1, [
            ["4", "Include the last valid start."],
            ["5", "Nine minus five plus one gives five."],
          ]),
        moduleItem("deep-images-recall-1-4", "Error proportions", "inspect-batch-errors", 2,
          "Six of 24 images are wrong. What is the error rate?", 0, [
            ["25%", "Six is one quarter of 24."],
            ["75%", "That is accuracy."],
          ]),
        moduleItem("deep-images-recall-1-5", "Slice evidence", "inspect-batch-errors", 2,
          "Two errors among two blurry images give 100% error. What should accompany this rate?", 0, [
            ["A warning about the tiny sample", "Two cases give limited evidence."],
            ["A claim all blurry images fail", "The observation cannot guarantee a population rate."],
          ]),
      ],
      [
        moduleItem("deep-images-recall-2-1", "Spatial sharing", "fit-image-filters", 1,
          "What varies when one learned filter scans a nonuniform image?", 0, [
            ["The local input patch", "Different locations can expose different pixels."],
            ["The learned weights at each position", "Convolution shares them."],
          ]),
        moduleItem("deep-images-recall-2-2", "Filter response", "fit-image-filters", 2,
          "A filter [1, −1] covers [3, 8] in order. What is the dot product?", 1, [
            ["5", "Reversing the filter flips the sign."],
            ["−5", "Three minus eight is negative five."],
          ]),
        moduleItem("deep-images-recall-2-3", "Output shape", "fit-image-filters", 2,
          "At stride one without padding, how tall is a height-3 filter’s output on height 10?", 0, [
            ["8", "Ten minus three plus one gives eight."],
            ["10", "The boundary removes two positions."],
          ]),
        moduleItem("deep-images-recall-2-4", "Error proportions", "inspect-batch-errors", 2,
          "Nine of 30 images are correct. What is the error rate?", 0, [
            ["70%", "Twenty-one of thirty are wrong."],
            ["30%", "That is the correct share."],
          ]),
        moduleItem("deep-images-recall-2-5", "Slice evidence", "inspect-batch-errors", 2,
          "A slice has no errors in three examples. Is that enough to guarantee reliability?", 0, [
            ["No", "Rare failures can be absent in three cases."],
            ["Yes", "The sample rate need not hold elsewhere."],
          ]),
      ],
    ],
    application: [
      {
        id: "deep-images-application-1",
        difficulty: 3,
        prompt: "The model misses six of ten night photos but only four of ninety day photos. A dashboard shows 90% accuracy. What should the team report?",
        options: ["The overall score plus the 60% night error and sample count", "Only the overall score"],
        correct: 0,
        feedback: ["The aggregate is correct but hides a concentrated failure.", "That conceals the night disparity."],
      },
      {
        id: "deep-images-application-2",
        difficulty: 3,
        prompt: "A model scores 95% on 100 frames. All five mistakes occur among eight foggy frames. What warrants follow-up?",
        options: ["Investigate the 5/8 fog error with more independent scenes", "Treat fog error as 5%"],
        correct: 0,
        feedback: ["Errors cluster in a small slice.", "That divides by the entire collection."],
      },
    ],
  },
  "deep-attention": {
    id: "module-check-deep-attention",
    threshold: 0.8,
    forms: [
      [
        moduleItem("deep-attention-recall-1-1", "Score axes", "shape-attention", 1,
          "In QKᵀ, what does one row represent?", 1, [
            ["One key across all queries", "That describes a column."],
            ["One query scoring keys", "Rows inherit the query axis."],
          ]),
        moduleItem("deep-attention-recall-1-2", "Pair counts", "shape-attention", 2,
          "How many scores connect four queries to six keys in one head?", 1, [
            ["10", "Adding misses pairs."],
            ["24", "Every query scores six keys."],
          ]),
        moduleItem("deep-attention-recall-1-3", "Weighted values", "shape-attention", 2,
          "Weights [0.25, 0.75] combine scalar values [8, 4]. What is the result?", 0, [
            ["5", "Two plus three gives five."],
            ["6", "That uses equal weights."],
          ]),
        moduleItem("deep-attention-recall-1-4", "Visible positions", "test-causal-masks", 2,
          "In zero-based inclusive causal attention, how many keys can query 2 see?", 1, [
            ["2", "Self is visible too."],
            ["3", "Keys zero through two are visible."],
          ]),
        moduleItem("deep-attention-recall-1-5", "Mask placement", "test-causal-masks", 2,
          "Will setting a forbidden score to zero before standard softmax remove its weight?", 1, [
            ["Yes", "A zero score still receives probability."],
            ["No", "The exponential of zero is one."],
          ]),
      ],
      [
        moduleItem("deep-attention-recall-2-1", "Score axes", "shape-attention", 1,
          "In QKᵀ, what does one column represent?", 0, [
            ["A key scored by each query", "Columns inherit the key axis."],
            ["A single query", "Queries occupy rows."],
          ]),
        moduleItem("deep-attention-recall-2-2", "Pair counts", "shape-attention", 2,
          "How many unmasked matrix entries exist before applying a mask to five-token self-attention in one head?", 0, [
            ["25", "Five rows each have five entries."],
            ["15", "This already excludes future keys."],
          ]),
        moduleItem("deep-attention-recall-2-3", "Weighted values", "shape-attention", 2,
          "Weights [0.6, 0.4] combine scalar values [5, 10]. What is the result?", 0, [
            ["7", "Three plus four gives seven."],
            ["8", "That reverses the weights."],
          ]),
        moduleItem("deep-attention-recall-2-4", "Visible positions", "test-causal-masks", 2,
          "Which is the last visible key for one-based query 5 with inclusive causal masking?", 1, [
            ["4", "This would mask the diagonal."],
            ["5", "The token can access itself."],
          ]),
        moduleItem("deep-attention-recall-2-5", "Mask placement", "test-causal-masks", 2,
          "What happens when a future score is negative infinity before softmax and a finite past score exists?", 1, [
            ["The future weight is one", "Negative infinity suppresses the entry."],
            ["The future weight is zero", "The forbidden exponential vanishes."],
          ]),
      ],
    ],
    application: [
      {
        id: "deep-attention-application-1",
        difficulty: 3,
        prompt: "An engineer zeros future weights after softmax. The remaining row sums to 0.4. What change preserves a normalized distribution?",
        options: ["Use the row unchanged", "Exclude future scores before softmax"],
        correct: 1,
        feedback: ["Missing mass scales down the output.", "Only visible entries share the unit mass."],
      },
      {
        id: "deep-attention-application-2",
        difficulty: 3,
        prompt: "With equal scores a first token receives weight 0.25 on itself and zero elsewhere after masking four tokens. What should inclusive causal attention produce?",
        options: ["Self weight 0.25", "Self weight 1"],
        correct: 1,
        feedback: ["The denominator still includes forbidden tokens.", "Only one visible entry remains for normalization."],
      },
    ],
  },
  "deep-evaluation": {
    id: "module-check-deep-evaluation",
    threshold: 0.8,
    forms: [
      [
        moduleItem("deep-evaluation-recall-1-1", "Measurement units", "profile-inference", 1,
          "What does a latency of 80 ms describe?", 0, [
            ["Elapsed time for a request", "Milliseconds measure duration."],
            ["Requests served per second", "Throughput has inverse time units."],
          ]),
        moduleItem("deep-evaluation-recall-1-2", "Processing rates", "profile-inference", 2,
          "Processing 120 images takes four seconds. What is the rate?", 1, [
            ["480 images/s", "Multiplication gives the wrong units."],
            ["30 images/s", "Divide 120 by four."],
          ]),
        moduleItem("deep-evaluation-recall-1-3", "Warm-up", "profile-inference", 2,
          "What isolates steady-state timing when the first call loads weights?", 0, [
            ["Measure repeated calls after loading", "This separates initialization from normal work."],
            ["Time only the first call", "That measures cold start."],
          ]),
        moduleItem("deep-evaluation-recall-1-4", "Independent evaluation", "evaluate-deep-model", 2,
          "Can a split used to choose architectures serve as an untouched final test?", 1, [
            ["Yes", "Reading scores already informed the choice."],
            ["No", "Its feedback influenced selection."],
          ]),
        moduleItem("deep-evaluation-recall-1-5", "Performance slices", "evaluate-deep-model", 2,
          "A model fails 12 of 40 low-contrast examples. What is the slice error?", 1, [
            ["70%", "That is slice accuracy."],
            ["30%", "Twelve divided by forty is 0.3."],
          ]),
      ],
      [
        moduleItem("deep-evaluation-recall-2-1", "Measurement units", "profile-inference", 1,
          "What does a throughput of 80 images per second describe?", 1, [
            ["The slowest request time", "That requires individual durations."],
            ["Work completed per time interval", "It is an aggregate processing rate."],
          ]),
        moduleItem("deep-evaluation-recall-2-2", "Processing rates", "profile-inference", 2,
          "A batch of 10 completes in half a second. What is the rate?", 1, [
            ["5 images/s", "Multiplication reverses the time conversion."],
            ["20 images/s", "Two batches fit in a second at this rate."],
          ]),
        moduleItem("deep-evaluation-recall-2-3", "Warm-up", "profile-inference", 2,
          "A service restarts frequently. What timing should supplement warm measurements?", 1, [
            ["Only the fastest warm run", "It omits restart costs."],
            ["Cold-start latency", "Real users encounter initialization delays."],
          ]),
        moduleItem("deep-evaluation-recall-2-4", "Independent evaluation", "evaluate-deep-model", 2,
          "Which split should compare candidates before the final audit?", 0, [
            ["Validation", "Selection can use validation evidence."],
            ["Final test", "Using it now weakens the final audit."],
          ]),
        moduleItem("deep-evaluation-recall-2-5", "Performance slices", "evaluate-deep-model", 2,
          "A model succeeds on 18 of 20 rare examples. What is the slice error?", 0, [
            ["10%", "Two of twenty fail."],
            ["90%", "This reports accuracy."],
          ]),
      ],
    ],
    application: [
      {
        id: "deep-evaluation-application-1",
        difficulty: 3,
        prompt: "A candidate meets the mean latency target but only a mean was recorded. Release requires p95, the 95th percentile of request times, below 70 ms. What should happen?",
        options: ["Measure individual requests and check p95", "Approve from the mean"],
        correct: 0,
        feedback: ["A low mean can hide a long tail.", "The percentile cannot be inferred from the mean."],
      },
      {
        id: "deep-evaluation-application-2",
        difficulty: 3,
        prompt: "Release needs at least 85% accuracy in every slice. Overall accuracy is 93% and one slice scores 8 of 10. What decision follows?",
        options: ["Hold and investigate the 80% slice", "Release because overall accuracy exceeds 85%"],
        correct: 0,
        feedback: ["The measured slice misses the stated gate.", "The requirement applies separately to each slice."],
      },
    ],
  },
  "ai-literacy": {
    id: "module-check-ai-literacy",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ai-literacy-recall-1-1", "Evidence of learning", "what-counts-as-ai", 1,
          "A help desk sends messages containing “invoice” to billing by a staff-written instruction. What determines the routing?", 1, [
            ["A trained classifier", "No fitting step is described."],
            ["An explicit rule", "Staff specified the condition directly."],
          ]),
        moduleItem("ai-literacy-recall-1-2", "Independent evaluation", "classifier-generalization", 2,
          "A plant classifier gets every training example right. What tests its performance on fresh plants?", 0, [
            ["Score separate labeled plants unseen during fitting", "Their labels provide an independent reference."],
            ["Repeat scoring the training photos", "Repetition cannot establish generalization."],
          ]),
        moduleItem("ai-literacy-recall-1-3", "Sample coverage", "sampling-gaps", 2,
          "A city polls passengers using an app. Which riders might be overlooked?", 0, [
            ["People who buy paper tickets without the app", "They have no opportunity to see the poll."],
            ["App users who answered the survey", "Their responses are included."],
          ]),
        moduleItem("ai-literacy-recall-1-4", "Verified alerts", "base-rates", 2,
          "Of 50 alerts, 12 are verified events and the rest false alarms. What percentage of alerts were correct?", 1, [
            ["76%", "This is the false share of alerts."],
            ["24%", "Twelve divided by fifty is 0.24."],
          ]),
        moduleItem("ai-literacy-recall-1-5", "Shortcut testing", "spot-overfitting", 2,
          "All bird photos in training show blue skies. How could you test dependence on sky color?", 0, [
            ["Keep birds fixed and change only the sky", "A paired comparison isolates the suspected cue."],
            ["Replace both bird species and sky", "Either change might explain a different label."],
          ]),
      ],
      [
        moduleItem("ai-literacy-recall-2-1", "Evidence of learning", "what-counts-as-ai", 1,
          "A sorting tool adjusts coefficients to match categories on past tickets. What determines its prediction rule?", 0, [
            ["Learning from examples", "The fitting step uses past labels."],
            ["An unchanged manual lookup", "The parameters depend on the examples."],
          ]),
        moduleItem("ai-literacy-recall-2-2", "Independent evaluation", "classifier-generalization", 2,
          "A translation tagger is tuned on a validation list. What evidence supports its final accuracy claim?", 1, [
            ["The best score on the tuning list", "Searching for the best score can exploit the list."],
            ["A new labeled list kept outside selection", "Selection did not depend on these outcomes."],
          ]),
        moduleItem("ai-literacy-recall-2-3", "Sample coverage", "sampling-gaps", 2,
          "A library studies all patrons using interviews at weekday noon. Whose responses may be missing?", 1, [
            ["Visitors who completed the noon interview", "Their experiences entered the sample."],
            ["Weekend-only visitors", "The interview window excludes them."],
          ]),
        moduleItem("ai-literacy-recall-2-4", "Verified alerts", "base-rates", 2,
          "A detector raises 8 correct and 32 false alerts. What fraction of alerts are correct?", 1, [
            ["One quarter", "This divides by false alerts only."],
            ["One fifth", "Eight of forty alerts were correct."],
          ]),
        moduleItem("ai-literacy-recall-2-5", "Shortcut testing", "spot-overfitting", 2,
          "Product labels correlate with a watermark. Which comparison isolates that cue?", 1, [
            ["Compare marked studio shots to unmarked outdoor shots", "Location and lighting change too."],
            ["Score the same photos with and without the mark", "Only the suspected shortcut changes."],
          ]),
      ],
    ],
    application: [
      {
        id: "ai-literacy-application-1",
        difficulty: 3,
        prompt: "A registration tool must reject dates after a fixed deadline and suggest a topic from free text. Which design makes the deadline dependable?",
        options: ["Apply an explicit date rule and separately evaluate topic predictions on unseen requests", "Learn both decisions from last year’s accepted forms"],
        correct: 0,
        feedback: ["The policy is exact and topic quality requires evidence.", "Past acceptances may omit late cases and past deadlines can differ."],
      },
      {
        id: "ai-literacy-application-2",
        difficulty: 3,
        prompt: "A catalog must hide withdrawn books and suggest similar titles. Which design protects the withdrawal policy?",
        options: ["Filter by current withdrawal records and evaluate the suggestions independently", "Use historical popularity alone for both decisions"],
        correct: 0,
        feedback: ["A direct status check enforces the policy.", "Popular books may since have been withdrawn."],
      },
    ],
  },
  "representations": {
    id: "module-check-representations",
    threshold: 0.8,
    forms: [
      [
        moduleItem("representations-recall-1-1", "Rectification", "forward-pass", 1,
          "What value leaves a ReLU with input −0.5?", 0, [
            ["0", "The activation clips negative inputs to zero."],
            ["0.5", "ReLU does not take absolute values."],
          ]),
        moduleItem("representations-recall-1-2", "Hidden contributions", "forward-pass", 2,
          "A ReLU receives 2 and feeds an output with weight −3 and bias 1. What is the raw output?", 0, [
            ["−5", "Multiply two by negative three and add one."],
            ["0", "Only the hidden unit uses ReLU."],
          ]),
        moduleItem("representations-recall-1-3", "Local response", "convolution", 2,
          "A filter [−1, 1] covers [7, 2] in order. What is its weighted sum?", 0, [
            ["−5", "Negative seven plus two gives negative five."],
            ["5", "The opposite sign would detect the reverse edge."],
          ]),
        moduleItem("representations-recall-1-4", "Edge direction", "convolution", 2,
          "Which patch gives a positive response to [−1, 1] in order?", 0, [
            ["[2, 6]", "The right value exceeds the left."],
            ["[6, 2]", "The weighted sum is negative four."],
          ]),
        moduleItem("representations-recall-1-5", "Nearest neighbor", "embedding-space", 2,
          "Which point lies closer to the origin by straight-line distance?", 1, [
            ["(3, 4)", "Its distance is five."],
            ["(0, 4)", "Its distance is four."],
          ]),
      ],
      [
        moduleItem("representations-recall-2-1", "Rectification", "forward-pass", 1,
          "What value leaves a ReLU with input 2.5?", 0, [
            ["2.5", "Positive inputs pass through."],
            ["1", "ReLU has no upper cap at one."],
          ]),
        moduleItem("representations-recall-2-2", "Hidden contributions", "forward-pass", 2,
          "A ReLU receives −2 and feeds an output with weight 3 and bias 4. What is the raw output?", 1, [
            ["−2", "This bypasses the hidden activation."],
            ["4", "The hidden unit is zero, leaving the bias."],
          ]),
        moduleItem("representations-recall-2-3", "Local response", "convolution", 2,
          "A filter [1, −1] covers [9, 6] in order. What is its weighted sum?", 1, [
            ["15", "The second weight subtracts its input."],
            ["3", "Nine minus six gives three."],
          ]),
        moduleItem("representations-recall-2-4", "Edge direction", "convolution", 2,
          "Which patch gives zero response to [1, −1] in order?", 0, [
            ["[5, 5]", "Equal neighbors cancel."],
            ["[0, 5]", "Zero on the left leaves negative five."],
          ]),
        moduleItem("representations-recall-2-5", "Nearest neighbor", "embedding-space", 2,
          "Which point lies closer to (2, 2) by straight-line distance?", 1, [
            ["(0, 2)", "It lies two units away."],
            ["(2, 3)", "It lies one unit away."],
          ]),
      ],
    ],
    application: [
      {
        id: "representations-application-1",
        difficulty: 3,
        prompt: "Two books coincide in a two-axis map but differ widely in the omitted third coordinate. What should guide a nearest-neighbor decision?",
        options: ["Calculate distances using all three original coordinates", "Treat the books as identical"],
        correct: 0,
        feedback: ["The map hides the third contribution.", "Projected overlap does not establish identical vectors."],
      },
      {
        id: "representations-application-2",
        difficulty: 3,
        prompt: "A map makes two songs appear closer after one feature is removed. Did their original vectors become more similar?",
        options: ["Yes, the smaller displayed gap proves it", "No, check distances before projection"],
        correct: 1,
        feedback: ["The removed coordinate can still separate the originals.", "Dropping a feature changes the view only."],
      },
    ],
  },
  "ai-tools": {
    id: "module-check-ai-tools",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ai-tools-recall-1-1", "Data minimization", "safe-prompting", 1,
          "A draft needs the tone of a reminder and a return deadline. What input suffices?", 1, [
            ["A complete patron history", "Past loans expose unrelated information."],
            ["A fictional example with the deadline and tone", "These details define the writing task."],
          ]),
        moduleItem("ai-tools-recall-1-2", "Source scope", "verify-generated-claims", 2,
          "A generated summary says all branches open Sundays. Its source lists a Sunday schedule only for Central. What is supported?", 1, [
            ["Every branch follows Central’s hours", "No other branch is described."],
            ["Central has listed Sunday hours", "The evidence covers that branch."],
          ]),
        moduleItem("ai-tools-recall-1-3", "Missing entries", "check-a-generated-table", 2,
          "A tool averages rows 4, 8 and blank as 4. What is the mean of recorded values?", 1, [
            ["4", "That treats the unknown row as zero."],
            ["6", "Twelve divided by two observed rows gives six."],
          ]),
        moduleItem("ai-tools-recall-1-4", "Context weights", "attention-context", 2,
          "A query gives token A a larger score than B. Both are visible. Which gets more softmax weight?", 1, [
            ["B", "The smaller score receives less weight."],
            ["A", "Softmax preserves score order."],
          ]),
        moduleItem("ai-tools-recall-1-5", "Output checks", "safe-prompting", 2,
          "A draft must fit 100 words. Which check provides direct evidence?", 0, [
            ["Count the words in the final text", "This measures the requested limit."],
            ["Ask if the draft feels concise", "A concise tone does not guarantee a count."],
          ]),
      ],
      [
        moduleItem("ai-tools-recall-2-1", "Data minimization", "safe-prompting", 1,
          "To draft a generic workshop invitation, which details are necessary?", 0, [
            ["Public schedule and intended audience", "They specify the event and tone."],
            ["A list of private attendee addresses", "Drafting the invitation requires no recipient list."],
          ]),
        moduleItem("ai-tools-recall-2-2", "Source scope", "verify-generated-claims", 2,
          "A tool says every tour includes lunch. A price sheet names lunch only for the full-day tour. Which claim is supported?", 1, [
            ["The short tour definitely excludes lunch", "Silence alone does not prove exclusion."],
            ["The full-day tour includes lunch", "This matches the stated package."],
          ]),
        moduleItem("ai-tools-recall-2-3", "Missing entries", "check-a-generated-table", 2,
          "A summary reports three recorded sales for values 7, 0 and blank. What count is justified?", 0, [
            ["2", "Zero is observed and the blank is unknown."],
            ["1", "Discarding zero removes a valid observation."],
          ]),
        moduleItem("ai-tools-recall-2-4", "Context weights", "attention-context", 2,
          "Two visible tokens have identical attention scores and no others are visible. How is weight shared?", 1, [
            ["All to the first", "Order alone cannot break equal scores here."],
            ["Half each", "Equal scores give equal normalized weights."],
          ]),
        moduleItem("ai-tools-recall-2-5", "Output checks", "safe-prompting", 2,
          "A draft must preserve three dates. Which check tests that requirement?", 0, [
            ["Compare each date with the supplied schedule", "The original schedule is the reference."],
            ["Ask for another confident version", "Repeating a claim cannot verify dates."],
          ]),
      ],
    ],
    application: [
      {
        id: "ai-tools-application-1",
        difficulty: 3,
        prompt: "A summary claims all 20 workshops filled. The register shows 15 full, two with spaces and three blank. What should replace it?",
        options: ["Fifteen filled and five had spaces", "Fifteen of 17 recorded workshops filled, with three unknown"],
        correct: 1,
        feedback: ["Three outcomes remain unknown.", "The claim preserves known exceptions and coverage."],
      },
      {
        id: "ai-tools-application-2",
        difficulty: 3,
        prompt: "A summary claims average attendance of ten across four sessions. Source counts are 10, 12, 18 and blank. What is defensible?",
        options: ["About 13.3 across three recorded sessions, with one missing", "Ten across four sessions"],
        correct: 0,
        feedback: ["Forty divided by three uses recorded counts.", "That silently assigns zero attendance to the missing session."],
      },
    ],
  },
  "ml-data-and-framing": {
    id: "module-check-ml-data-and-framing",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ml-data-and-framing-recall-1-1", "Baseline choice", "frame-a-prediction", 1,
          "With 2% positive outcomes, what accuracy does always predicting negative achieve?", 0, [
            ["98%", "The rule gets all negatives right."],
            ["2%", "That is the positive fraction."],
          ]),
        moduleItem("ml-data-and-framing-recall-1-2", "Reproducible cleaning", "prepare-reproducible-data", 2,
          "A measurement column contains blanks and invalid text. What makes cleaning auditable?", 0, [
            ["Record the rule and counts by rejection reason", "A rerun can reconcile every excluded row."],
            ["Edit bad cells manually without a record", "The changes cannot be reconstructed."],
          ]),
        moduleItem("ml-data-and-framing-recall-1-3", "Observation window", "design-labels", 2,
          "A label means returned within 30 days. Only 12 days have elapsed with no return. What is the label?", 1, [
            ["Negative", "That assumes the rest of the window."],
            ["Unknown", "The remaining days can still produce a return."],
          ]),
        moduleItem("ml-data-and-framing-recall-1-4", "Prediction cutoff", "prevent-data-leakage", 2,
          "At dispatch, which field is safe for forecasting transit time?", 1, [
            ["Actual arrival timestamp", "It directly reveals the target."],
            ["Distance estimated before departure", "That estimate is available by dispatch."],
          ]),
        moduleItem("ml-data-and-framing-recall-1-5", "Lookup integrity", "audit-table-joins", 2,
          "Four event IDs are unique before a left join and become five rows afterward. What should you inspect?", 0, [
            ["Lookup keys with multiple matches", "One event can expand to several rows."],
            ["Unmatched event keys alone", "A left join preserves one row for an unmatched event."],
          ]),
      ],
      [
        moduleItem("ml-data-and-framing-recall-2-1", "Baseline choice", "frame-a-prediction", 1,
          "A model has 95% accuracy when only 5% of cases are positive. Which baseline ties that accuracy?", 1, [
            ["Always positive", "This would match only five percent."],
            ["Always negative", "The negative class covers 95% of cases."],
          ]),
        moduleItem("ml-data-and-framing-recall-2-2", "Reproducible cleaning", "prepare-reproducible-data", 2,
          "How can a second analyst verify that deduplication is repeatable?", 0, [
            ["Save the input version, key rule and retained IDs", "They can compare actual survivors."],
            ["Compare final row counts alone", "Equal counts can hide different retained records."],
          ]),
        moduleItem("ml-data-and-framing-recall-2-3", "Observation window", "design-labels", 2,
          "A label means renewed within seven days. Complete records show no renewal for ten days. What is the label?", 0, [
            ["Negative", "The full observation window closed without renewal."],
            ["Unknown", "The required seven days were observed."],
          ]),
        moduleItem("ml-data-and-framing-recall-2-4", "Prediction cutoff", "prevent-data-leakage", 2,
          "At order placement, which field risks leaking a later return?", 0, [
            ["Refund completion date", "The refund follows the outcome."],
            ["Listed product category", "It is already known at purchase."],
          ]),
        moduleItem("ml-data-and-framing-recall-2-5", "Lookup integrity", "audit-table-joins", 2,
          "A lookup contains two different prices for the same SKU. What should happen before a one-price join?", 0, [
            ["Resolve the applicable price with a documented date rule", "It defines one valid price for each event."],
            ["Keep whichever row appears first", "File order need not reflect effective dates."],
          ]),
      ],
    ],
    application: [
      {
        id: "ml-data-and-framing-application-1",
        difficulty: 3,
        prompt: "A model predicts whether a parcel arrives within three days. The newest orders have one day of tracking. How should you build a fully observed training cohort?",
        options: ["Include recent deliveries and mark every unresolved parcel late", "Use orders whose three-day window has elapsed with complete tracking"],
        correct: 1,
        feedback: ["Unresolved parcels can still arrive on time.", "This prevents unresolved deliveries becoming false negatives."],
      },
      {
        id: "ml-data-and-framing-application-2",
        difficulty: 3,
        prompt: "A churn model predicts no visits over the next month. Recent members have only one week of follow-up. Which cohort supports confirmed labels?",
        options: ["Members with a full observed month after their cutoff", "All recent members with no visit yet as churned"],
        correct: 0,
        feedback: ["Each has enough follow-up to resolve inactivity.", "A later visit could reverse that label."],
      },
    ],
  },
  "optimization": {
    id: "module-check-optimization",
    threshold: 0.8,
    forms: [
      [
        moduleItem("optimization-recall-1-1", "Held-out comparisons", "fit-a-first-model", 1,
          "Which split measures fit beyond training examples after all model choices are fixed?", 1, [
            ["Training split", "Its labels shaped the weights."],
            ["Untouched test split", "It provides independent observations."],
          ]),
        moduleItem("optimization-recall-1-2", "Step size", "gradient-descent", 2,
          "Without momentum, a gradient of 5 meets a rate of 0.02. What change is added to the weight?", 0, [
            ["−0.10", "Descent subtracts rate times gradient."],
            ["+0.10", "That moves uphill."],
          ]),
        moduleItem("optimization-recall-1-3", "Residual signs", "linear-residuals", 2,
          "Using observed minus fitted, what residual follows from observed 11 and fitted 8?", 0, [
            ["+3", "The fit undershoots by three."],
            ["−3", "This reverses the subtraction."],
          ]),
        moduleItem("optimization-recall-1-4", "Probability thresholds", "logistic-scores", 2,
          "A logistic model predicts 0.62. With a positive decision at or above 0.7, which class wins?", 1, [
            ["Positive", "A default 0.5 cutoff is not being used."],
            ["Negative", "The probability falls below the chosen cutoff."],
          ]),
        moduleItem("optimization-recall-1-5", "Penalized objectives", "regularization", 2,
          "Training loss is 0.4 and the weighted penalty is 0.15. What is their additive objective?", 1, [
            ["0.25", "Subtracting would reward larger penalties."],
            ["0.55", "The penalty increases the objective."],
          ]),
      ],
      [
        moduleItem("optimization-recall-2-1", "Held-out comparisons", "fit-a-first-model", 1,
          "Which comparison supports a claim that a fitted classifier improves on a baseline?", 1, [
            ["Compare training accuracy to baseline test accuracy", "Different evaluation cases confound the gain."],
            ["Score both on identical held-out cases", "The examples and metric are shared."],
          ]),
        moduleItem("optimization-recall-2-2", "Step size", "gradient-descent", 2,
          "Without momentum, a gradient of −4 meets a rate of 0.05. What change is added?", 1, [
            ["−0.20", "This follows the gradient instead."],
            ["+0.20", "Subtracting a negative gradient increases the weight."],
          ]),
        moduleItem("optimization-recall-2-3", "Residual signs", "linear-residuals", 2,
          "Using observed minus fitted, what residual follows from observed 6 and fitted 10?", 1, [
            ["+4", "Absolute error would remove the sign."],
            ["−4", "The fit overshoots by four."],
          ]),
        moduleItem("optimization-recall-2-4", "Probability thresholds", "logistic-scores", 2,
          "A logistic score of zero maps to probability 0.5. With a positive decision at or above 0.5, which class wins?", 1, [
            ["Negative", "The raw score is not the probability."],
            ["Positive", "The cutoff includes equality."],
          ]),
        moduleItem("optimization-recall-2-5", "Penalized objectives", "regularization", 2,
          "A penalized objective equals 0.9 including a penalty of 0.2. What is the underlying data loss?", 0, [
            ["0.7", "Remove the penalty from the total."],
            ["1.1", "This counts the penalty twice."],
          ]),
      ],
    ],
    application: [
      {
        id: "optimization-application-1",
        difficulty: 3,
        prompt: "Run A has training loss 0.1 and validation loss 0.6. Run B has training loss 0.3 and validation loss 0.4. Which minimizes comparable unpenalized validation error?",
        options: ["A", "B"],
        correct: 1,
        feedback: ["The smallest training loss may overfit.", "Its validation error is 0.2 lower."],
      },
      {
        id: "optimization-application-2",
        difficulty: 3,
        prompt: "Two penalties give validation losses 0.24 and 0.28. The second has a smaller penalized training objective. Which wins on predictive validation loss?",
        options: ["The second", "The first"],
        correct: 1,
        feedback: ["The training objective is a different criterion.", "Its validation loss is lower on the shared cases."],
      },
    ],
  },
  "ml-model-choices": {
    id: "module-check-ml-model-choices",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ml-model-choices-recall-1-1", "Review capacity", "anomaly-alerts", 1,
          "Higher scores mean more unusual. Which case enters a one-slot review queue first?", 1, [
            ["Score 0.2", "That reverses the scoring convention."],
            ["Score 0.9", "The largest score takes priority."],
          ]),
        moduleItem("ml-model-choices-recall-1-2", "Matched folds", "compare-tree-ensemble", 2,
          "A forest uses random rows and a linear model uses held-out customers. What should change for a fair comparison?", 1, [
            ["Give each model the easier split", "The intended deployment requires new customers."],
            ["Use identical customer folds for both", "Each model faces the same unseen people."],
          ]),
        moduleItem("ml-model-choices-recall-1-3", "Shrinkage", "tune-boosting", 2,
          "A prediction of 10 receives a boosted correction of 4 at rate 0.25. What is the updated prediction?", 0, [
            ["11", "Add one quarter of four."],
            ["14", "This adds the entire correction."],
          ]),
        moduleItem("ml-model-choices-recall-1-4", "Cluster interpretation", "evaluate-clusters", 2,
          "A clustering method returns group 2. What does the number itself establish?", 1, [
            ["Second-highest customer value", "Cluster identifiers carry no economic ordering."],
            ["Membership in an assigned group", "The index names the cluster."],
          ]),
        moduleItem("ml-model-choices-recall-1-5", "Reconstruction", "pca-projection", 2,
          "A centered point (3, 4) is projected onto the horizontal axis. What is its reconstruction distance from the original?", 1, [
            ["3", "The horizontal coordinate is retained."],
            ["4", "The reconstructed point is (3, 0)."],
          ]),
      ],
      [
        moduleItem("ml-model-choices-recall-2-1", "Review capacity", "anomaly-alerts", 1,
          "Lower scores mean more unusual. Which case gets the first review?", 0, [
            ["Score −2", "This is the smaller score."],
            ["Score +3", "Magnitude alone does not define the priority."],
          ]),
        moduleItem("ml-model-choices-recall-2-2", "Matched folds", "compare-tree-ensemble", 2,
          "A tree model drops difficult rows while a baseline predicts every row. What should the comparison include?", 1, [
            ["Only the tree’s retained rows without disclosure", "This can hide failures on excluded examples."],
            ["Coverage and scores on the same target population", "Skipped cases affect the real task."],
          ]),
        moduleItem("ml-model-choices-recall-2-3", "Shrinkage", "tune-boosting", 2,
          "A prediction of 7 receives a boosted correction of −6 at rate 0.5. What is the updated prediction?", 0, [
            ["4", "Add half the negative correction."],
            ["1", "This ignores shrinkage."],
          ]),
        moduleItem("ml-model-choices-recall-2-4", "Cluster interpretation", "evaluate-clusters", 2,
          "Two runs swap cluster IDs but preserve every grouping. What changed?", 0, [
            ["The names only", "Pairs of points still belong together."],
            ["The underlying partition", "Renaming labels leaves group membership intact."],
          ]),
        moduleItem("ml-model-choices-recall-2-5", "Reconstruction", "pca-projection", 2,
          "A centered point (5, 2) is projected onto the vertical axis. What is its reconstruction distance from the original?", 0, [
            ["5", "The lost horizontal component has magnitude five."],
            ["2", "The vertical coordinate survives."],
          ]),
      ],
    ],
    application: [
      {
        id: "ml-model-choices-application-1",
        difficulty: 3,
        prompt: "A forest adds 0.3 points on held-out accuracy but exceeds a fixed memory budget. The baseline meets the quality floor and memory limit. What can ship under these constraints?",
        options: ["The baseline", "The forest"],
        correct: 0,
        feedback: ["It passes both requirements.", "The accuracy gain cannot waive the memory limit."],
      },
      {
        id: "ml-model-choices-application-2",
        difficulty: 3,
        prompt: "A forest improves accuracy in each fold but needs 80 ms per request. The simpler model meets minimum accuracy at 25 ms. With a 40 ms limit, what qualifies?",
        options: ["The simpler model", "The forest"],
        correct: 0,
        feedback: ["It satisfies both quality and runtime.", "Its repeated gains do not meet the runtime limit."],
      },
    ],
  },
  "ml-deployment": {
    id: "module-check-ml-deployment",
    threshold: 0.8,
    forms: [
      [
        moduleItem("ml-deployment-recall-1-1", "Input contracts", "serve-a-model", 1,
          "An endpoint requires a numeric age. How should it handle an unsupported string like “many”?", 1, [
            ["Silently coerce it to zero", "That invents a measurement."],
            ["Return a documented validation error", "The value violates the input contract."],
          ]),
        moduleItem("ml-deployment-recall-1-2", "Service tests", "serve-a-model", 2,
          "A prediction request returns status 200. What else should a contract test verify?", 1, [
            ["Only that a connection opened", "A connected service can still return invalid data."],
            ["Required response fields and valid ranges", "Success status alone does not establish a usable prediction."],
          ]),
        moduleItem("ml-deployment-recall-1-3", "Monitoring", "plan-for-deployment-failures", 2,
          "Which signal most directly tracks a sudden increase in missing inputs?", 1, [
            ["Total successful connections", "Connections do not reveal field completeness."],
            ["Missing-field fraction per time window", "Normalize by request volume."],
          ]),
        moduleItem("ml-deployment-recall-1-4", "Rollback readiness", "container-release", 2,
          "Which fallback supports a rapid rollback after a broken container release?", 0, [
            ["A tested previous image identified by digest", "The digest identifies the exact working artifact."],
            ["A moving latest tag", "That tag can point to the failing image."],
          ]),
        moduleItem("ml-deployment-recall-1-5", "Reproducible evidence", "build-an-ml-service", 2,
          "Which record links an evaluation report to the served model?", 1, [
            ["The latest accuracy copied into a chat", "The model and split remain ambiguous."],
            ["Artifact version and evaluation dataset version", "They identify what was scored and on which data."],
          ]),
      ],
      [
        moduleItem("ml-deployment-recall-2-1", "Input contracts", "serve-a-model", 1,
          "An endpoint requires a feature that is absent and has no default. What is the appropriate response?", 0, [
            ["Identify the missing field in a validation error", "The caller can repair the request."],
            ["Use the previous caller’s value", "That mixes unrelated requests."],
          ]),
        moduleItem("ml-deployment-recall-2-2", "Service tests", "serve-a-model", 2,
          "A valid request succeeds. Which next test checks rejection behavior?", 0, [
            ["Send an invalid fixture and inspect the documented error", "This exercises the failure branch."],
            ["Resend the valid request", "Repeated success does not test rejection."],
          ]),
        moduleItem("ml-deployment-recall-2-3", "Monitoring", "plan-for-deployment-failures", 2,
          "Which signal checks whether at least 95% of requests finish within the latency budget?", 0, [
            ["The 95th percentile of request durations", "The nearest-rank 95th percentile marks the cutoff reached by at least 95% of requests. Slower requests may take much longer."],
            ["Mean training duration", "That measures fitting rather than serving."],
          ]),
        moduleItem("ml-deployment-recall-2-4", "Rollback readiness", "container-release", 2,
          "Which version identifier lets two operators retrieve the same tested container?", 0, [
            ["The immutable image digest", "The digest fixes the image contents."],
            ["A tag reused after each build", "The same tag may refer to different images."],
          ]),
        moduleItem("ml-deployment-recall-2-5", "Reproducible evidence", "build-an-ml-service", 2,
          "Which check shows that service packaging preserves model behavior?", 1, [
            ["Compare only the filenames", "Names can stay constant as contents change."],
            ["Compare served outputs with saved reference predictions on fixed inputs", "It checks the actual inference path."],
          ]),
      ],
    ],
    application: [
      {
        id: "ml-deployment-application-1",
        difficulty: 3,
        prompt: "After a release, 12% of valid fixtures fail. The rollback rule triggers above 5%, and a verified earlier version is available. What should the operator do?",
        options: ["Restore the verified release and rerun the fixtures", "Wait for training loss to rise"],
        correct: 0,
        feedback: ["The measured failure rate exceeds the trigger and recovery needs confirmation.", "Training loss does not monitor request failures."],
      },
      {
        id: "ml-deployment-application-2",
        difficulty: 3,
        prompt: "The error rate crosses the agreed rollback limit after a preprocessing change. The old model requires the previous feature order. What should be restored?",
        options: ["The matching old preprocessor and model, followed by a smoke test", "Only the old weights"],
        correct: 0,
        feedback: ["This restores and verifies the compatible pair.", "New feature order can still corrupt predictions."],
      },
    ],
  },
};
