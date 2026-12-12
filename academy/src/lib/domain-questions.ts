import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

export const bank = {
  "domain-scope": checks("domain-scope", [
    ["What is the local positive label?", ["A high score", "A vein cannot be traced end to end", "A blurred caption"], 1, ["A score is a prediction.", "This matches the club’s review goal.", "That is the museum task."]],
    ["Who should establish the reference label?", ["The caption model", "The queue scheduler using the cutoff", "A reviewer using the club guide without scores"], 2, ["It estimates a different target.", "That copies the decision under evaluation.", "Independent judgments make errors visible."]],
  ], [
    ["A perfectly focused leaf has a sticker across its central vein. How should it be recorded?", ["Positive", "Negative", "Excluded"], 0, ["The sticker prevents a complete trace.", "Focus alone cannot guarantee visibility.", "It remains a leaf photo."]],
    ["A photo shows only a vase. What should the club do?", ["Treat it as a clear leaf", "Route it separately to the curator", "Count a missed vein"], 1, ["That inflates apparent success.", "It is outside the defined collection.", "No eligible leaf is present."]],
  ], ["Why label images below the cutoff too?", ["Find missed positives", "Increase review capacity", "Guarantee agreement"], 0, ["The queue alone cannot reveal these errors.", "Labels do not create slots.", "Reviewers may still disagree."]]),
  "domain-threshold": checks("domain-threshold", [
    ["Which records enter an inclusive cutoff of 72?", ["Scores above 72 only", "All scores except 72", "Scores of 72 or greater"], 2, ["That drops the tie.", "That also admits lower scores.", "Equality qualifies."]],
    ["When should the club rule out a tuning queue?", ["When it leaves a slot unused", "When it exceeds capacity", "When its loss is zero"], 1, ["There is a maximum, not a minimum.", "The club cannot run that queue.", "That can be a good result."]],
  ], [
    ["At most two may enter. Scores are 92, 81, 81 and 62. Which inclusive cutoff fits?", ["90", "81", "60"], 0, ["Only the first enters.", "Three qualify with ties.", "Four enter."]],
    ["Two unnecessary reviews cost one each. One miss costs three. What is the loss?", ["3", "7", "5"], 2, ["Include both unnecessary reviews.", "Only one photo was missed.", "Add two and three."]],
  ], ["Why lock a cutoff before evaluation?", ["Eliminate all misses", "Preserve an unseen comparison", "Guarantee three reviews"], 1, ["A cutoff can still exclude positives.", "Evaluation then tests a fixed rule.", "A future batch may differ."]]),
  "domain-capstone": checks("domain-capstone", [
    ["What is the comparison policy in this project?", ["Review only missed positives", "Skip all reviews", "Review the first three in arrival order"], 2, ["That requires the answer beforehand.", "The club already uses three slots.", "This reproduces routine practice."]],
    ["What counts as local evidence for a further trial within capacity?", ["Strictly lower loss than routine in that setting", "Lower loss when both rooms are pooled", "A tied loss"], 0, ["The project requires improvement.", "The pooled value may hide local harm.", "The rule requires a strict gain."]],
  ], [
    ["A locked rule selects four images for three slots in the next batch. What now?", ["Review all four", "Log the breach and use arrival order", "Raise the cutoff until two enter"], 1, ["The limit still applies.", "This follows the preset fallback.", "That changes the evaluated policy."]],
    ["Indoors the rule saves eight points. Outdoors it loses two. Both fit. Where should the next trial run?", ["Both settings", "Outdoors only", "Indoors only"], 2, ["The combined saving hides a loss.", "The evidence there favors routine.", "Only that setting improved."]],
  ], ["Which design best tests whether illumination explains a change?", ["Photograph the same fresh leaves under both lights", "Compare different seasons and species", "Read only the model score"], 0, ["Pairing holds leaf identity fixed.", "Several conditions change.", "It cannot establish local correctness."]]),
};

export const evidence = {
  "domain-scope": [{
    objective: "domain-scope-decision", recallItem: "domain-scope-recall-1", transferItem: "domain-scope-transfer-1",
    artifact: "A leaf review guide.", criterion: "Specify the visible target and how to handle an ineligible photo.",
    project: { project: "domain-transfer", criterion: "scope" },
  }],
  "domain-threshold": [{
    objective: "domain-threshold-decision", recallItem: "domain-threshold-recall-1", transferItem: "domain-threshold-transfer-1",
    artifact: "A cutoff worksheet.", criterion: "Count ties and reject oversized queues before comparing weighted losses.",
    project: { project: "domain-transfer", criterion: "threshold" },
  }],
  "domain-capstone": [{
    objective: "domain-capstone-decision", recallItem: "domain-capstone-recall-1", transferItem: "domain-capstone-transfer-1",
    artifact: "A trial memo by setting.", criterion: "Compare the same photos under both policies and give a local fallback.",
    project: { project: "domain-transfer", criterion: "comparison" },
  }],
};

