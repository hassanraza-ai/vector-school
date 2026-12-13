import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  nlp: {
    role: "Natural language processing engineers turn language into outputs people can use. A library search tool might need the exact words of a book title so it can look up the right record.",
    firstBuild: "Write “Find Blue Moon by Friday” on paper. Label the first title word B for beginning, the next I for inside and every other word O for outside. Write a loop that collects the title and returns its starting and ending character offsets.",
    dailyWork: "Inspect a missed title from the raw query through tokenization, model scores and final span selection. A recurrent network carries a hidden state from word to word. A bidirectional transformer can use words on both sides directly through attention. Check whether the application can wait for the full query.",
    evaluation: "Reserve queries containing unseen titles. Count an exact match only when both boundaries agree with the annotation. Report the fraction of proposed spans that match and the fraction of reference spans recovered. Break out single-word titles and queries without a title.",
    pitfalls: [
      "A word split into several pieces can turn into several titles if each piece inherits a beginning tag. Test reconstruction against the original string.",
      "Most words may lie outside titles. Predicting O everywhere can look good on word accuracy while recovering zero titles."
    ],
    exercise: {
      title: "Recover a title from conflicting word scores",
      setup: "A reader types “Blue Moon please”. In B, I, O order, Blue scores 0.45, 0.05, 0.50. Moon scores 0.12, 0.80, 0.08. Please scores 0.10, 0.20, 0.70. An I must follow B or I. B and O are always allowed. Multiply the three chosen scores to rank legal sequences. Adjacent titles are allowed.",
      tasks: [
        "Choose the largest score at each word independently. Identify the broken rule.",
        "Start over and pick the best legal tag at each word without revisiting earlier choices. Record the extracted text and product.",
        "Try each legal first tag. At each subsequent word keep the best product ending in each tag and remember its predecessor. Trace the highest final score back to the first word."
      ],
      result: "The best legal sequence B, I, O recovers “Blue Moon” with a score of 0.252. Greedy decoding returns only “Moon”.",
      explanation: "Independent choices give O, I, O. Greedy decoding commits to O and must then skip I, yielding O, B, O at 0.50 × 0.12 × 0.70 = 0.042. Keeping alternatives gives second-word scores of 0.06, 0.36 and 0.04 for B, I and O. Only B can lead into that second-word I. Final scores are 0.036, 0.072 and 0.252. Keeping one path per ending tag works because that tag alone determines the next legal moves.",
      extension: "Imagine the search box must commit to the first tag before Moon arrives. Propose a revision policy and measure how many displayed titles change as the query grows.",
      extensionAnswer: "Keep the scores fixed and lock the first tag O because 0.50 beats 0.45. Recompute the best legal suffix after each word. The display goes from empty to “Moon” (O, B at 0.06) and stays “Moon” (O, B, O at 0.042). Across two updates, one title appears and zero displayed titles change. Locking O prevents recovery of “Blue Moon” even when the full query arrives."
    },
    portfolio: [
      "Build a span decoder and a separate exhaustive checker. Generate short score tables with a fixed seed and require equal best scores for every length from one through six.",
      "Create a query replay tool. Feed ten saved queries one word at a time and print every revision. Require final spans to match a full-query run using the same model.",
      "Compare a recurrent tagger and a transformer on the same title split. Save model versions, training settings and the split file. Provide one command that reconstructs both exact-match reports from saved predictions."
    ]
  },
  vision: {
    role: "Computer vision engineers turn pixels into observations about a scene. At a recycling station, a camera might locate each crate in a frame, link detections across frames and count crates entering a sorting lane.",
    firstBuild: "Draw a vertical line at column 50 on graph paper. Move a paper square across it in six steps. Write down the center column after each step. Count a rightward crossing whenever the previous center was below 50 and the new one is at least 50.",
    dailyWork: "Replay clips around disputed counts. Overlay the detector’s boxes, the tracker’s identifiers and the instant each count fired. Check a few frames before the disagreement to see whether a crate disappeared behind another one or simply wobbled near the line.",
    evaluation: "Match each reported event to at most one unused reference for the same crate within a declared time window. Report extra counts, missed crossings and delay. Inspect clips with reversals and crowded lanes separately.",
    pitfalls: [
      "A tracker that reuses an old identifier can give a new crate the previous crate’s crossing history. Clear that history when a track expires.",
      "A camera shift moves every center at once. Include a stationary floor mark in the replay so a reviewer can spot the shift."
    ],
    exercise: {
      title: "Can the counter stop double counting without getting too slow?",
      setup: "Frames start at one. Center columns for crate A are 44, 49, 51, 49, 54, 57. B has 46, 51, 48, 46, 43. C has 56, 51, 48, 45, 54. A reviewer confirms rightward entries for A at frame 3 and C at frame 5 only. Allow one frame early or late. Compare the single line at 50 with a counter that arms at 47 or below, counts at 53 or above when armed, then disarms. Each crate starts disarmed. The station requires both events on time and no extras.",
      tasks: [
        "List every rightward crossing of the single line by crate and frame. Match events against the reviewer’s list.",
        "Track the armed state for each crate separately. Record each count and its delay from the corresponding entry.",
        "Score a late unmatched count as an extra and its unmatched reference as a miss. Decide whether either design meets the station’s rule."
      ],
      result: "Neither passes. The single line produces two extras. The wider band counts two entries in total but misses A’s deadline.",
      explanation: "The single line counts A at frames 3 and 5, B at 2 and C at 5. A’s second count and B’s brief excursion are extras. With the band, A arms at 1 and counts at 5, two frames late. B arms but never reaches 53. C arms at 4 and counts at 5. Only C matches, leaving one extra and one miss. The correct total hides the timing failure.",
      extension: "Save the first crossing time while waiting for confirmation at 53. Explain why this could improve an archived report while leaving a live display just as late.",
      extensionAnswer: "While armed, save the first rightward crossing of 50. Keep it through a wobble above 47 and discard it on a return to 47 or below. A crosses at frame 3, dips to 49 and confirms at 5. B never confirms. C crosses and confirms at 5. The archive records A at 3 and C at 5, both exact. The live display announces both at 5, so A still misses its frame 4 deadline by one frame."
    },
    portfolio: [
      "Generate a short animation of moving rectangles from saved coordinates. Export the frames and reference tracks. Regenerate with the same seed and check every center against the source coordinates.",
      "Add a tracker and deliberately hide one rectangle for two frames. Replay with and without the gap. Export an overlay that identifies every track break and reconciles counts with the event log.",
      "Build a timing test that replays the saved clips at two frame rates. Use timestamps in seconds, document the sampling rule and publish a command that lists every missed or duplicate entry at each rate."
    ]
  }
};
