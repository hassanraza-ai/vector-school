import { checks } from "./question-bank";

export const serviceEvidence = checks("service", [
  ["What belongs in an inference input contract?", ["Expected fields, types, and acceptable ranges.", "Labels collected after inference.", "Only the endpoint URL."], 0, [
    "The caller needs enough information to prepare and validate requests.", "The future label is used for evaluation, outside the inference contract.", "The URL alone does not describe allowed values.",
  ]],
  ["If every trained model has a unique version linked to its run record, what does that version help you do?", ["Infer that the prediction is accurate.", "Trace the prediction to the recorded model and training configuration.", "Pick a new threshold automatically."], 1, [
    "Version metadata supports investigation. It does not confirm a prediction.", "It tells an operator which model produced the decision.", "Threshold policy requires independent evaluation.",
  ]],
], [
  ["An inspection request sends a negative vibration reading outside the agreed range. What should the API do?", ["Return a confident negative result.", "Silently turn the value into zero.", "Reject the request and identify the invalid field."], 2, [
    "Invalid evidence should not be given a classification.", "Silently changing data hides a potentially broken sensor.", "This allows the caller to repair the input or use the fallback workflow.",
  ]],
  ["The same fitted model and input produce a score of 0.6. What happens if you change the policy threshold from 0.5 to 0.75?", ["The score is unchanged, but the review flag can switch off.", "The score becomes 0.75.", "The input measurements change."], 0, [
    "Changing the cutoff changes the decision applied to fixed scores.", "The threshold is applied to the score.", "Inference input is already supplied.",
  ]],
], ["What should an input-validation test include?", ["Only the one successful request shown in documentation.", "A valid request and meaningful invalid cases, with documented status and error outcomes.", "A view of the model's architecture."], 1, [
  "Failure behavior matters to calling software.", "This tests both normal and failure behavior.", "Architecture does not exercise the endpoint contract.",
]]);

export const monitoringEvidence = checks("monitoring", [
  ["What can a jump in missing measurements establish by itself?", ["An input health issue worth investigating.", "The exact misclassification rate.", "That all users were affected equally."], 0, [
    "Missingness signals a change in data coverage or the measurement path.", "You need outcome labels to calculate misclassification.", "Break down the signal if you need to compare groups.",
  ]],
  ["What makes a rollback instruction actionable?", ["It says to be careful.", "It names an owner, trigger, fallback, and verification step.", "It logs all user records indefinitely."], 1, [
    "The operator needs a specific action.", "This describes when and how to respond and what recovery looks like.", "Detailed retention does not tell the operator how to recover.",
  ]],
], [
  ["A sensor upgrade increases missing values. Prediction latency is normal. What should the operator check?", ["Only the latency threshold.", "The color used to display status.", "Missingness and error rates by sensor version, with manual review if limits are crossed."], 2, [
    "Normal latency does not establish input quality.", "The issue is in measurements and outcomes, not presentation.", "The breakdown helps isolate the upgrade and define an intervention.",
  ]],
  ["Verified inspection misses cross the agreed stop level. What should the team do first?", ["Stop the affected automation, use the known fallback, and document the conditions.", "Increase the threshold without validation.", "Wait until there are complaints."], 0, [
    "Use the defined decision threshold and confirm the fallback protects the workflow.", "A higher threshold can miss more positives.", "The operational evidence already meets the stop rule.",
  ]],
], ["After returning to a previous version, what do you verify?", ["Only the file modification date.", "That expected requests and errors behave correctly and the fallback is handling the affected cases.", "That no other model exists."], 1, [
  "A date does not exercise behavior.", "Check the restored workflow using known cases and inspect affected signals.", "Other models can coexist with the fallback.",
]]);

export const serviceCapstoneEvidence = checks("service-capstone", [
  ["Which project artifact makes a score interpretable?", ["An evaluation report that names the dataset, split, metric, baseline, and limitations.", "The endpoint URL alone.", "Only the final training score."], 0, [
    "The context explains what the score measures and where it may not apply.", "A working URL shows availability.", "Training performance cannot establish generalization.",
  ]],
  ["What should be fixed before final evaluation?", ["Every future label.", "The model and threshold chosen using development data.", "The final test score."], 1, [
    "Future labels are part of the later evidence.", "Freeze candidate decisions before scoring the reserved batches.", "Measure the final score after freezing the decisions.",
  ]],
], [
  ["The candidate beats a baseline overall but misses more of the newest machine’s cases. What should the report recommend?", ["Ship to every machine using the aggregate score.", "Delete machine breakdowns.", "Describe the weaker slice, consider narrower use, and collect evidence before expanding."], 2, [
    "Aggregate performance can hide an important deployment limitation.", "The failure slice is necessary context for the decision.", "State the scope supported by the evidence and what would justify expansion.",
  ]],
  ["A reviewer can reproduce the model but cannot tell how to stop it safely. What deliverable is missing?", ["An operational runbook with ownership and a verified fallback.", "A different font for the results.", "An extra model trained on the final test set."], 0, [
    "Operational readiness includes intervention and recovery.", "Presentation does not resolve the missing operating procedure.", "Training on the final test would damage independent evaluation.",
  ]],
], ["What should a capstone demo show besides a successful prediction?", ["Only how fast the process starts.", "An invalid request, evidence from evaluation, and what happens when safeguards trigger.", "The full raw account data used in testing."], 1, [
  "Startup is only one part of the workflow.", "Demonstrating error handling and operator decisions supports the project’s claims.", "Use synthetic or appropriately licensed data, with protected personal information excluded.",
]]);