export const writing = [
  {
    id: "write-domain-scope", lesson: "domain-scope",
    prompt: "A colleague proposes using model scores as labels for the garden club. Explain a failure case and propose an independent check.",
    example: "A sharp leaf with an obscured vein could receive a low blur score. Have a reviewer trace the vein at normal zoom on every eligible photo without seeing the scores.",
    criteria: ["I identified a mismatch between tasks.", "I gave a concrete example.", "I specified an independent reference."],
  },
  {
    id: "write-domain-threshold", lesson: "domain-threshold",
    prompt: "With one slot, scores of 80 and 80 and labels 1 and 0, compare inclusive cutoffs 80 and 90. A miss costs three and an extra review costs one.",
    example: "At 80 both enter, costing one but exceeding capacity. At 90 neither enters, so one miss costs three. Only 90 fits.",
    criteria: ["I counted both ties.", "I compared both losses.", "I applied capacity before minimizing loss."],
  },
  {
    id: "write-domain-capstone", lesson: "domain-capstone",
    prompt: "A paired test saves six points in one room but costs two in another. Both fit capacity. Recommend a trial boundary and a stop rule.",
    example: "Trial only in the first room. The four-point combined gain hides a loss in the second. The curator should revert to routine if a batch exceeds three slots.",
    criteria: ["I separated the two rooms.", "I explained the pooled result.", "I gave an owner and a measurable fallback trigger."],
  },
];

export const assessments = {
  "domain-adaptation": checkModule("domain-adaptation", [
    ["domain-scope", "Local definition", 1,
      ["A library wants damaged pages flagged. What defines a useful positive?", 2, [["A high camera score", "A score cannot define the local need."], ["A new book", "Age does not establish damage."], ["A tear crosses printed text", "A reviewer can check that directly."]]],
      ["A club needs legible tags. Which reference rule is observable?", 0, [["A reviewer cannot read the full code at normal zoom", "This specifies the test."], ["The model predicts blur", "That recycles the prediction."], ["The tag looks old", "Age need not affect legibility."]]]],
    ["domain-scope", "Reference coverage", 2,
      ["Only queued items get labels. Which error is hidden?", 1, [["Queue length", "Membership alone gives the length."], ["Missed positives", "Their labels are outside the queue."], ["Queued negatives", "These are labeled."]]],
      ["Only rejected items get labels. What cannot be counted directly?", 2, [["Missed positives", "Rejected positives are labeled."], ["Rejected items", "Queue records give that count."], ["Unnecessary reviews", "Those are among accepted items."]]]],
    ["domain-threshold", "Inclusive cutoff", 1,
      ["Scores 60, 60 and 78 face an inclusive cutoff of 60. How many enter?", 0, [["3", "Every score qualifies."], ["1", "Ties also count."], ["2", "The higher score qualifies too."]]],
      ["Scores 49, 50 and 51 face an inclusive cutoff of 50. How many enter?", 2, [["1", "Include equality."], ["3", "49 is too low."], ["2", "Both 50 and 51 enter."]]]],
    ["domain-threshold", "Weighted errors", 2,
      ["Three misses cost two apiece and one extra review costs one. Total?", 1, [["6", "Add the extra review."], ["7", "Six plus one."], ["5", "There are three misses."]]],
      ["Two misses cost four each and three unnecessary reviews cost one each. Total?", 0, [["11", "Eight plus three."], ["9", "Count all three extra reviews."], ["8", "Include unnecessary reviews."]]]],
    ["domain-capstone", "Local comparison", 3,
      ["Loss falls from six to two at site A and rises from one to two at B. Capacity holds. Where is a strict gain?", 2, [["Both", "B is worse."], ["Neither", "A saves four."], ["A only", "Only A has lower loss."]]],
      ["A rule ties routine at X and saves one at Y. Both fit. Where is a strict gain?", 1, [["Both", "X does not improve."], ["Y only", "Only Y improves."], ["X only", "A tie is insufficient."]]]],
  ], [
    ["With two slots and three points per miss, cutoff 50 selects three at loss zero, 75 selects two at loss three, 90 selects one at loss six. Which feasible cutoff minimizes loss?", 0, [["75", "Two fit with loss three."], ["50", "Three exceed capacity."], ["90", "Its loss is higher than three."]]],
    ["After seeing later failures, a club adjusts the cutoff and halves loss on the same cases. What supports a new performance claim?", 1, [["Discard the failed cases", "That hides evidence."], ["Freeze it and evaluate fresh paired batches", "Use unseen comparisons against routine."], ["Publish the halved loss as expected performance", "Those cases shaped the choice."]]],
  ]),
};
