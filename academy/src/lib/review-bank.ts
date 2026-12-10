import { attentionEvidence, aiSystems, classifierEvidence, convolutionEvidence, embeddingEvidence, networkEvidence, samplingGaps } from "./foundations-questions";
import { reviewQuestions as gradient } from "./gradient-questions";
import { monitoringEvidence, serviceCapstoneEvidence, serviceEvidence } from "./ml-deployment-questions";
import { clusteringEvidence, ensembleEvidence, pipelineEvidence, thresholdEvidence, validationEvidence } from "./ml-evaluation-questions";
import { baselineEvidence, framingEvidence, leakageEvidence, preparationEvidence } from "./ml-questions";
import { auditEvidence, safePromptEvidence, stakeholderEvidence, verificationEvidence } from "./responsible-questions";
import type { Question } from "../components/KnowledgeCheck";

export const reviewBank: Record<string, Question[]> = {
  "what-counts-as-ai": aiSystems.reviewQuestions,
  "sampling-gaps": samplingGaps.reviewQuestions,
  "classifier-generalization": classifierEvidence.reviewQuestions,
  "forward-pass": networkEvidence.reviewQuestions,
  "convolution": convolutionEvidence.reviewQuestions,
  "embedding-space": embeddingEvidence.reviewQuestions,
  "attention-context": attentionEvidence.reviewQuestions,
  "safe-prompting": safePromptEvidence.reviewQuestions,
  "verify-generated-claims": verificationEvidence.reviewQuestions,
  "ai-risk-decisions": stakeholderEvidence.reviewQuestions,
  "audit-an-ai-use-case": auditEvidence.reviewQuestions,
  "prepare-reproducible-data": preparationEvidence.reviewQuestions,
  "frame-a-prediction": framingEvidence.reviewQuestions,
  "prevent-data-leakage": leakageEvidence.reviewQuestions,
  "fit-a-first-model": baselineEvidence.reviewQuestions,
  "gradient-descent": gradient,
  "estimate-generalization": validationEvidence.reviewQuestions,
  "evaluate-classifier": thresholdEvidence.reviewQuestions,
  "build-a-pipeline": pipelineEvidence.reviewQuestions,
  "compare-tree-ensemble": ensembleEvidence.reviewQuestions,
  "evaluate-clusters": clusteringEvidence.reviewQuestions,
  "serve-a-model": serviceEvidence.reviewQuestions,
  "plan-for-deployment-failures": monitoringEvidence.reviewQuestions,
  "build-an-ml-service": serviceCapstoneEvidence.reviewQuestions,
};
