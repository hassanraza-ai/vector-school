import type { ObjectiveEvidence } from "./objective-evidence.ts";
import { checks } from "./question-bank.ts";

export const bank = {
  "vision-kernels": checks("vision-kernels", [
    ["What does [−1, 1] return on [3, 8] without flipping?", ["11", "5", "−5"], 1,
      ["The first coefficient negates three.", "Eight minus three gives five.", "That reverses the filter."]],
    ["What is shared across positions in a convolution?", ["Kernel weights", "Pixel values", "Output signs"], 0,
      ["Each window uses the same coefficients.", "Brightness varies by location.", "Rises and falls have opposite signs."]],
  ], [
    ["Slide [−1, 1] across [9, 5, 6, 8] at stride two with no padding. Which outputs remain?", ["−4, 1, 2", "4, −2", "−4, 2"], 2,
      ["That uses every start.", "Those differences reverse the sign.", "Starts zero and two give five minus nine and eight minus six."]],
    ["Every pixel rises by three without clipping. What happens to [−1, 1] responses?", ["Unchanged", "Rise by three", "Double"], 0,
      ["The two offsets cancel.", "The left offset is subtracted.", "An additive shift preserves differences."]],
  ], ["A downward edge vanishes after ReLU. Which extra filter gives a positive response there?", ["[1, −1]", "[−2, 2]", "[0, 0]"], 0,
    ["A fall makes left minus right positive.", "Scaling preserves the negative sign.", "Zero weights remove every edge."]]),
  "vision-patches": checks("vision-patches", [
    ["How many disjoint 4 × 4 patches fill a 16 × 16 crop?", ["4", "16", "64"], 1,
      ["Four counts one axis.", "Four rows each contain four patches.", "Divide the pixel count by sixteen."]],
    ["How many entries are in one dense score matrix for ten tokens?", ["10", "45", "100"], 2,
      ["Each query needs ten scores.", "Include ordered pairs and self comparisons.", "Ten queries each score ten keys."]],
  ], [
    ["Tile a 16 × 32 crop with side 8 and prepend one class token. Scores per dense head?", ["81", "64", "9"], 0,
      ["Two times four plus one gives nine positions, then square.", "That excludes the class token.", "Nine counts positions before pairing."]],
    ["Only the crop height doubles with patch side fixed and no extra tokens. How many times as many scores?", ["Two", "Four", "Sixteen"], 1,
      ["That counts tokens.", "Both query and key counts double.", "That would follow doubling both spatial axes."]],
  ], ["Change RGB patches to grayscale at fixed resolution and side. Which dimension shrinks before projection?", ["Token count", "Scores per query", "Values per patch"], 2,
    ["The tiling stays fixed.", "Each query sees the same positions.", "One channel replaces three."]]),
  "vision-localize": checks("vision-localize", [
    ["Two masks share four pixels and cover ten distinct pixels together. IoU?", ["4/14", "4/10", "6/10"], 1,
      ["The ten already include shared pixels.", "Use shared over distinct covered pixels.", "Six pixels occur in only one mask."]],
    ["Which annotation marks the exact shape of a scratch?", ["Image label", "Enclosing rectangle", "Pixel mask"], 2,
      ["A label gives presence only.", "A rectangle can include undamaged pixels.", "Each grid cell can be marked separately."]],
  ], [
    ["Boxes of area 12 and 8 overlap by 5. What is their IoU?", ["5/15", "5/20", "5/8"], 0,
      ["Subtract the duplicated five from twenty.", "That counts the overlap twice.", "The smaller box need not contain the union."]],
    ["Two opposite diagonals in a 3 × 3 grid each occupy three pixels. What are box and mask IoU respectively?", ["1 and 1", "1 and 1/5", "1/5 and 1/5"], 1,
      ["The diagonals share only the center.", "Both boxes span the grid and five distinct pixels are marked.", "The enclosing rectangles coincide."]],
  ], ["Three identical detections pass the threshold for one reference. How many true positives under one-to-one matching?", ["One", "Two", "Three"], 0,
    ["Only one prediction can claim the object.", "The second already duplicates a match.", "This would count one object repeatedly."]]),
  "vision-splits": checks("vision-splits", [
    ["Which split protects an unseen-recording claim?", ["Alternate frames", "Random crops", "Whole recordings"], 2,
      ["Adjacent frames share a scene.", "Crops retain parent content.", "Each recording contributes to only one partition."]],
    ["Where should a training frame's mirrored copy stay if retained?", ["Training", "Reserve", "Both"], 0,
      ["Keep it with its parent.", "The same scene appears in development.", "Reusing the copy leaks content."]],
  ], [
    ["Two cameras film the same batch of mugs. What grouping tests unseen mugs?", ["Camera", "Mug ID", "Timestamp"], 1,
      ["Both cameras see familiar mugs.", "Group all views of a physical mug.", "Later views can repeat a mug."]],
    ["Development uses recordings J and K. Reserve uses K and L with unique filenames. Which assertion fails?", ["Filenames are unique", "Both sets contain two recordings", "Recording sets are disjoint"], 2,
      ["Names differ by construction.", "Each set indeed has two.", "K appears on both sides."]],
  ], ["A study claims transfer to a new factory. Which unit must be held out?", ["Factory", "One camera per factory", "One shift"], 0,
    ["Keep all its cameras and shifts out of development.", "Other cameras expose factory context.", "Another shift can share the same factory."]]),
  "vision-synthetic": checks("vision-synthetic", [
    ["Which record makes a generated edit traceable?", ["Output size", "Parent ID and generation settings", "Folder color"], 1,
      ["Many edits share dimensions.", "These identify ancestry and the operation.", "This records no generation details."]],
    ["What does the reverse diffusion process learn to do?", ["Remove noise progressively", "Assign verified masks", "Choose a reserve split"], 0,
      ["Successive denoising steps produce samples.", "Mask correctness requires a separate check.", "Partitioning is an evaluation decision."]],
  ], [
    ["An edited image adds a crack outside its inherited mask. What comes first?", ["Reuse the label", "Move it to reserve", "Quarantine for relabeling"], 2,
      ["The old mask omits a possible defect.", "Moving cannot fix the annotation.", "Verify and redraw before use."]],
    ["All generated positives carry a border. Which test probes shortcut reliance?", ["Count generated images", "Compare the same scenes with and without the border", "Increase image width only"], 1,
      ["Volume says little about reliance.", "A paired change isolates the border.", "Resizing changes other features too."]],
  ], ["Where should results on 100 edits of one training parent appear?", ["Independent reserve report", "Separate stress report", "As 100 new recordings"], 1,
    ["They share development ancestry.", "Label the shared parent and report sensitivity separately.", "Edits do not create new captures."]]),
  "vision-capstone": checks("vision-capstone", [
    ["A rule catches seven of ten defective clips and flags two clean clips. Recall?", ["7/9", "7/12", "7/10"], 2,
      ["That is precision.", "Clean clips do not belong in the recall denominator.", "Seven detected among ten actual defects."]],
    ["Which event counts as a false alert?", ["A clean clip triggers", "A defect triggers", "A defect clears"], 0,
      ["A negative case was flagged.", "That is a true positive.", "That is a miss."]],
  ], [
    ["Among six clips, two defects both trigger and two clean clips trigger. With zero misses and at most one false alert required, decide.", ["Pass on recall", "Hold on false alerts", "Hold on misses"], 1,
      ["Both conditions must hold.", "Two exceeds the allowance of one.", "Neither defect was missed."]],
    ["Frames mark [0, 6] and [3, 7]. What does the persistent-pixel rule emit?", ["Two alerts", "One alert", "Clear"], 2,
      ["The decision unit is a clip.", "No location repeats.", "Their intersection is empty."]],
  ], ["A new cutoff was chosen after reading reserve errors. What can evaluate it independently?", ["Fresh untouched recordings", "The same reserve reordered", "Crops of the errors"], 0,
    ["Freeze the new cutoff before scoring them.", "Reordering preserves selection bias.", "Those parents influenced the cutoff."]]),
  "vision-adapt": checks("vision-adapt", [
    ["Which weights move in a head-only fit on frozen class vectors?", ["All attention weights", "Only the new classifier", "The patch projection only"], 1,
      ["Attention belongs to the frozen encoder.", "The head alone receives updates on cached inputs.", "The projection supplies the frozen features."]],
    ["How does plain gradient descent change a weight?", ["Add its gradient", "Subtract the loss", "Subtract learning rate times gradient"], 2,
      ["Adding follows increasing loss locally.", "Loss alone carries no directional information.", "The rate scales a step opposite the derivative."]],
  ], [
    ["A trainable encoder scalar starts at 0.4 with gradient −3 and rate 0.02. Where does it land?", ["0.46", "0.34", "0.4"], 0,
      ["Subtracting negative 0.06 increases the value.", "This adds the signed step instead of subtracting it.", "This would fit a frozen parameter."]],
    ["A lab trains the last block using only detached cached outputs of that same block. What restores a gradient path?", ["Double the batch", "Rerun the block on its inputs", "Rescale the saved outputs"], 1,
      ["More detached examples still lack a path.", "Run trainable operations inside the current computation graph.", "Scaling constants leaves the block disconnected."]],
  ], ["Which observation challenges a claim that all earlier blocks stayed frozen?", ["A head weight moved", "A validation score fell", "An earlier attention weight changed"], 2,
      ["The classifier was meant to train.", "The head alone can change predictions.", "Comparing saved copies directly tests the freeze."]]),
  "vision-detector": checks("vision-detector", [
    ["Which candidates train the offset bias under the exercise rule?", ["Only positives", "Only negatives", "All candidates"], 0,
      ["Each matched box gives a target displacement.", "Background supplies no reference center.", "Unmatched rows have their offset loss masked."]],
    ["How is a horizontal translation target signed?", ["Candidate minus reference center", "Absolute center difference", "Reference minus candidate center"], 2,
      ["This points away from the reference.", "Magnitude loses the distinction between left and right.", "Adding this displacement reaches the reference center."]],
  ], [
    ["The candidate spans [0, 6) and the reference spans [2, 8). They have identical vertical bounds and overlap by four units. With inclusive cutoff 0.5, what happens?", ["Background because of equality", "Positive with offset +2", "Positive with offset +4"], 1,
      ["Four over eight meets the inclusive threshold.", "Centers 3 and 5 differ by two to the right.", "Four measures overlap width rather than displacement."]],
    ["An empty tile has two presence scores 0.2 and 0.5. What summed squared loss remains with offsets masked?", ["0.29", "0.7", "0"], 0,
      ["Square each score against zero and sum 0.04 and 0.25.", "This adds unsquared scores.", "Background still trains presence."]],
  ], ["A positive offset prediction is 2 and target is 1. With half squared error and rate 0.25, what is the updated bias if it alone predicts the offset?", ["2.25", "1", "1.75"], 2,
      ["A positive gradient should lower the bias.", "That uses a unit step size.", "Subtract one quarter of the residual of one."]]),
  "vision-segment": checks("vision-segment", [
    ["How do pixel terms combine for a shared weight with mean loss?", ["Keep the largest error", "Average their weight gradients", "Use the positive pixel alone"], 1,
      ["That would discard supervision from the other pixels.", "Differentiating a mean averages all contributing derivatives.", "Background pixels train this classifier too."]],
    ["What turns a binary raw score into a probability here?", ["Sigmoid", "Hard cutoff", "Intersection over union"], 0,
      ["The sigmoid maps finite scores into the open unit interval.", "A threshold makes a discrete decision.", "Overlap compares two sets after prediction."]],
  ], [
    ["A negative pixel has feature −3 and probability 0.2. Its contribution before averaging is what?", ["0.2", "0.6", "−0.6"], 2,
      ["The residual still needs the feature factor.", "The feature carries a minus sign.", "Multiply the residual 0.2 by negative three."]],
    ["Targets mark indices 0 and 2. Probabilities are [0.7, 0.8, 0.9] with inclusive cutoff 0.8. What is IoU?", ["One half", "One third", "Two thirds"], 1,
      ["The false positive adds a third distinct pixel.", "Only index 2 matches and the union contains all three.", "Two pixels pass but only one is a target."]],
  ], ["A bias-free head sees x = 0 on a labeled positive. What happens to this pixel’s weight gradient?", ["It vanishes", "It equals −0.5", "It grows with the weight"], 0,
      ["Zero multiplies the residual for any weight.", "That is the logit derivative before multiplying by x.", "The score remains fixed at zero."]]),
  "vision-sample": checks("vision-sample", [
    ["Which draw is set to zero in the stated sampler?", ["The initial state", "The first reverse draw", "The final reverse draw"], 2,
      ["The initial state can begin as random noise.", "An earlier transition can inject noise.", "The final transition returns its mean."]],
    ["How is cumulative retention computed for two steps?", ["Multiply the two fractions", "Add the fractions", "Keep only the second fraction"], 0,
      ["Each step retains a fraction of the previous signal power.", "Adding can even exceed one.", "The input already reflects the first step."]],
  ], [
    ["A reverse mean is −0.2 and the noise scale is 0.4. With a nonfinal draw of 1.5, what state follows?", ["1.3", "0.4", "−0.8"], 1,
      ["That adds an unscaled draw.", "Add 0.6 to negative 0.2.", "This subtracts a positive perturbation."]],
    ["Two final inputs differ by 0.16. Both subtract the same correction and divide by 0.8. How far apart are their outputs?", ["0.128", "0", "0.2"], 2,
      ["The rule divides by the scale.", "Identical corrections preserve the input gap before division.", "The shared subtraction cancels and 0.16 divided by 0.8 is 0.2."]],
  ], ["Which comparison isolates the effect of an earlier draw in a scripted replay?", ["Change only that draw", "Change the schedule and seed", "Change the threshold only"], 0,
      ["Hold the start and predictions fixed for a controlled comparison.", "Both changes can alter the trajectory.", "This changes classification after sampling."]]),
  "vision-track": checks("vision-track", [
    ["Which measurement gives the image shift for a tile fixed in the scene?", ["Width of the defect", "Change in a fixed landmark’s image position", "Number of candidates"], 1,
      ["Width measures extent along the surface.", "The mark moves with the tile in image coordinates.", "Candidate count gives no direction or distance."]],
    ["Two candidates tie for best aligned IoU above cutoff. What follows under this rule?", ["Keep the first", "Assign both to one track", "Withhold assignment"], 2,
      ["List order gives no evidence about identity.", "This would turn one track into two unsupported matches.", "The rule requires a unique best candidate."]],
  ], [
    ["A mark moves from column 15 to 9. Where should interval [10, 14) project?", ["[4, 8)", "[16, 20)", "[4, 14)"], 0,
      ["Subtract six from both endpoints.", "The apparent shift is leftward.", "Moving one endpoint changes the box width."]],
    ["A projected interval [1, 7) competes with [3, 9) and [4, 10) at equal height and vertical position. With inclusive cutoff 0.5, which wins?", ["Neither", "The first", "The second"], 1,
      ["The first reaches the cutoff exactly.", "Four over eight beats three over nine.", "Three shared columns fall short of the cutoff."]],
  ], ["Two reliable stationary marks shift by +2 and −3 pixels. What should you question first?", ["The frame count", "The box color", "The common translation"], 2,
      ["Two frames suffice to measure conflicting shifts.", "Display color cannot reconcile opposing motion.", "A single translation predicts the same displacement at both marks."]]),
};

