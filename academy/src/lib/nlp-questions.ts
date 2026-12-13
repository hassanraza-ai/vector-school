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
  "nlp-merges": checks("nlp-merges",
    [
      ["How many votes does m + a receive from four map and two mat signs?", ["Two", "Six", "Four"], 1, ["Count each copy of both words.", "Each sign supplies one occurrence.", "The two mat signs contribute too."]],
      ["Why recount after merging m + a?", ["The training words change frequency", "The test words now vote", "Some adjacent pieces have changed"], 2, ["Word multiplicities stay fixed.", "Test signs stay outside training.", "The a in map now belongs to ma."]],
    ],
    [
      ["A log contains five fog, four fox and two dog signs. Which pair wins first and with how many votes?", ["f + o with nine", "o + g with seven", "f + o with five"], 0, ["Both fog and fox contribute their full counts.", "Seven loses to the shared prefix across nine signs.", "Include four copies of fox as well."]],
      ["After learning c + a then ca + t, how does a frozen tokenizer split catcat across one word?", ["ca t ca t", "cat cat", "catcat"], 1, ["Replay the second rule on both matches.", "Both ca pieces join their following t.", "Joining the two cat pieces would require another rule."]],
    ],
    ["Given three copies of ab and one of ac, what belongs in the first training count if a held-out set adds ten ac?", ["Three ab pairs and eleven ac pairs", "One pair of each kind", "Three ab pairs and one ac pair"], 2, ["The ten extra copies would leak test information.", "Repeated training words still vote.", "Only training copies determine the merge list."]],
  ),
  "nlp-recurrence": checks("nlp-recurrence",
    [
      ["Starting at zero, what final state does AB produce when each step halves memory and adds 1 for A or −1 for B?", ["−0.5", "0", "0.5"], 0, ["Half the first signal survives before subtracting one.", "Equal weighting would cancel the signals.", "That is the result for BA."]],
      ["What does the third step of a sequential recurrent trace require?", ["The fourth input", "The second hidden state", "The mean of all inputs"], 1, ["A future input is unnecessary.", "The previous state carries the prefix forward.", "A global mean discards the stepwise dependence."]],
    ],
    [
      ["A meter keeps one quarter of its previous state and adds each reading. Starting from zero, what remains after 8, 0, 1?", ["3", "0.5", "1.5"], 2, ["Reduce the stored two again at the final step.", "Include the final reading as well.", "The trace is eight, two, then half plus one."]],
      ["Which test isolates order sensitivity in an encoder with a reset before each example?", ["Compare XYX with XXY", "Compare XYX with XYZ", "Compare XYX with XYXX"], 0, ["Lengths and symbol counts match while order changes.", "Replacing a symbol also changes the counts.", "The extra symbol changes length too."]],
    ],
    ["Why can a final uniform mean over embeddings without offsets tie for two different messages?", ["The last input always wins", "Reordering leaves the sum and count unchanged", "All embeddings have identical values"], 1, ["Uniform weights give no special role to the last position.", "Permutations preserve the mean even with distinct embeddings.", "Distinct embeddings can still give matching averages."]],
  ),
  "nlp-pretrain": checks("nlp-pretrain",
    [
      ["Which denominator gives mean pretraining loss for independent four-token and two-token logs without markers?", ["Six", "Two", "Four"], 2, ["The first token of each log has no preceding prediction.", "This counts documents instead of scored targets.", "Three predictions plus one give four."]],
      ["Whose probability enters each next-token loss?", ["The observed next token’s", "The model’s preferred token’s in every case", "The first token’s in each document"], 0, ["The continuation supplies the target.", "The largest probability may belong to a wrong prediction.", "Later targets supply supervision too."]],
    ],
    [
      ["A batch has eight scored tokens with mean loss 1 and two with mean loss 4. What is the pooled loss per token?", ["2.5", "1.6", "1.2"], 1, ["That weights both groups equally.", "Divide eight plus eight by ten.", "The second group contributes four twice."]],
      ["Two independent streams end and begin with Q and R respectively. Which audit finding exposes a boundary error without markers?", ["Q receives a loss from its preceding prefix", "R predicts the following token in its own stream", "Q predicts R across streams"], 2, ["Q can be a valid final target.", "R can supply context in the new stream.", "This transition joins unrelated records."]],
    ],
    ["Mean token loss in nats is ln(5). What is perplexity?", ["5", "0.2", "ln(5)"], 0, ["Exponentiation cancels the natural log.", "The negative exponent reverses the intended sign.", "The mean loss still needs exponentiation."]],
  ),
  "nlp-rank": checks("nlp-rank",
    [
      ["If the input projection is 2 and the output factor is (2, 0, −1), what correction is added?", ["(2, 0, −1)", "(4, 0, −2)", "(2, 2, 2)"], 1, ["Scale each coordinate by the projection.", "The scalar doubles the whole output factor.", "The output factor sets direction and sign."]],
      ["Why does a single outer product give an update of rank at most one?", ["It changes only the first coordinate", "The base matrix has one row", "Every correction is a multiple of one vector"], 2, ["Several coordinates can move together.", "The frozen base can have many rows.", "All changes lie along the same direction or vanish."]],
    ],
    [
      ["A frozen layer outputs (3, 4). The adapter uses row (1, 2), input (−1, 2) and output factor (−1, 1). What is the combined output at unit scale?", ["(0, 7)", "(−3, 3)", "(6, 1)"], 0, ["The projection is three, which adds (−3, 3).", "This omits the frozen layer output.", "The correction must follow the given factor’s sign."]],
      ["How many adjustable entries are in a rank-one branch mapping eight inputs to five outputs, with no bias or trainable scale?", ["Forty", "Thirteen", "Eight"], 1, ["Forty counts the expanded matrix.", "An eight-entry row and five-entry column suffice.", "Include the output direction too."]],
    ],
    ["With a fixed projection row, which input makes a change to the output factor invisible?", ["Any input with nonzero norm", "Any input producing a positive projection", "One whose dot product with the row is zero"], 2, ["A nonzero vector may still project strongly.", "Positive projection passes the change through.", "Zero multiplies the entire output factor."]],
  ),
  "nlp-languages": checks("nlp-languages",
    [
      ["Under the no-decline rule, what follows from English rising from 1/3 to 3/3 and Spanish dropping from 3/3 to 2/3?", ["Keep the base", "Replace because five replies pass", "Treat both languages as tied"], 0, ["The Spanish decline violates the rule.", "A pooled gain alone cannot authorize replacement.", "The changes differ in both direction and size."]],
      ["What happens to a normally completed reply of Azul. when the codebook expects azul and only outer whitespace and case are normalized?", ["It passes after lowercasing", "It fails because the period remains", "It is excluded as truncated"], 1, ["Lowercasing preserves punctuation.", "The parser requires the exact normalized string.", "A punctuation error still counts as a completed attempt."]],
    ],
    [
      ["A translation test fixes four old errors and introduces two new ones across 20 paired rows. The base passed 12. How many now pass?", ["16", "18", "14"], 2, ["Subtract the newly introduced failures.", "New failures reduce the count.", "Twelve plus four minus two gives fourteen."]],
      ["A labeler passes 90% in one language and 50% in another. The first supplies one quarter of traffic. What pass rate does that mix predict?", ["60%", "70%", "80%"], 0, ["A quarter of 90 plus three quarters of 50 gives 60.", "That assumes equal traffic.", "That reverses the traffic shares."]],
    ],
    ["Which comparison isolates a checkpoint change in generated replies?", ["New prompts for each checkpoint", "Matched prompts with fixed decoding and scoring", "A separate normalization rule for each checkpoint"], 1, ["Prompt difficulty could drive the difference.", "Each pair holds the request and protocol constant.", "The rule itself could change pass counts."]],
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
  "nlp-merges": [{
    objective: "nlp-merges", recallItem: "nlp-merges-recall-1", transferItem: "nlp-merges-transfer-1",
    artifact: "What changes if test messages can vote on merges?",
    criterion: "Two weighted counts and a frozen test split.",
  }],
  "nlp-recurrence": [{
    objective: "nlp-recurrence", recallItem: "nlp-recurrence-recall-1", transferItem: "nlp-recurrence-transfer-1",
    artifact: "Which reordered signals could reveal a lost distinction in a receiver?",
    criterion: "Two state traces and a mean comparison.",
  }],
  "nlp-pretrain": [{
    objective: "nlp-pretrain", recallItem: "nlp-pretrain-recall-1", transferItem: "nlp-pretrain-transfer-1",
    artifact: "When would weighting every document equally change the training goal?",
    criterion: "A boundary-aware loss calculation.",
  }],
  "nlp-rank": [{
    objective: "nlp-rank", recallItem: "nlp-rank-recall-1", transferItem: "nlp-rank-transfer-1",
    artifact: "Which input would expose an accidentally disabled adapter?",
    criterion: "A factored update and two control inputs.",
  }],
  "nlp-languages": [{
    objective: "nlp-languages", recallItem: "nlp-languages-recall-1", transferItem: "nlp-languages-transfer-1",
    artifact: "Which new prompts would test whether a language regression persists?",
    criterion: "A paired language scorecard and decision.",
  }],
};
