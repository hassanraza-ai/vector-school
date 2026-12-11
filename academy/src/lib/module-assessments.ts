import type { Difficulty, ModuleAssessment, ModuleQuestion } from "./module-assessment";
function moduleItem(
  id: string,
  topic: string,
  lesson: string,
  difficulty: Difficulty,
  prompt: string,
  correct: number,
  choices: [answer: string, feedback: string][],
): ModuleQuestion {
  return { id, prompt, correct, difficulty, options: choices.map(([answer]) => answer),
    feedback: choices.map(([, explanation]) => explanation), review: { topic, lesson } };
}

export const assessments: Record<string, ModuleAssessment> = {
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
        prompt: "A college tool answers enrollment questions. It scores well on routine queries but invents fee waivers on outlier cases. What recommendation best uses the observations?",
        options: [
          "Pilot a limited routine FAQ with verified sources, send waiver requests to staff, and pause if the tool invents eligibility.",
          "Launch on all requests because the aggregate score is high.",
          "Remove evidence of outlier failures to make the report shorter.",
        ],
        correct: 0,
        feedback: [
          "This recommendation uses the verified capability, addresses the observed failure, and gives the pilot a clear stop condition.",
          "The aggregate result does not establish safe handling of fee waivers.",
          "An omitted failure prevents the decision-maker from judging the proposed scope.",
        ],
      },
      {
        id: "foundation-module-application-2",
        difficulty: 3,
        prompt: "A library’s eligibility assistant was tested only by frequent website visitors. A pilot would also serve walk-in patrons. Which step makes the decision more defensible?",
        options: [
          "Assume website visitors and walk-in patrons have the same questions.",
          "Add tests with walk-in patrons and check escalation, comparing against current staff guidance.",
          "Repeat the website survey until the reported uncertainty is smaller.",
        ],
        correct: 1,
        feedback: [
          "Walk-in patrons are missing from the test. Their questions or access needs may differ.",
          "This fills an evidence gap, introduces a baseline, and checks what happens when a request needs staff.",
          "More responses from the original group leave the new group’s experience uncertain.",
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
        prompt: "A warehouse uses a random row split for parts that share batches. It imputed missing readings before splitting and tuned a threshold on test accuracy. Which revised process gives the most credible comparison?",
        options: [
          "Reserve future batches, fit imputation inside grouped development folds, and choose the threshold using recall and capacity there.",
          "Keep the split and select the threshold from the held-out batch that gives the best accuracy.",
          "Fit preprocessing on all rows and hide the batch IDs in the final report.",
        ],
        correct: 0,
        feedback: [
          "Keep the deployment boundary, learn preprocessing inside the folds, and assess the settled threshold on the reserved cases.",
          "Using the held-out batch to tune removes its independence.",
          "Fitting on all rows introduces held-out information and reporting less cannot repair it.",
        ],
      },
      {
        id: "ml-module-application-2",
        difficulty: 3,
        prompt: "A model flags 12 parts and catches 9 positives. The team can review 8. How can it decide whether a stricter rule is feasible?",
        options: [
          "Use the accepted model’s accuracy as the new review capacity.",
          "Compare recall and review counts from stricter thresholds on grouped development predictions, then freeze a policy for the final test.",
          "Choose an arbitrary stricter threshold and inspect only alerts, with no measurement of misses.",
        ],
        correct: 1,
        feedback: [
          "Operational capacity and model accuracy measure different things.",
          "The development comparison shows the trade-off and preserves the test for estimating the chosen policy.",
          "Reviewing only alerts can miss false negatives and does not establish recall.",
        ],
      },
    ],
  },
};
