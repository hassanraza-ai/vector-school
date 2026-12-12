import { evidence as agentsEvidence } from "./agents-questions.ts";
import { evidence as roboticsEvidence } from "./robotics-questions.ts";
import { evidence as safetyEvidence } from "./safety-questions.ts";
import { evidence as edgeEvidence } from "./edge-questions.ts";
import { evidence as mediaEvidence } from "./media-questions.ts";
import { evidence as domainEvidence } from "./domain-questions.ts";
import { evidence as architectEvidence } from "./architect-questions.ts";
import { evidence as dataengEvidence } from "./dataeng-questions.ts";
import { evidence as genaiEvidence } from "./genai-questions.ts";
import { evidence as mlopsEvidence } from "./mlops-questions.ts";
import { evidence as visionEvidence } from "./vision-questions.ts";
import { evidence as nlpEvidence } from "./nlp-questions.ts";
import { evidence as productEvidence } from "./product-questions.ts";
import { evidence as researchEvidence } from "./research-questions.ts";
import { analyticsEvidence } from "./analytics-questions.ts";
import { deepEvidence } from "./deep-questions.ts";
import { extensionEvidence } from "./extension-questions.ts";
type ProjectEvidence = { project: string; criterion: string };

export type ObjectiveEvidence = {
  objective: string;
  recallItem: string;
  transferItem: string;
  artifact: string;
  criterion: string;
  project?: ProjectEvidence;
};

function evidence(
  objective: string, bank: string, artifact: string, criterion: string, project?: ProjectEvidence,
): ObjectiveEvidence[] {
  return [{ objective, recallItem: `${bank}-recall-1`, transferItem: `${bank}-transfer-1`, artifact, criterion, project }];
}

function audit(criterion: string): ProjectEvidence {
  return { project: "ai-use-case-audit", criterion };
}

function service(criterion: string): ProjectEvidence {
  return { project: "ml-service", criterion };
}

