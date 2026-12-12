import { assessModule } from "./path-assessments.ts";

const context = assessModule("nlp-context", [
  ["nlp-budget", "Word boundaries", 1, ["Only t + o merges within words. How many pieces encode ‘t o’ if spaces are free?", 1, [
    ["One", "The space blocks this merge."], ["Two", "Each word contributes a separate character."], ["Three", "The separator costs no position."],
  ]]],
  ["nlp-budget", "Merge order", 2, ["Starting with characters in ‘mast’, merge a+s then m+a. What remains?", 2, [
    ["ma s t", "This gives the second merge priority."], ["mas t", "There is no rule for m plus as."], ["m as t", "After the first merge there is no standalone a."],
  ]]],
  ["nlp-budget", "Output reserve", 1, ["A 16-slot window holds 11 text pieces and a two-slot header. How many output slots remain?", 0, [
    ["3", "Subtract all 13 occupied slots."], ["5", "This omits the header."], ["2", "That is the header size."],
  ]]],
  ["nlp-budget", "Repeated costs", 3, ["Each tag takes three pieces plus a delimiter. A 19-slot packet needs one start and three reply slots. How many complete tags fit?", 1, [
    ["5", "Counting only pieces drops the delimiters."], ["3", "Fifteen available slots hold three groups of four."], ["4", "Four groups need sixteen slots before reservations."],
  ]]],
  ["nlp-vectors", "Gather order", 1, ["A scalar table holds [7, 4, 9]. Which values do zero-based IDs [2, 0] retrieve?", 2, [
    ["7, 9", "This sorts the IDs before lookup."], ["4, 7", "Index two refers to the third entry."], ["9, 7", "Read the last row followed by the first."],
  ]]],
  ["nlp-vectors", "Position offsets", 2, ["A token row (−3, 5) enters as (1, 3) after addition. Which offset was used?", 0, [
    ["(4, −2)", "Subtract the lookup from the input."], ["(−4, 2)", "This reverses the subtraction."], ["(−2, 8)", "Adding both vectors counts the lookup twice."],
  ]]],
  ["nlp-vectors", "Position capacity", 2, ["A decoder has 40 token rows and six learned position rows, with no wrapping. Seven copies of ID 3 arrive. Where does lookup fail?", 1, [
    ["Fourth token lookup", "Repeated lookups never exhaust a token row."], ["Seventh position lookup", "Only six offsets are available."], ["Neither table", "A valid token ID cannot supply a missing position."],
  ]]],
  ["nlp-vectors", "Lookup consistency", 3, ["Two copies of ID 5 enter as (2,4) and (4,3). Their offsets are (1,1) and (3,0). What do the traces imply?", 2, [
    ["The lookups differ by (2,−1)", "That difference includes position."], ["Both lookups equal (3,5)", "This adds the first offset again."], ["Both recover (1,3)", "Removing each offset gives the same row."],
  ]]],
  ["nlp-causal", "Visibility", 1, ["With self-inclusive causal attention, which row first sees the fourth signal?", 0, [
    ["Fourth", "A row can read its own value."], ["Third", "The fourth signal is still future context."], ["Fifth", "This excludes the diagonal."],
  ]]],
  ["nlp-causal", "Prefix means", 2, ["Values are [6, −2, 5, 7]. What is the third uniform causal output, counting from one?", 2, [
    ["4", "This averages all four values."], ["2", "This excludes the current value."], ["3", "The visible sum is nine across three keys."],
  ]]],
  ["nlp-causal", "Perturbation", 3, ["With fixed uniform causal weights, increasing the second value by 12 changes the fourth output by how much?", 1, [
    ["6", "This uses the second row’s denominator."], ["3", "One of four visible values increases by twelve."], ["0", "Earlier values remain visible to later rows."],
  ]]],
  ["nlp-causal", "Normalization", 3, ["A masked row has weights [0.1, 0.3, 0]. Preserve their ratio and normalize. What is the second weight?", 0, [
    ["0.75", "Divide 0.3 by the surviving mass of 0.4."], ["0.5", "Equal weights would erase the original ratio."], ["0.3", "The surviving mass still needs rescaling."],
  ]]],
], [
  ["nlp-budget", "Adjacent merges", 1,
    ["Starting from letters, merge p+i then pi+n in ‘spin’. Which pieces result?", 2, [
      ["sp in", "Neither boundary appears in the rules."], ["s pi n", "One more merge applies to pi and n."], ["s pin", "The first merge creates the left piece for the second."],
    ]],
    ["From letters in ‘tent’, merge e+n then en+t. Which pieces survive?", 0, [
      ["t ent", "The final t joins en."], ["ten t", "The second rule places t on the right."], ["t en t", "This stops after the first merge."],
    ]]],
  ["nlp-budget", "Window limits", 2,
    ["A 14-slot decoder reserves two controls and four outputs. A nine-piece message needs what minimum reduction?", 1, [
      ["Zero", "The request totals fifteen slots."], ["One piece", "Eight text slots remain after reservations."], ["Three pieces", "Six pieces would leave two unused slots."],
    ]],
    ["A 20-slot decoder uses a three-piece header and reserves five reply positions. Which is the largest complete payload?", 2, [
      ["15 pieces", "The header also occupies space."], ["11 pieces", "This leaves one position unused."], ["12 pieces", "Header and reply together use eight."],
    ]]],
  ["nlp-vectors", "Input reconstruction", 2,
    ["Rows are [(1,4),(3,2)]. For zero-based IDs [1,0], add (2,−1) at the second position. What is that input?", 0, [
      ["(3,3)", "The second ID selects (1,4) before addition."], ["(5,1)", "This selects the first ID."], ["(1,4)", "This omits the offset."],
    ]],
    ["Rows are [(−2,3),(4,1)]. For zero-based IDs [1,1,0], add (−1,2) at the middle position. What is that input?", 1, [
      ["(−3,5)", "This selects the last ID."], ["(3,3)", "Add the offset to row one, (4,1)."], ["(5,−1)", "This subtracts the offset."],
    ]]],
  ["nlp-causal", "Uniform weights", 2,
    ["A uniform causal head reads [8, 0, −2]. What is its output sequence?", 1, [
      ["[2,2,2]", "Earlier rows cannot read the entire sequence."], ["[8,4,2]", "Divide running sums 8, 8 and 6 by prefix lengths."], ["[8,8,6]", "These sums lack normalization."],
    ]],
    ["Uniform causal outputs start [3,5]. Which two input values explain them?", 2, [
      ["[3,5]", "These would average to four."], ["[3,2]", "Two is the output change, not the new value."], ["[3,7]", "A mean of five requires a sum of ten."],
    ]]],
  ["nlp-causal", "Mask diagnostics", 3,
    ["In a uniform causal head, appending a zero changes the first output from 6 to 3. Which bug fits?", 0, [
      ["Normalizing across both keys before dropping the future weight", "The first value retains half the required mass."], ["Using only the diagonal", "The first row would still return six."], ["Summing visible values", "The first visible sum stays six."],
    ]],
    ["A uniform causal head returns 2 for row two of [2,2,8] and 4 for row two of [2,2,14]. What fails?", 2, [
      ["Sensitivity to visible changes", "Neither visible input changed."], ["Equal treatment of repeated IDs", "No test here isolates individual ID weights."], ["Independence from future values", "Only the unseen suffix changed, yet row two moved."],
    ]]],
], [
  ["A six-slot decoder needs a start and two reply slots. A new tokenizer splits a three-piece payload into four pieces. What preserves all text and the reply budget?", 1, [
    ["Clip the final piece", "Clipping loses part of the payload."], ["Route to a compatible decoder with at least seven slots", "The four pieces and three reservations require seven positions."], ["Drop one reply position", "That breaks the promised output capacity."],
  ]],
  ["A model swap changes the first uniform causal output from 1 to −1. The first piece stayed ‘Q’, its ID changed from 0 to 1, and the scalar table stayed [1,−1] with zero offsets. What should you check first?", 0, [
    ["Tokenizer compatibility with the table", "The changed ID alone explains the observed sign flip."], ["The final token’s offset", "That position is invisible to the first row."], ["A missing division by prefix length", "The first row divides by one either way."],
  ]],
]);

