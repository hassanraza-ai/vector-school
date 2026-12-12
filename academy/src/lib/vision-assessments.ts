import { assessModule } from "./path-assessments.ts";

const kernel = "vision-kernels";
const patch = "vision-patches";
const overlap = "vision-localize";

const features = assessModule("vision-features", [
  [kernel, "Edge direction", 1, ["Which pair gives the largest positive right-minus-left response?", 2, [
    ["[9, 2]", "A fall gives a negative response."], ["[9, 9]", "Equal neighbors cancel."], ["[2, 6]", "The brightness rises by four."],
  ]]],
  [kernel, "Window bounds", 1, ["Where can a width-three filter start on a five-value row with unit stride and no padding? Count from zero.", 0, [
    ["0, 1, 2", "The last window ends at index four."], ["0, 1, 2, 3", "Start three needs index five."], ["0, 3", "This skips overlapping windows and includes a partial one."],
  ]]],
  [kernel, "Signed responses", 2, ["Slide [1, −1] without flipping across [4, 7, 2] at unit stride without padding. What results?", 1, [
    ["[3, −5]", "This reverses the weights."], ["[−3, 5]", "Compute four minus seven and seven minus two."], ["[3, 5]", "Taking absolute values erases direction."],
  ]]],
  [kernel, "Sampling", 3, ["A width-two difference filter sees only zeros at stride two from index zero. Which row still contains a change? Use no padding.", 2, [
    ["[1, 4, 4, 1]", "Both sampled pairs change."], ["[4, 4, 4, 4]", "This row has no change anywhere."], ["[1, 1, 4, 4]", "The rise lies between sampled pairs."],
  ]]],
  [patch, "Embedding inputs", 1, ["What provides an explicit location cue for otherwise identical patch embeddings?", 1, [
    ["More color channels", "Channels describe pixel content."], ["Position embeddings", "They encode each patch’s place in the sequence."], ["A shared projection alone", "Identical inputs get identical outputs under the same projection."],
  ]]],
  [patch, "Flattening", 2, ["A 6 × 6 patch has four channels. How many scalar inputs enter its projection?", 0, [
    ["144", "Each of 36 pixels supplies four values."], ["36", "This counts spatial sites only."], ["48", "Multiply the two sides before counting channels."],
  ]]],
  [patch, "Score counts", 2, ["A 12 × 20 image uses disjoint 4 × 4 patches. How many dense scores per head with no special tokens?", 2, [
    ["15", "This counts queries alone."], ["210", "Each query also scores itself."], ["225", "Three rows of five give fifteen queries and fifteen keys."],
  ]]],
  [patch, "Budget changes", 3, ["A model goes from eight to twelve patches and keeps one class token. How many additional dense scores per head?", 1, [
    ["80", "This omits the class token in both runs."], ["88", "Subtract nine squared from thirteen squared."], ["16", "New patches interact with old positions too."],
  ]]],
  [overlap, "Output choice", 1, ["A repair head must skip intact pixels inside a scratch’s rectangle. Which output directly specifies the repair sites?", 0, [
    ["Defect mask", "It specifies membership at each pixel."], ["Tight box", "Intact sites can lie inside it."], ["Image confidence", "A single score gives no location."],
  ]]],
  [overlap, "Mask union", 2, ["Two masks cover seven and nine cells with five in common. What is their IoU?", 1, [
    ["5/16", "The sum counts shared cells twice."], ["5/11", "Remove five duplicates from sixteen for the union."], ["5/9", "Two cells in the smaller mask lie outside the larger."],
  ]]],
  [overlap, "Box boundaries", 2, ["Half-open boxes (1, 2, 4, 6) and (4, 2, 7, 6) share what area?", 2, [
    ["4", "The first box excludes column four."], ["12", "That is the area of each box."], ["0", "The shared width is zero."],
  ]]],
  [overlap, "Matching", 3, ["Three predictions qualify only for reference X. A fourth qualifies only for Y. Under one-to-one matching, how many predictions remain unmatched after maximizing matches?", 0, [
    ["Two", "One match per reference leaves two extra predictions for X."], ["None", "Passing the cutoff does not let X count three times."], ["Three", "The prediction for Y can match independently."],
  ]]],
], [
  [kernel, "Weighted differences", 2,
    ["Apply [−2, 2] to [6, 4] without reversal or bias. What is the response?", 1, [
      ["−2", "The weights double the difference."], ["−4", "Add negative twelve and eight."], ["4", "The left weight is negative."],
    ]],
    ["Apply [2, −2] to [5, 1] without reversal or bias. What is the response?", 2, [
      ["−8", "This swaps the coefficients."], ["4", "Each coefficient has magnitude two."], ["8", "Ten minus two gives eight."],
    ]]],
  [kernel, "Stride coverage", 2,
    ["A width-three kernel starts at zero on eight pixels. How many full windows fit at stride two?", 0, [
      ["Three", "Starts zero, two and four fit."], ["Four", "Start six needs a ninth pixel."], ["Six", "That uses unit stride."],
    ]],
    ["A width-two kernel starts at zero on eleven pixels. How many full windows fit at stride three?", 1, [
      ["Three", "Start nine still includes two pixels."], ["Four", "Starts zero, three, six and nine fit."], ["Ten", "That advances one pixel per step."],
    ]]],
  [patch, "Channel count", 1,
    ["A fixed patch grid changes from grayscale to RGB. What triples before projection?", 2, [
      ["Patch count", "The spatial grid stays fixed."], ["Scores per dense head", "Sequence length stays fixed."], ["Values per patch", "Each pixel now has three components."],
    ]],
    ["Keep the grid fixed and drop the alpha channel from RGBA. What stays constant?", 0, [
      ["Patch positions", "The spatial tiling is unchanged."], ["Raw patch width in scalars", "Each pixel loses a component."], ["Total scalar input count", "The image now contains three values per pixel instead of four."],
    ]]],
  [patch, "Dense score budget", 3,
    ["Tile 18 × 24 with disjoint side-six patches and add one class token. How many dense scores across two heads?", 1, [
      ["288", "This excludes the extra token."], ["338", "Two heads each score thirteen squared pairs."], ["169", "That covers one head."],
    ]],
    ["Tile 20 × 20 with disjoint side-five patches and add one class token. How many dense scores across three heads?", 0, [
      ["867", "Three heads each score seventeen squared pairs."], ["768", "Sixteen squared per head omits the class token."], ["289", "All three heads need scores."],
    ]]],
  [overlap, "Box IoU", 2,
    ["What is the IoU of half-open boxes (0, 0, 4, 3) and (2, 0, 6, 3)?", 2, [
      ["1/2", "Six is half of one box, but the union is larger."], ["1/4", "Subtract the intersection once from the summed area."], ["1/3", "Shared area is six and union area is eighteen."],
    ]],
    ["What is the IoU of half-open boxes (0, 0, 5, 2) and (1, 0, 6, 2)?", 1, [
      ["4/5", "That divides by one box’s area."], ["2/3", "Eight shared units divided by twelve gives two thirds."], ["2/5", "The summed area double counts eight units."],
    ]]],
], [
  ["A defect occupies the four corners of a 4 × 4 grid. A prediction fills the grid. Both tight boxes and masks need IoU ≥ 0.6. Which checks pass?", 0, [
    ["Box only", "The boxes coincide while four of sixteen pixels overlap."], ["Both", "The filled mask includes twelve intact pixels."], ["Neither", "The corners force the reference box to span the grid."],
  ]],
  ["A defect fills the outer ring of a 3 × 3 grid. A prediction fills all nine cells. Require box IoU ≥ 0.95 and mask IoU ≥ 0.85. Which checks pass?", 2, [
    ["Mask only", "Both boxes span all three rows and columns."], ["Box only", "Eight ninths exceeds the mask cutoff."], ["Both", "Box IoU is one and mask IoU is about 0.889."],
  ]],
]);

