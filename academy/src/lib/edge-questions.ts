import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const quant = "edge-quantize";
const prune = "edge-prune";
const bench = "edge-benchmark";

export const bank = {
  [quant]: checks(quant, [
    ["How do you reconstruct a symmetric weight with zero point zero?", ["Divide its code by scale", "Multiply its code by scale", "Add scale to its code"], 1,
      ["Division is used during encoding.", "Scale gives the value per code step.", "Addition would move zero away from zero."]],
    ["What happens to the positive endpoint when scale halves at fixed code limits?", ["It halves", "It doubles", "It stays fixed"], 0,
      ["The endpoint is 127 times scale.", "The number of steps per unit doubles.", "Only the code limit stays fixed."]],
  ], [
    ["With scale 0.25, weight 0.62 and input 1, how does the decision at an inclusive 0.6 threshold change?", ["Fails to passes", "Passes both times", "Passes to fails"], 2,
      ["The original score exceeds 0.6.", "Code 2 gives only 0.5.", "The quotient 2.48 rounds down to 2."]],
    ["Clamp to ±127 at scale 0.01. Which weights collapse to the same code?", ["1.3 and 1.5", "1.2 and 1.3", "−1.5 and 1.5"], 0,
      ["Both exceed the positive endpoint.", "The first maps to 120.", "Clipping preserves the sign here."]],
  ], ["At scale 0.5 which code represents 1.75 with ties to even?", ["3", "4", "2"], 1,
    ["Three is the odd neighbor.", "The quotient is halfway between three and four.", "Two would reconstruct only one."]]),
  [prune]: checks(prune, [
    ["What does a pair in the sparse layout record?", ["Index and signed code", "Length and count", "Scale and threshold"], 0,
      ["These recover location and value.", "These form the header.", "These describe conversion and routing."]],
    ["What happens to the byte count if half the weights become zero in a dense int8 array?", ["It halves", "It doubles", "It stays fixed"], 2,
      ["Zeros still occupy slots.", "Dense storage adds no indices.", "Each slot still costs one byte."]],
  ], [
    ["A 12-slot int8 vector keeps pairs (2, −3) and (9, 5). With two header bytes and two bytes per pair, what are cost and decoded slot 2 using zero-based indices?", ["4 bytes and −3", "6 bytes and −3", "6 bytes and 5"], 1,
      ["Include both header bytes.", "Two pairs cost four bytes before the header. Slot 2 receives −3.", "Five belongs at slot 9."]],
    ["A removed code −2 has scale 0.25 and input −6. How does the score change?", ["Falls by 3", "Rises by 3", "Falls by 12"], 0,
      ["The removed product was positive three.", "The two negative factors cancel.", "Apply scale to the raw product."]],
  ], ["What would show whether sparse decoding changes predictions?", ["Count the zeros", "Read the file size", "Compare matched outputs before and after decoding"], 2,
    ["Counts omit positions.", "An index error can leave length intact.", "Identical inputs isolate the representation change."]]),
  [bench]: checks(bench, [
    ["When does a build qualify under simultaneous gates?", ["When it wins on speed", "When every limit is satisfied", "When it clears most limits"], 1,
      ["Memory can still overflow.", "Each constraint is required.", "One failure blocks qualification."]],
    ["Which timing interval captures the complete routing decision?", ["Readings ready through bin selection", "Only the dot product", "Startup through model load"], 0,
      ["This includes preprocessing and routing.", "Other work adds delay.", "This measures initialization."]],
  ], [
    ["A build clears flash and timing. It scores 18/20 against a 90% floor. Of 20 KiB RAM, 4 are reserved, 13 used by the arena and 4 by concurrent buffers. What blocks it?", ["Accuracy", "Nothing", "RAM"], 2,
      ["The score meets the floor.", "Total demand exceeds capacity.", "Application demand is 17 KiB with only 16 available."]],
    ["Nine calls take 4 ms and one takes 10 ms. Which 4 ms limits pass using nearest rank?", ["Both p90 and maximum", "Only p90", "Neither"], 1,
      ["One call reaches 10 ms.", "Rank nine meets the limit but rank ten exceeds it.", "The ninth observation is still 4 ms."]],
  ], ["Which finding needs a physical trial beyond a synthetic replay?", ["Measured board latency", "Number of replay labels", "Toy payload length"], 0,
    ["Hardware timing depends on the actual implementation.", "Count the supplied labels.", "Use the supplied layout."]]),
};

function outcome(id: string, artifact: string, criterion: string, key: string) {
  return [{
    objective: id + "-audit", recallItem: id + "-recall-1", transferItem: id + "-transfer-1",
    artifact, criterion, project: { project: "edge-sorter", criterion: key },
  }];
}

export const evidence = {
  [quant]: outcome(quant, "Tile D prediction trace.", "Show the rounded codes and both scores against the inclusive threshold.", "conversion"),
  [prune]: outcome(prune, "A payload ledger and decoder test.", "Include header and index costs and check every decoded slot against the pruned vector.", "storage"),
  [bench]: outcome(bench, "A firmware decision table.", "Apply all four gates per build and reconsider the decision under a hard deadline.", "gates"),
};

