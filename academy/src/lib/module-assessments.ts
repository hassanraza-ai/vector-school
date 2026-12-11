import type { ChoiceQuestion as Question } from "./assessment-item";
import type { ModuleAssessment, ModuleQuestion } from "./module-assessment";
import { aiSystems, samplingGaps } from "./foundations-questions";
import { baselineEvidence, leakageEvidence } from "./ml-questions";
import { pipelineEvidence, thresholdEvidence, validationEvidence } from "./ml-evaluation-questions";
import { auditEvidence, safePromptEvidence, stakeholderEvidence, verificationEvidence } from "./responsible-questions";

function withReview(question: Question, topic: string, lesson: string): ModuleQuestion {
  return { ...question, review: { topic, lesson } };
}

export const assessments: Record<string, ModuleAssessment> = {
  "ai-use-case-audit": {
    id: "module-check-ai-use-case-audit",
    threshold: 0.8,
    forms: [
      [
        withReview(aiSystems.retrievalQuestions[0], "How AI learns from examples", "what-counts-as-ai"),
        withReview(safePromptEvidence.retrievalQuestions[0], "Privacy in prompts", "safe-prompting"),
        withReview(verificationEvidence.retrievalQuestions[0], "Claim verification", "verify-generated-claims"),
        withReview(stakeholderEvidence.retrievalQuestions[0], "Ownership of mitigations", "ai-risk-decisions"),
        withReview(auditEvidence.retrievalQuestions[0], "Comparing against a baseline", "audit-an-ai-use-case"),
      ],
      [
        withReview(samplingGaps.retrievalQuestions[1], "Gaps in a sample", "sampling-gaps"),
        withReview(safePromptEvidence.retrievalQuestions[1], "Privacy in prompts", "safe-prompting"),
        withReview(verificationEvidence.retrievalQuestions[1], "Claim verification", "verify-generated-claims"),
        withReview(stakeholderEvidence.retrievalQuestions[1], "Ownership of mitigations", "ai-risk-decisions"),
        withReview(auditEvidence.retrievalQuestions[1], "Evidence for a recommendation", "audit-an-ai-use-case"),
      ],
    ],
    application: [
      {
        id: "foundation-module-application-1",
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
        withReview(baselineEvidence.retrievalQuestions[0], "Mean absolute error", "frame-a-prediction"),
        withReview(leakageEvidence.retrievalQuestions[0], "Data leakage", "prevent-data-leakage"),
        withReview(validationEvidence.retrievalQuestions[0], "Grouped validation", "estimate-generalization"),
        withReview(thresholdEvidence.retrievalQuestions[0], "Thresholds and error costs", "evaluate-classifier"),
        withReview(pipelineEvidence.retrievalQuestions[0], "Preprocessing inside a pipeline", "build-a-pipeline"),
      ],
      [
        withReview(baselineEvidence.retrievalQuestions[1], "Baselines", "frame-a-prediction"),
        withReview(leakageEvidence.retrievalQuestions[1], "Data leakage", "prevent-data-leakage"),
        withReview(validationEvidence.retrievalQuestions[1], "Grouped validation", "estimate-generalization"),
        withReview(thresholdEvidence.retrievalQuestions[1], "Thresholds and error costs", "evaluate-classifier"),
        withReview(pipelineEvidence.retrievalQuestions[1], "Preprocessing inside a pipeline", "build-a-pipeline"),
      ],
    ],
    application: [
      {
        id: "ml-module-application-1",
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
