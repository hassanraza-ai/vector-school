import type { ObjectiveEvidence } from "./objective-evidence.ts";
import { checks } from "./question-bank.ts";

export const bank = {
  "nlp-budget": checks("nlp-budget",
    [
      ["How many pieces does sun ray use after the listed merges?", ["2", "3", "5"], 1, ["Ray remains split.", "Count sun, ra and y.", "The first two merges compress sun."]],
      ["Which cost must be included for a six-position request with start and completion reserved?", ["Two extra positions", "One per distinct word", "Zero extra positions"], 0, ["Both consume capacity.", "Repeated pieces still take space.", "Reservations leave only four for input."]],
    ],
    [
      ["A log entry takes seven pieces. Add two markers and reserve three outputs. What minimum window fits?", ["9", "10", "12"], 2, ["This leaves no output space.", "Include both markers too.", "Seven plus two plus three fits exactly."]],
      ["A name now uses four pieces instead of one. A request previously had two spare slots. What happens?", ["One slot short", "Two slots spare", "Two slots short"], 0, ["The increase is three.", "The split consumes capacity.", "The original piece was already counted."]],
    ],
    ["Which check catches a tokenizer revision changing a boundary?", ["Compare file dates", "Replay a fixed string and compare pieces", "Count spaces"], 1, ["Dates cannot reveal actual segmentation.", "The recorded split provides a reference.", "Spaces can stay identical."]],
  ),
  "nlp-vectors": checks("nlp-vectors",
    [
      ["Which row does ID 2 select with zero-based lookup?", ["First", "Second", "Third"], 2, ["That is ID zero.", "That is ID one.", "Skip two rows."]],
      ["How does the example combine a token vector and its position?", ["Add corresponding coordinates", "Concatenate them", "Multiply their norms"], 0, ["Width stays fixed.", "That doubles width.", "That gives a scalar."]],
    ],
    [
      ["A note repeats ID 4 at positions with offsets (1,0) and (0,2). What is second input minus first?", ["(1,2)", "(−1,2)", "(1,−2)"], 1, ["Subtract the first offset.", "The shared lookup cancels.", "This reverses the subtraction."]],
      ["A 50 by 8 table receives five IDs with one duplicate. What shape enters the next layer before batching?", ["4 by 8", "5 by 50", "5 by 8"], 2, ["Keep duplicate positions.", "The table has eight features.", "Each occurrence supplies eight values."]],
    ],
    ["Which diagnostic catches a silent ID swap despite unchanged shapes?", ["Trace known pieces to expected rows", "Count parameters", "Measure input length"], 0, ["The test checks identity.", "A swap preserves size.", "A swap can preserve length."]],
  ),
  "nlp-causal": checks("nlp-causal",
    [
      ["Which keys can causal row three use when numbering from one?", ["Only three", "One through three", "One through four"], 1, ["Earlier keys are allowed.", "Include the current key.", "Four is in the future."]],
      ["What happens to equal allowed scores after softmax?", ["All receive one", "All become zero", "They share mass uniformly"], 2, ["This exceeds unit mass for multiple keys.", "Probabilities must sum to one.", "Symmetry gives equal shares."]],
    ],
    [
      ["A four-step decoder zeros the last two weights after uniform softmax without rescaling. What is row two’s remaining mass?", ["0.5", "1", "0.25"], 0, ["Two quarters survive.", "That requires renormalization.", "Two keys remain."]],
      ["A sensor model always returns zero. Which extra check exposes a useless prefix test?", ["Repeat the unchanged prefix", "Change a visible value with a known nonzero weight and verify the expected response", "Append more masked tokens"], 1, ["Constant output still passes.", "An allowed change should affect this weighted sum.", "A constant still looks stable."]],
    ],
    ["Why mask future keys during parallel decoder training?", ["To remove all repeated tokens", "To sort keys by position", "To prevent seeing later labels"], 2, ["Repetition is allowed.", "The key order is already defined.", "Rows otherwise access future evidence."]],
  ),
  "nlp-targets": checks("nlp-targets",
    [
      ["Which input row predicts yes in A B yes under next-token training?", ["B", "yes", "A"], 0, ["B immediately precedes yes.", "This already sees the answer.", "A predicts B."]],
      ["What does the completion loss mask select?", ["Visible keys", "Scored prediction rows", "Embedding width"], 1, ["Attention controls visibility.", "Only included labels contribute loss.", "Width belongs to the model."]],
    ],
    [
      ["A full next-symbol sequence has nine symbols without extra markers. How many adjacent training pairs exist?", ["9", "7", "8"], 2, ["The final symbol has no successor.", "The first pair is valid.", "Every symbol except the last has a successor."]],
      ["Two padded examples have five and seven rows. One final label each contributes losses 1 and 3. What is the mean per scored label?", ["2", "0.333", "4"], 0, ["Divide four by two.", "Ignored rows do not enter the denominator.", "That is the sum."]],
    ],
    ["A decoder scores token t from a row that sees t. What repair restores next-token prediction?", ["Increase width", "Use the preceding causal row", "Mask padding alone"], 1, ["Capacity cannot repair leakage.", "The preceding prefix excludes the answer.", "Real tokens still leak."]],
  ),
  "nlp-update": checks("nlp-update",
    [
      ["What parameter does the radio trial adapt?", ["Token dictionary", "Mask shape", "Scalar output weight"], 2, ["IDs stay fixed.", "The prefix rule stays fixed.", "Only w receives a step."]],
      ["Which expression gives one binary loss gradient for logit wx?", ["(p − y)x", "(y − p)x", "p − y"], 0, ["The feature scales the logit derivative.", "That reverses the sign.", "This omits the feature factor."]],
    ],
    [
      ["An event has x = −2, y = 0 and p = 0.25. What gradient does it contribute?", ["0.25", "−0.5", "0.5"], 1, ["Multiply by the feature.", "A positive residual times a negative feature gives −0.5.", "Keep the feature sign."]],
      ["Two gradients are 1 and −0.2. Starting at 2 with rate 0.5, where does one mean-gradient step land?", ["1.6", "2.2", "1.8"], 2, ["Use the mean instead of the sum.", "Subtract the update.", "Subtract half of 0.4."]],
    ],
    ["A balanced prefix gives feature zero. What can changing w alone do to its yes probability?", ["Leave it at half", "Raise it to one", "Make it follow the latest label"], 0, ["The logit stays zero.", "Zero times any finite weight is zero.", "There is no bias term."]],
  ),
  "nlp-audit": checks("nlp-audit",
    [
      ["Which result passes both receiver gates?", ["Overall tie and legacy decline", "Overall decline and legacy tie", "Overall decline and legacy increase"], 1, ["Overall must strictly improve.", "A tie is allowed for legacy.", "Legacy regression blocks replacement."]],
      ["How is the paired loss change defined here?", ["Base minus adapted", "Ratio of mean losses", "Adapted minus base on the same event"], 2, ["That flips the sign.", "A ratio cannot supply paired differences.", "Negative means improvement."]],
    ],
    [
      ["Eight calls average −0.1 change and two older calls average +0.2. What is the pooled mean change?", ["−0.04", "+0.05", "−0.4"], 0, ["Divide the total −0.4 by ten.", "That gives equal weight to unequal groups.", "This is the sum."]],
      ["A candidate skips three difficult messages. What would make the comparison interpretable?", ["Drop them silently", "Report coverage and apply a predefined fallback on all missed IDs", "Compare only each model’s successes"], 1, ["That hides failures.", "A policy covering every ID supports pairing.", "The evaluated populations would differ."]],
    ],
    ["What can six fictional messages support?", ["A guarantee for new fleets", "A language-wide ranking", "A decision under the fixture rule"], 2, ["New conditions remain untested.", "The exercise uses only two possible endings.", "The claim stays within measured cases."]],
  ),
};