export const evidence: Record<string, ObjectiveEvidence[]> = {
  "vision-kernels": [{
    objective: "vision-kernels", recallItem: "vision-kernels-recall-1", transferItem: "vision-kernels-transfer-1",
    artifact: "Signed row trace.",
    criterion: "List the start indices, signed responses and one missed change at stride two.",
    project: { project: "vision-inspection", criterion: "features" },
  }],
  "vision-patches": [{
    objective: "vision-patches", recallItem: "vision-patches-recall-1", transferItem: "vision-patches-transfer-1",
    artifact: "Patch and score ledger.",
    criterion: "State the token convention and separate patch width from the number of positions.",
    project: { project: "vision-inspection", criterion: "features" },
  }],
  "vision-localize": [{
    objective: "vision-localize", recallItem: "vision-localize-recall-1", transferItem: "vision-localize-transfer-1",
    artifact: "Annotated overlap audit.",
    criterion: "Show the two intersections and unions and explain the differing scores.",
    project: { project: "vision-inspection", criterion: "localization" },
  }],
  "vision-splits": [{
    objective: "vision-splits", recallItem: "vision-splits-recall-1", transferItem: "vision-splits-transfer-1",
    artifact: "Recording split manifest.",
    criterion: "Assign every derivative to its parent and demonstrate a failed overlap assertion on a deliberately leaked example.",
    project: { project: "vision-inspection", criterion: "separation" },
  }],
  "vision-synthetic": [{
    objective: "vision-synthetic", recallItem: "vision-synthetic-recall-1", transferItem: "vision-synthetic-transfer-1",
    artifact: "Synthetic example log.",
    criterion: "Record ancestry, the label check and a rejection condition for an edited tile.",
    project: { project: "vision-inspection", criterion: "provenance" },
  }],
  "vision-capstone": [{
    objective: "vision-capstone", recallItem: "vision-capstone-recall-1", transferItem: "vision-capstone-transfer-1",
    artifact: "Trial decision note.",
    criterion: "Report the four counts, denominators, both limits and one next test with fresh recordings.",
    project: { project: "vision-inspection", criterion: "gate" },
  }],
  "vision-adapt": [{
    objective: "vision-adapt", recallItem: "vision-adapt-recall-1", transferItem: "vision-adapt-transfer-1",
    artifact: "Parameter change log.",
    criterion: "Show the head gradient, both learning rates and one parameter that must stay fixed.",
    project: { project: "vision-inspection", criterion: "features" },
  }],
  "vision-detector": [{
    objective: "vision-detector", recallItem: "vision-detector-recall-1", transferItem: "vision-detector-transfer-1",
    artifact: "Candidate assignment sheet.",
    criterion: "Record both overlaps, presence labels, active offsets and the signed bias change.",
    project: { project: "vision-inspection", criterion: "localization" },
  }],
  "vision-segment": [{
    objective: "vision-segment", recallItem: "vision-segment-recall-1", transferItem: "vision-segment-transfer-1",
    artifact: "Pixel gradient trace.",
    criterion: "Show each contribution, the averaged update and the mask at the declared cutoff.",
    project: { project: "vision-inspection", criterion: "localization" },
  }],
  "vision-sample": [{
    objective: "vision-sample", recallItem: "vision-sample-recall-1", transferItem: "vision-sample-transfer-1",
    artifact: "Sampler replay record.",
    criterion: "Log both means, both draws, the final threshold decision and a label check.",
    project: { project: "vision-inspection", criterion: "provenance" },
  }],
  "vision-track": [{
    objective: "vision-track", recallItem: "vision-track-recall-1", transferItem: "vision-track-transfer-1",
    artifact: "Two-frame association log.",
    criterion: "Show landmark motion, raw and aligned scores, the accepted match and an abstention case.",
    project: { project: "vision-inspection", criterion: "gate" },
  }],
};