const adaptation = assessModule("nlp-adaptation", [
  ["nlp-targets", "Shifted labels", 1, ["The stream is START, red, blue, END. What target belongs to the red input row?", 2, [
    ["red", "That would reward copying the visible input."], ["END", "This skips the next word."], ["blue", "Blue immediately follows red."],
  ]]],
  ["nlp-targets", "Context retention", 1, ["Only the final prefix row contributes a loss. What can earlier input rows still supply?", 0, [
    ["Context for that prediction", "The final query can read earlier keys."], ["Extra terms in the loss mean", "Only scored rows count toward that mean."], ["The unseen completion itself", "The prefix excludes the completion."],
  ]]],
  ["nlp-targets", "Observed probability", 2, ["A binary head predicts yes with probability 0.6. For a no label, which loss applies?", 1, [
    ["−ln(0.6)", "That scores yes."], ["−ln(0.4)", "No receives the complementary probability."], ["0.4", "This is the observed probability before taking negative log."],
  ]]],
  ["nlp-targets", "Loss reduction", 3, ["Row losses are [2, 1, 4, 3], with scoring flags [0, 1, 0, 1]. What is the mean over scored rows?", 2, [
    ["1", "This divides the selected sum by every row."], ["2.5", "This includes both ignored losses."], ["2", "The selected losses sum to four over two rows."],
  ]]],
  ["nlp-update", "Logit sign", 1, ["With logit wx, w = −3 and x = −1, where is the yes probability?", 1, [
    ["Below half", "The two negative signs cancel."], ["Above half", "The sigmoid input is positive three."], ["Exactly half", "That requires a zero logit."],
  ]]],
  ["nlp-update", "Feature extraction", 2, ["The feature is the mean of [1,−1,−1] and w is 6. What logit enters the sigmoid?", 0, [
    ["−2", "Multiply −1/3 by six."], ["−6", "This uses the sum instead of the mean."], ["−1/3", "The feature still needs its weight."],
  ]]],
  ["nlp-update", "Gradient direction", 2, ["For a yes target with x = −3 and p = 0.8, what is the weight gradient?", 2, [
    ["−0.2", "This is the logit derivative."], ["−0.6", "The negative feature flips the residual sign."], ["0.6", "Multiply −0.2 by −3."],
  ]]],
  ["nlp-update", "Batch cancellation", 3, ["At w = 0, two examples both have x = 2. One label is yes and one is no. What does a mean-gradient step do?", 0, [
    ["Leaves w at zero", "Gradients −1 and +1 cancel."], ["Raises w", "The no example offsets the upward push."], ["Lowers w", "The yes example offsets the downward push."],
  ]]],
  ["nlp-audit", "Loss interpretation", 1, ["A message’s loss rises from 0.2 to 0.5. What changed for its observed label?", 1, [
    ["It gained probability", "Higher probability lowers negative log loss."], ["It lost probability", "Negative log increases as probability decreases."], ["Its predicted class necessarily flipped", "Both losses still imply probability above half."],
  ]]],
  ["nlp-audit", "Pairing", 2, ["Both checkpoints score the same calls in different orders. How should you compute per-call differences?", 2, [
    ["Sort each list by loss", "Ranks can belong to different calls."], ["Subtract by row number", "The record order changed."], ["Join by unique call ID", "Each difference then uses one shared event."],
  ]]],
  ["nlp-audit", "Slice gate", 2, ["Overall loss falls by 0.08 while legacy loss increases by 0.01. Under a strict no-increase promise to legacy users, what follows?", 0, [
    ["Keep the base", "Even this small increase breaks the promise."], ["Accept the candidate", "The overall gain cannot waive the slice rule."], ["Subtract the increase from the gain", "The rule tests the means separately."],
  ]]],
  ["nlp-audit", "Mixture sensitivity", 3, ["Each recent call changes loss by −0.1 and each legacy call by +0.4. With one legacy call, how many recent calls first give a strict overall decrease?", 1, [
    ["4", "Four produce a tie."], ["5", "The total becomes −0.1 across six calls."], ["6", "Six suffice but five already give a negative total."],
  ]]],
], [
  ["nlp-targets", "Completion alignment", 1,
    ["For prefix X Y Z and completion no, which label sequence trains only the completion, using · for ignored rows?", 0, [
      ["· · no", "Z is the last visible token before no."], ["· no ·", "Y has yet to see Z."], ["Y Z no", "This also trains two prefix predictions."],
    ]],
    ["A prefix has two tokens followed by yes and then padding. Which input should produce the scored yes prediction?", 2, [
      ["The yes token", "The row would see its own answer."], ["The first pad", "Padding appears after the answer."], ["The second prefix token", "Its row has all prefix information and precedes yes."],
    ]]],
  ["nlp-targets", "Scored loss", 2,
    ["Two scored completions have observed probabilities 0.5 and 0.25. What is their mean negative log loss to two decimals?", 1, [
      ["0.98", "This takes the negative log of the average probability."], ["1.04", "Average 0.693 and 1.386."], ["2.08", "This is the sum of both losses."],
    ]],
    ["The only scored row predicts yes with probability 0.9 and the answer is no. What loss is reported, rounded to two decimals?", 0, [
      ["2.30", "The observed class has probability 0.1."], ["0.11", "This scores the predicted yes class."], ["0.90", "This is the untransformed yes probability."],
    ]]],
  ["nlp-update", "Frozen features", 1,
    ["With a fixed encoder and unchanged prefix, increasing w from 1 to 3 changes what for x = 2?", 2, [
      ["The feature becomes 6", "Six is the new logit."], ["The lookup rows triple", "Only the output weight is trainable."], ["The logit rises from 2 to 6", "The feature stays at two in both products."],
    ]],
    ["A head-only training run changes a known token’s embedding. Which check directly addresses that observation?", 1, [
      ["Count the scored rows", "Scoring flags do not establish which parameters moved."], ["Inspect the optimizer’s parameter list", "The embedding table should be excluded from updates."], ["Compare final yes probabilities", "Predictions can change even when embeddings stay fixed."],
    ]]],
  ["nlp-update", "Weight step", 3,
    ["At w = 0, x = 4 and label no, use a learning rate of 0.25 for one binary loss step. What is w now?", 0, [
      ["−0.5", "The gradient is 0.5 × 4 = 2. Subtract one quarter of it."], ["0.5", "This adds the gradient step."], ["−0.125", "This ignores the feature multiplier."],
    ]],
    ["At w = 0, the feature is −2 and the target is yes. With learning rate 0.4, what weight follows one step?", 2, [
      ["0.4", "A positive weight would reduce the yes probability."], ["−0.2", "This omits the feature magnitude of two."], ["−0.4", "The gradient is (0.5 − 1) × −2 = 1. Subtract 0.4."],
    ]]],
  ["nlp-audit", "Paired decisions", 3,
    ["Legacy loss changes are +0.2 and −0.2. A recent call changes by −0.3. Require lower overall loss and no legacy mean increase. What happens?", 1, [
      ["Reject because one legacy call worsens", "The promise applies to the slice mean."], ["Accept with overall change −0.1", "Legacy changes cancel and the total is divided by three."], ["Accept with overall change −0.15", "That weights the two slices equally."],
    ]],
    ["Two recent calls each change by +0.1 and one legacy call by −0.2. Require lower overall loss and no legacy mean increase. Which gates pass?", 0, [
      ["Legacy only", "The overall change is zero, so strict improvement fails."], ["Both", "A tie does not lower the overall mean."], ["Neither", "The legacy loss decreased."],
    ]]],
], [
  ["A candidate scores one completion per call but divides total loss by the number of prefix tokens. The base averages over calls. How should you investigate an apparent candidate win?", 2, [
    ["Accept if the candidate also wins on long prefixes", "Long prefixes amplify the denominator error."], ["Remove every long call", "Even two-token prefixes distort the comparison."], ["Recompute both means over the same scored completions", "A shared denominator removes the artificial benefit from extra context rows."],
  ]],
  ["A team tries 20 learning rates and selects the best overall result meeting its legacy limit on a reserved batch. How can it get a fresh estimate of that choice?", 1, [
    ["Shuffle the reserved calls and score again", "Reordering leaves the selection data unchanged."], ["Freeze the choice and compare both checkpoints on untouched calls including legacy cases", "An independent paired batch tests both criteria after selection."], ["Report only legacy calls from that batch", "Those calls helped select the rate and cannot measure the full mix."],
  ]],
]);

