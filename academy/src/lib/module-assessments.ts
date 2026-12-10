import type { ModuleAssessment } from "./module-assessment";
import { aiSystems, samplingGaps } from "./foundations-questions";
import { auditEvidence, safePromptEvidence, stakeholderEvidence, verificationEvidence } from "./responsible-questions";

export const assessments: Record<string, ModuleAssessment> = {
  "ai-use-case-audit": {
    id: "module-check-ai-use-case-audit",
    threshold: 0.8,
    forms: [
      [
        aiSystems.retrievalQuestions[0],
        safePromptEvidence.retrievalQuestions[0],
        verificationEvidence.retrievalQuestions[0],
        stakeholderEvidence.retrievalQuestions[0],
        auditEvidence.retrievalQuestions[0],
      ],
      [
        samplingGaps.retrievalQuestions[1],
        safePromptEvidence.retrievalQuestions[1],
        verificationEvidence.retrievalQuestions[1],
        stakeholderEvidence.retrievalQuestions[1],
        auditEvidence.retrievalQuestions[1],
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
};