export const evidence: Record<string, ObjectiveEvidence[]> = {
  "nlp-budget": [{
    objective: "nlp-budget", recallItem: "nlp-budget-recall-1", transferItem: "nlp-budget-transfer-1",
    artifact: "How would you detect a dropped signal before prediction?",
    criterion: "A token ledger with a boundary test.",
    project: { project: "nlp-trial", criterion: "trace" },
  }],
  "nlp-vectors": [{
    objective: "nlp-vectors", recallItem: "nlp-vectors-recall-1", transferItem: "nlp-vectors-transfer-1",
    artifact: "Which intermediate values would expose a changed token dictionary?",
    criterion: "An indexed input matrix.",
    project: { project: "nlp-trial", criterion: "trace" },
  }],
  "nlp-causal": [{
    objective: "nlp-causal", recallItem: "nlp-causal-recall-1", transferItem: "nlp-causal-transfer-1",
    artifact: "How could a constant output pass a weak mask test?",
    criterion: "A prefix test with a positive control.",
    project: { project: "nlp-trial", criterion: "trace" },
  }],
  "nlp-targets": [{
    objective: "nlp-targets", recallItem: "nlp-targets-recall-1", transferItem: "nlp-targets-transfer-1",
    artifact: "Where do attention masking and loss selection have different jobs?",
    criterion: "A shifted input and target table.",
    project: { project: "nlp-trial", criterion: "fit" },
  }],
  "nlp-update": [{
    objective: "nlp-update", recallItem: "nlp-update-recall-1", transferItem: "nlp-update-transfer-1",
    artifact: "Why might a lower recent loss harm older transmitters?",
    criterion: "A hand calculation of a head update.",
    project: { project: "nlp-trial", criterion: "fit" },
  }],
  "nlp-audit": [{
    objective: "nlp-audit", recallItem: "nlp-audit-recall-1", transferItem: "nlp-audit-transfer-1",
    artifact: "Which new sample would test whether the decision travels to another fleet?",
    criterion: "A paired loss report and bounded recommendation.",
    project: { project: "nlp-trial", criterion: "decision" },
  }],
};