export const diagnostic = [context.diagnostic, adaptation.diagnostic];
export const assessments = {
  "nlp-context": context.assessment,
  "nlp-adaptation": adaptation.assessment,
};

export const writing = [
  {
    id: "write-nlp-window", lesson: "nlp-budget",
    prompt: "A ten-slot decoder reserves one start and two reply positions. Three words use 2, 1 and 4 pieces. A revised tokenizer adds a piece to the middle word. Explain the impact and propose a regression check.",
    example: "The original seven pieces fill the text budget. The revision needs eight, bringing the total to eleven. Replay the same string with each tokenizer version, compare piece IDs by word and flag overflow before clipping.",
    criteria: ["I counted the reserved slots.", "I calculated the revised total and overflow.", "I described a reproducible comparison of token boundaries or IDs."],
  },
  {
    id: "write-nlp-prefix", lesson: "nlp-causal",
    prompt: "Design a test for a uniform causal head using [2,4,6]. Change the last value and state which outputs should stay fixed and which should move.",
    example: "The original outputs are [2,3,4]. Replacing six with twelve gives [2,3,6]. The unchanged first two rows test future isolation. The final increase of two checks that the head responds to a visible change.",
    criteria: ["I changed only the suffix.", "I calculated the unchanged prefix outputs.", "I predicted and explained the final row’s response."],
  },
  {
    id: "write-nlp-fleet", lesson: "nlp-audit",
    prompt: "Four recent calls each reduce loss by 0.15. Two legacy calls change by +0.12 and −0.04. Write a release recommendation under the receiver’s two gates and identify one limitation.",
    example: "Keep the base. The overall mean change is (−0.60 + 0.08)/6, about −0.087, but the legacy mean rises by 0.04. Two legacy calls give limited evidence about other transmitters. Repeat the paired test on a larger reserved fleet sample.",
    criteria: ["I weighted the overall change by call count.", "I used the legacy mean to justify my decision.", "I identified a limitation of the sample."],
  },
];