const split = "vision-splits";
const edit = "vision-synthetic";
const gate = "vision-capstone";

const evaluation = assessModule("vision-evaluation", [
  [split, "Grouping unit", 1, ["A camera exports overlapping five-second segments from each recording. Which key keeps shared footage together?", 1, [
    ["Segment start time", "Overlapping segments can start at different times."], ["Source recording ID", "All segments of a recording inherit this key."], ["Export filename", "Each export can get a distinct name."],
  ]]],
  [split, "Manifest audit", 2, ["Development contains sources P, R, S and reserve contains Q, S, T. Which set should the overlap alarm report?", 0, [
    ["S", "Only S occurs in both lists."], ["P and R", "Both occur only in development."], ["Q and T", "These are unique to reserve."],
  ]]],
  [split, "Claim scope", 2, ["A trial holds out recordings from the same installed camera. What does this design most directly test?", 2, [
    ["Transfer to another lens", "The lens never varies."], ["Robustness to a new factory", "The trial samples only one installation."], ["New recordings at that installation", "Recordings are the held-out unit."],
  ]]],
  [split, "Hidden ancestry", 3, ["Two recording IDs turn out to be exports of the same raw session. How should a new-session trial handle them before training?", 1, [
    ["Alternate frames between splits", "This keeps nearby views on both sides."], ["Assign both to one session group", "The raw session links the two exports."], ["Remove matching filenames only", "Re-encoding can change names while preserving content."],
  ]]],
  [edit, "Generation", 1, ["What task does the reverse process in a denoising diffusion model learn?", 2, [
    ["Certifying mask boundaries", "Boundary correctness requires separate evidence."], ["Assigning recording IDs", "Lineage comes from a manifest."], ["Removing noise in stages", "It learns to reverse progressive corruption."],
  ]]],
  [edit, "Reproducibility", 2, ["Two generated variants share a seed and prompt but use different checkpoints. Which field distinguishes the generating weights?", 0, [
    ["Model revision", "A revision identifies the checkpoint used."], ["Parent split", "Both may share a development parent."], ["Reviewer ID", "Review happens after generation."],
  ]]],
  [edit, "Mask geometry", 2, ["A crop starts at original column three and retains a defect at column seven. What is its zero-based local column?", 1, [
    ["Seven", "The crop changes the origin."], ["Four", "Subtract the starting column from seven."], ["Ten", "Adding the offset maps local to original coordinates."],
  ]]],
  [edit, "Label audit", 3, ["A generated surface has two faint streaks where the requested mask marks one. Reviewers disagree about the second. What should happen before supervised use?", 0, [
    ["Quarantine pending adjudication", "Resolve the uncertain boundary before treating it as truth."], ["Keep the requested mask", "The requested shape may differ from the output."], ["Label both as defects immediately", "The extra streak may be an artifact."],
  ]]],
  [gate, "Counting outcomes", 1, ["A scratched tile produces no clip alert. Which count rises?", 2, [
    ["True negatives", "The reference is positive."], ["False positives", "There was no alert."], ["False negatives", "A real defect went undetected."],
  ]]],
  [gate, "Persistence", 2, ["Frames mark sites {2, 4, 7} and {1, 4, 7}. How many sites support persistence?", 0, [
    ["Two", "Four and seven occur twice."], ["Three", "Each frame has three sites but one changes."], ["Four", "Four counts distinct sites across either frame."],
  ]]],
  [gate, "Precision", 2, ["Of fifteen alerts, three are false. Two other defects were missed. What is precision?", 1, [
    ["12/14", "That measures recall among actual defects."], ["12/15", "Twelve true alerts out of fifteen alerts."], ["3/15", "That gives the share of false alerts."],
  ]]],
  [gate, "Alignment", 3, ["A one-pixel scratch shifts right one site between frames. Both frames detect it perfectly and nothing else. Why does exact persistence fail?", 2, [
    ["The cutoff rejected the scratch", "Both detections succeeded."], ["The reference became negative", "Motion does not remove the defect."], ["No coordinate repeats", "The rule requires alignment across frames."],
  ]]],
], [
  [split, "Split integrity", 2,
    ["A development montage combines clips D and E. E is reserved and training has not started. How can the team retain E as untouched test footage?", 0, [
      ["Exclude the montage from development", "This removes E’s contribution before fitting."], ["Give the montage a fresh ID", "Renaming leaves E visible."], ["Downsample the montage", "Lower resolution can retain E’s geometry."],
    ]],
    ["A development cache contains thumbnails from every recording. How should it be prepared before fitting on a grouped split?", 2, [
      ["Strip metadata", "The images still contain reserve content."], ["Sort by capture time", "Ordering leaves every thumbnail in place."], ["Rebuild from allowed development parents", "An explicit parent list excludes reserved sources."],
    ]]],
  [split, "Independent evaluation", 2,
    ["An analyst reviews reserve misses to choose a new persistence rule. What role has that reserve now played?", 1, [
      ["Independent test of the revision", "Its misses informed the revision."], ["Development evidence", "The examples influenced a design choice."], ["Unseen deployment sample", "The analyst already examined its outcomes."],
    ]],
    ["A team compares five crop sizes on its final batch and publishes the best score. Why may that score be optimistic?", 0, [
      ["Selection favored the batch’s quirks", "The reported batch also determined the winner."], ["Five crops guarantee leakage across recordings", "Trying settings need not share recordings across splits."], ["Smaller crops always improve recall", "Cropping may remove defects."],
    ]]],
  [edit, "Annotation alignment", 2,
    ["Mirror a six-column image horizontally. Where should a mark in zero-based column one move?", 2, [
      ["One", "The mark moves with the image."], ["Five", "Five mirrors column zero."], ["Four", "Subtract one from the last index, five."],
    ]],
    ["A synthetic translation moves all pixels down two rows without clipping. Where does a mark in row three belong?", 1, [
      ["Row one", "That would move it upward."], ["Row five", "Add the same two-row offset to the mask."], ["Row three", "Keeping the old mask misaligns the label."],
    ]]],
  [edit, "Evidence source", 1,
    ["Which result belongs in a synthetic stress report?", 0, [
      ["Misses on deliberately dimmed copies", "These cases measure an imposed contrast change."], ["Misses on untouched night clips", "These are observed low-light examples."], ["Alerts on unedited daytime recordings", "Those outcomes come from real captures."],
    ]],
    ["Which examples can directly estimate observed performance on independently sampled real recordings?", 2, [
      ["Generated rare defects", "Their frequency reflects the generation plan."], ["Rotations of training images", "They share content with development."], ["Untouched recordings drawn from the target operation", "These represent the intended setting without synthetic edits."],
    ]]],
  [gate, "Clip metrics", 3,
    ["Ten clips contain defects. Eight trigger, along with four clean clips. What are precision and recall, in that order?", 1, [
      ["8/10 and 8/12", "The denominators are reversed."], ["8/12 and 8/10", "There are twelve alerts and ten actual positives."], ["8/14 and 8/10", "Misses are absent from the alert denominator."],
    ]],
    ["Nine clips trigger, including two clean ones. Three defects go undetected. What are precision and recall, in that order?", 2, [
      ["7/10 and 7/9", "Precision uses the nine alerts first."], ["7/9 and 7/12", "False alerts do not enter the actual defect count."], ["7/9 and 7/10", "Seven true alerts plus three misses make ten defects."],
    ]]],
], [
  ["A frozen trial requires recall ≥ 0.8 and at most two false alerts. Defects occur in A through E. Alerts fire on A, B, D, E, F and G. Decide.", 1, [
    ["Hold for recall", "Four of five meets the inclusive cutoff."], ["Pass this trial", "Recall equals 0.8 and F and G use the two allowed false alerts."], ["Hold for false alerts", "Only F and G are clean alerts."],
  ]],
  ["A frozen trial requires recall ≥ 0.8 and at most two false alerts. Defects occur in A through F. Alerts fire on B, C, D, F and H. Decide.", 0, [
    ["Hold for recall", "Missing A and E leaves four of six detected."], ["Pass this trial", "Four of five is precision, while recall falls below 0.8."], ["Hold for false alerts", "H is the only clean alert."],
  ]],
]);