export const writing = [
  {
    id: "write-edge-range", lesson: quant,
    prompt: "A weight of 1.5 sees input 1 and an inclusive threshold of 1.4. Compare scales 0.01 and 0.02 with symmetric limits ±127. Explain what the finer grid loses.",
    example: "The finer grid clips code 150 to 127, reconstructing 1.27 and failing. The coarser grid stores 75 and recovers 1.5, retaining the original pass. Smaller steps shrink the reachable range at fixed code limits.",
    criteria: ["I showed both stored codes.", "I compared reconstructed scores with the threshold.", "I explained why resolution and range trade off."],
  },
  {
    id: "write-edge-index", lesson: prune,
    prompt: "A six-slot int8 vector stores one pair (4, −7) and a two-byte header. A decoder writes −7 into slot 3 using zero-based numbering. Price the format and design a test that catches this bug even though the sum is unchanged.",
    example: "One two-byte pair plus the header costs four bytes, saving two. Compare the decoded vector with [0, 0, 0, 0, −7, 0] slot by slot. Both sums equal −7 but slots 3 and 4 differ.",
    criteria: ["I included metadata.", "I gave the expected slot values.", "I explained why a sum check misses the error."],
  },
  {
    id: "write-edge-trial", lesson: bench,
    prompt: "A simulated run has nineteen 3 ms calls and one 12 ms call. Compare a 5 ms p90 gate with a hard 5 ms deadline and propose a board check.",
    example: "Rank 18 is 3 ms, passing p90. The 12 ms maximum breaches the deadline. Replay matched inputs on a fixed board and clock, timing readings through routing over repeated runs. Record cold starts separately before drawing hardware conclusions.",
    criteria: ["I located the percentile rank.", "I checked the worst call separately.", "I specified a controlled physical measurement."],
  },
];

export const assessments = {
  "edge-inference": checkModule("edge-inference", [
    [quant, "Code reconstruction", 1,
      ["What does code −6 represent at scale 0.125 and zero point zero?", 0, [
        ["−0.75", "Six negative eighths give this weight."], ["−48", "Division reverses the conversion."], ["0.75", "Keep the sign."],
      ]],
      ["Which weight does code 9 recover at scale 0.25 with zero point zero?", 2, [
        ["36", "Multiply by the step size."], ["2", "All nine steps contribute."], ["2.25", "Nine quarters give 2.25."],
      ]]],
    [quant, "Threshold conversion", 2,
      ["At unit input scale and weight scale 0.25, what is the smallest integer accumulator meeting 0.8?", 1, [
        ["3", "That reconstructs 0.75."], ["4", "Round 3.2 upward to meet the floor."], ["5", "Four already reaches 1."],
      ]],
      ["At unit input scale and weight scale 0.125, which minimum accumulator reaches an inclusive 0.75?", 0, [
        ["6", "Six eighths meet the threshold exactly."], ["7", "Equality qualifies."], ["5", "Five eighths fall short."],
      ]]],
    [prune, "Sparse overhead", 2,
      ["A 20-byte dense vector uses a two-byte header and two-byte pairs when sparse. How many pairs tie dense storage?", 2, [
        ["10", "Include the header."], ["8", "This saves two bytes."], ["9", "Eighteen pair bytes leave two for metadata."],
      ]],
      ["A 14-byte vector keeps seven two-byte pairs plus two header bytes. What changes?", 1, [
        ["Saves seven bytes", "The indices consume the apparent savings."], ["Costs two more bytes", "The pairs alone tie dense size."], ["Breaks even", "The header adds overhead."],
      ]]],
    [bench, "Peak memory", 2,
      ["An arena of 10 KiB contains 6 KiB of tensors. Concurrent external buffers use 3 KiB. What is the combined reservation?", 0, [
        ["13 KiB", "Add only buffers outside the arena."], ["19 KiB", "This counts tensors twice."], ["9 KiB", "Unused reserved space remains committed."],
      ]],
      ["From 32 KiB RAM reserve 8 for the system and 15 for an arena. How much remains for stack and buffers?", 2, [
        ["17 KiB", "Subtract the system allocation too."], ["24 KiB", "The arena still needs space."], ["9 KiB", "The two reservations consume 23 KiB."],
      ]]],
    [bench, "Tail timing", 3,
      ["Which one-based sorted rank gives nearest-rank p90 over 12 calls?", 1, [
        ["10", "Round 10.8 upward."], ["11", "The eleventh covers at least 90%."], ["12", "This selects the maximum."],
      ]],
      ["Among 30 calls, 27 take 2 ms and three take 9 ms. What is nearest-rank p90?", 0, [
        ["2 ms", "Rank 27 is the last fast observation."], ["9 ms", "The slow group begins at rank 28."], ["2.7 ms", "This is the mean."],
      ]]],
  ], [
    ["Both builds fit memory. Require 95% correct and p90 at most 6 ms. A has 19/20 correct and nine 6 ms calls plus one 8 ms call. B has 18/20 correct and ten 4 ms calls. Which qualifies?", 1, [
      ["B alone", "B misses the quality floor."], ["A alone", "A meets both boundaries at equality."], ["Neither", "A’s maximum exceeds six but its ninth call in sorted order meets the target."],
    ]],
    ["A sparse export frees 4 KiB flash but needs a second 3 KiB RAM buffer during decoding. Only 2 KiB RAM was free. Quality and timing pass. What should the team do?", 2, [
      ["Proceed with 3 KiB net spare", "Flash savings cannot fund a RAM buffer."], ["Drop the quality check", "This frees no device memory."], ["Hold and retest a lower-memory decoder", "The concurrent peak exceeds RAM by 1 KiB."],
    ]],
  ]),
};