export const objectiveEvidence: Record<string, ObjectiveEvidence[]> = {
  ...genaiEvidence,
  ...mlopsEvidence,
  ...visionEvidence,
  ...nlpEvidence,
  ...productEvidence,
  ...researchEvidence,
  ...agentsEvidence,
  ...roboticsEvidence,
  ...safetyEvidence,
  ...edgeEvidence,
  ...mediaEvidence,
  ...domainEvidence,
  ...architectEvidence,
  ...dataengEvidence,
  ...analyticsEvidence,
  ...deepEvidence,
  ...extensionEvidence,
  "what-counts-as-ai": evidence("classify-a-system", "ai-systems", "A classification with one sentence of evidence.",
    "Name what the system does and identify whether its decision rule was fitted from data.", audit("scope")),
  "sampling-gaps": evidence("identify-missing-cases", "sampling-gap", "A short note on who the collection method misses.",
    "Identify a group, explain why it is missing, and state a claim you cannot yet verify.", audit("evidence")),
  "classifier-generalization": evidence("test-on-unseen-cases", "classifier", "Training and held-out scores for the no-code classifier.",
    "Keep the two sets distinct and use the observed score difference to qualify a prediction claim.", audit("evidence")),
  "forward-pass": evidence("trace-an-activation", "network", "A forward-pass trace for both activations.",
    "Show the raw sums, what the second unit passes, and how its output weight changes the final score."),
  "convolution": evidence("calculate-filter-response", "convolution", "A four-term calculation and signed response at one output cell.",
    "Match each pixel to its weight, sum the products, and explain the sign using the selected patch."),
  "embedding-space": evidence("compare-vector-neighbors", "embedding", "A neighbor comparison using the projection and full distances.",
    "Identify the nearest item using all four coordinates and name a difference that the plot hides."),
  "safe-prompting": evidence("minimize-prompt-data", "safe-prompt", "A rewritten prompt and a verification step.",
    "Keep the purpose and necessary constraints, use placeholders for private details, and name an independent check.", audit("evidence")),
  "attention-context": evidence("explain-attention-weights", "attention", "A comparison of two runs and the changed weighted sum.",
    "Hold the values fixed and explain how the changed query or mask changes which values contribute."),
  "verify-generated-claims": evidence("verify-a-claim", "verification", "A source-backed correction with a stated limit.",
    "Match the exact claim to a relevant independent source, correct the claim, and record what the source leaves uncertain.", audit("evidence")),
  "ai-risk-decisions": evidence("propose-a-mitigation", "stakeholder", "One risk register entry.",
    "Link a failure to an affected group and its consequence. Assign a person who can intervene and name the observation that triggers a pause.", audit("recommendation")),
  "audit-an-ai-use-case": evidence("defend-an-audit-recommendation", "audit", "An audit with case evidence, limitations, and a pilot recommendation.",
    "Compare against the current alternative and use verified results to justify what the pilot can do, where it escalates, and when it stops.", audit("recommendation")),
  "prepare-reproducible-data": evidence("clean-and-reproduce-data", "prep", "The transformation command and the resulting retained and removed rows.",
    "Describe the handling of blanks, invalid values, and duplicates. Re-run the same rule on changed input and explain the difference.", service("data")),
  "frame-a-prediction": evidence("justify-target-and-metric", "framing", "A short decision brief for the inspection example.",
    "State when the prediction is made, define the target, and compare the proposed policy to a simple baseline using the costs or review limit.", service("problem")),
  "prevent-data-leakage": evidence("repair-leakage", "leakage", "A repaired split or feature list.",
    "Remove unavailable information, keep related observations on one side of the split, and explain what becomes available when.", service("data")),
  "fit-a-first-model": evidence("fit-and-measure-model", "baseline", "A fitted model estimate and a baseline comparison.",
    "Compare mean absolute error on the same held-out cases. Keep fitted parameters fixed while explaining how a changed result affects the score.", service("data")),
  "gradient-descent": [
    {
      objective: "calculate-an-update", recallItem: "gradient-recall-2", transferItem: "gradient-transfer-3",
      artifact: "A numeric update and two controlled runs with different momentum.",
      criterion: "Calculate the new position using the rate and derivative. Compare runs from a shared starting point and explain the carried update.",
    },
    {
      objective: "diagnose-divergence", recallItem: "gradient-recall-1", transferItem: "gradient-transfer-1",
      artifact: "A pair of loss sequences from the same start.",
      criterion: "Identify whether losses rise or fall, connect widening crossings to instability, and isolate the learning rate in the follow-up.",
    },
    {
      objective: "recognize-a-saddle", recallItem: "gradient-recall-3", transferItem: "gradient-transfer-2",
      artifact: "A comparison of the saddle before and after a small nudge.",
      criterion: "Explain why a zero gradient alone leaves the type of stationary point uncertain, then use both uphill and downhill directions as evidence.",
    },
  ],
  "estimate-generalization": evidence("justify-a-validation-split", "validation", "Fold scores, their variation, and the split logic.",
    "Keep related observations together and explain a low-performing fold without hiding it in the average.", service("data")),
  "evaluate-classifier": evidence("justify-a-threshold", "threshold", "A threshold comparison with alert counts, precision, and recall.",
    "Use development evidence to select a rule under a stated capacity and reserve a separate set for final evaluation.", service("problem")),
  "build-a-pipeline": evidence("verify-a-fitted-pipeline", "pipeline", "A fitted pipeline run on a missing value and an unseen category.",
    "Fit preprocessing within training data, verify the expected inference behavior, and record the limits of what the run establishes.", service("data")),
  "compare-tree-ensemble": evidence("compare-model-complexity", "ensemble", "A comparison of a simple model and forest on the same folds.",
    "Use the same rows and metric for both. Explain what a gain or failure in one slice would mean for choosing the more complex model.", service("data")),
  "evaluate-clusters": evidence("test-a-cluster-interpretation", "clustering", "A comparison under two clustering settings.",
    "Explain an interpretation that fits the data, name a stability limitation, and identify independent evidence needed before using the grouping."),
  "serve-a-model": evidence("verify-an-inference-contract", "service", "A local inference demonstration with a valid and invalid request.",
    "State the input and output contract, record evidence of validation, and give a command or instructions for another learner to rerun it.", service("service")),
  "plan-for-deployment-failures": evidence("write-a-recovery-rule", "monitoring", "A monitoring and rollback runbook.",
    "Record an observable trigger, the person who must act, how to pause or roll back, and a check that verifies recovery.", service("operation")),
  "build-an-ml-service": evidence("deliver-a-reproducible-service", "service-capstone", "A runnable service, evaluation, tests, and fallback evidence.",
    "Reproduce the baseline and reserved comparison, exercise the inference contract, and describe the scope and operating limits.", service("service")),
};

export function validateObjectiveEvidence(
  id: string,
  objectives: string[],
  recallItems: string[],
  transferItems: string[],
  projects: ReadonlyMap<string, ReadonlySet<string>>,
) {
  const records = objectiveEvidence[id];
  if (!records || records.length !== objectives.length) throw new Error(`Lesson ${id} needs one evidence record per objective.`);
  if (new Set(records.map(record => record.objective)).size !== records.length) throw new Error(`Lesson ${id} repeats an objective ID.`);
  if (new Set(records.map(record => record.recallItem)).size !== records.length ||
    new Set(records.map(record => record.transferItem)).size !== records.length) {
    throw new Error(`Lesson ${id} needs distinct recall and application evidence for each objective.`);
  }
  for (const { objective, recallItem, transferItem, artifact, criterion, project } of records) {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(objective) || !artifact.trim() || !criterion.trim() ||
      !recallItems.includes(recallItem) || !transferItems.includes(transferItem)) {
      throw new Error(`Objective ${id}/${objective} needs an artifact, scoring criterion, and matching recall and application items.`);
    }
    if (project && !projects.get(project.project)?.has(project.criterion)) {
      throw new Error(`Objective ${id}/${objective} points to an unavailable capstone criterion.`);
    }
  }
}