export const diagnostic = [features.diagnostic, evaluation.diagnostic];
export const assessments = {
  "vision-features": features.assessment,
  "vision-evaluation": evaluation.assessment,
};

export const writing = [
  {
    id: "write-vision-budget", lesson: patch,
    prompt: "A 24 × 24 crop uses disjoint patches and one class token. Compare side six with side four under a limit of 500 dense scores per head. Recommend a setting and explain one limitation of the comparison.",
    example: "Side six gives 16 patches and 17² = 289 scores. Side four gives 36 patches and 37² = 1,369 scores. Only side six fits. Test thin scratches separately because the score count cannot establish whether the coarser grid preserves enough detail.",
    criteria: ["I counted the class token in both sequences.", "I squared both lengths and compared the results with 500.", "I explained what the budget leaves untested."],
  },
  {
    id: "write-vision-lineage", lesson: split,
    prompt: "A crop named tile-42 comes from recording M. A contrast edit of that crop appears in development while M is reserved. Describe a manifest repair before fitting and a test that would catch a recurrence.",
    example: "Link the edit to tile-42 and trace both to M. Exclude all M derivatives from development and score only untouched reserve footage. Assert that the development and reserve recording sets are disjoint, then inject the edit into a test copy of development and expect the assertion to fail.",
    criteria: ["I traced both derivatives to M.", "I protected M from development use.", "I described an overlap test and a deliberate failure case."],
  },
  {
    id: "write-vision-motion", lesson: gate,
    prompt: "In a defective clip with two rows of five pixels numbered in row-major order from zero, the frames mark {3, 8} and {4, 9}. Explain the exact persistence decision, propose a motion-aware alternative and describe how to test its cost.",
    example: "No coordinate repeats, so the clip clears and counts as a miss. On development clips, try allowing a one-column displacement within the same row. This could also match nearby reflections. Freeze the rule and compare recall and clean-clip false alerts on fresh recordings.",
    criteria: ["I used the empty intersection to classify the outcome.", "I defined a concrete allowance for motion.", "I described a held-out comparison that measures misses and false alarms."],
  },
];
