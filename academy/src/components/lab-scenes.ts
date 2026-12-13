import { lazy } from "react";
import type { StudyLab } from "../lib/study-events";

const PreviewScene = lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.PreviewScene })));

export const labScenes = {
  "gradient-descent": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.GradientScene }))),
  "forward-pass": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.NetworkScene }))),
  convolution: lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.ConvolutionScene }))),
  "embedding-space": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.EmbeddingScene }))),
  "attention-context": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.AttentionScene }))),
  "tensor-explorer": PreviewScene,
  backpropagation: PreviewScene,
  "decision-boundary-practice": PreviewScene,
  "pca-playground": PreviewScene,
  "bias-variance": PreviewScene,
  "bayesian-updating": PreviewScene,
  clustering: PreviewScene,
} satisfies Record<StudyLab, unknown>;
