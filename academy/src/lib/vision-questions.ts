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
};
