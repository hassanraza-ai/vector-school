import { lazy } from "react";
import type { StudyLab } from "../lib/study-events";

export const labScenes = {
  "gradient-descent": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.GradientScene }))),
  "forward-pass": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.NetworkScene }))),
  convolution: lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.ConvolutionScene }))),
  "embedding-space": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.EmbeddingScene }))),
  "attention-context": lazy(() => import("./LabScenes").then(scenes => ({ default: scenes.AttentionScene }))),
} satisfies Record<StudyLab, unknown>;
