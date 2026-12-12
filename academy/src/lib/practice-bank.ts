import { bank as agentsBank } from "./agents-questions.ts";
import { bank as roboticsBank } from "./robotics-questions.ts";
import { bank as safetyBank } from "./safety-questions.ts";
import { bank as edgeBank } from "./edge-questions.ts";
import { bank as mediaBank } from "./media-questions.ts";
import { bank as domainBank } from "./domain-questions.ts";
import { bank as architectBank } from "./architect-questions.ts";
import { bank as dataengBank } from "./dataeng-questions.ts";
import { bank as genaiBank } from "./genai-questions.ts";
import { bank as mlopsBank } from "./mlops-questions.ts";
import { bank as visionBank } from "./vision-questions.ts";
import { bank as nlpBank } from "./nlp-questions.ts";
import { bank as productBank } from "./product-questions.ts";
import { bank as researchBank } from "./research-questions.ts";
import { analyticsBank } from "./analytics-questions.ts";
import { deepBank } from "./deep-questions.ts";
import { extensionBank } from "./extension-questions.ts";
import { attentionEvidence, aiSystems, classifierEvidence, convolutionEvidence, embeddingEvidence, networkEvidence, samplingGaps } from "./foundations-questions";
import * as gradient from "./gradient-questions";
import { monitoringEvidence, serviceCapstoneEvidence, serviceEvidence } from "./ml-deployment-questions";
import { clusteringEvidence, ensembleEvidence, pipelineEvidence, thresholdEvidence, validationEvidence } from "./ml-evaluation-questions";
import { baselineEvidence, framingEvidence, leakageEvidence, preparationEvidence } from "./ml-questions";
import { auditEvidence, safePromptEvidence, stakeholderEvidence, verificationEvidence } from "./responsible-questions";
import type { Question } from "./assessment-item";

type LessonQuestionBank = {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
};

export const practiceBank: Record<string, LessonQuestionBank> = {
  ...genaiBank,
  ...mlopsBank,
  ...visionBank,
  ...nlpBank,
  ...productBank,
  ...researchBank,
  ...agentsBank,
  ...roboticsBank,
  ...safetyBank,
  ...edgeBank,
  ...mediaBank,
  ...domainBank,
  ...architectBank,
  ...dataengBank,
  ...analyticsBank,
  ...deepBank,
  ...extensionBank,
  "what-counts-as-ai": aiSystems,
  "sampling-gaps": samplingGaps,
  "classifier-generalization": classifierEvidence,
  "forward-pass": networkEvidence,
  "convolution": convolutionEvidence,
  "embedding-space": embeddingEvidence,
  "attention-context": attentionEvidence,
  "safe-prompting": safePromptEvidence,
  "verify-generated-claims": verificationEvidence,
  "ai-risk-decisions": stakeholderEvidence,
  "audit-an-ai-use-case": auditEvidence,
  "prepare-reproducible-data": preparationEvidence,
  "frame-a-prediction": framingEvidence,
  "prevent-data-leakage": leakageEvidence,
  "fit-a-first-model": baselineEvidence,
  "gradient-descent": gradient,
  "estimate-generalization": validationEvidence,
  "evaluate-classifier": thresholdEvidence,
  "build-a-pipeline": pipelineEvidence,
  "compare-tree-ensemble": ensembleEvidence,
  "evaluate-clusters": clusteringEvidence,
  "serve-a-model": serviceEvidence,
  "plan-for-deployment-failures": monitoringEvidence,
  "build-an-ml-service": serviceCapstoneEvidence,
};
