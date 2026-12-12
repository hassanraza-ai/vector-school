import type { ObjectiveEvidence } from "./objective-evidence.ts";
import { checks } from "./question-bank.ts";

export const bank = {
  "research-claim": checks("research-claim", [
    ["What refutes strictly lower loss for every start?", ["One tie", "One win", "A smaller mean"], 0,
      ["Equality violates strictness.", "Other starts remain untested.", "An average can conceal a loss."]],
    ["Which endpoint was specified?", ["Elapsed seconds", "Final loss after three updates", "Best loss across all steps"], 1,
      ["The protocol has no timer.", "Both arms get the same update budget.", "Selecting a minimum changes the metric."]],
  ], [
    ["A compressor claims fewer bytes on every file. Which finding refutes it?", ["Lower median", "One missing file", "Equal bytes on a valid file"], 2,
      ["The median hides individual outcomes.", "An omitted comparison leaves evidence incomplete.", "Equality breaks the strict claim."]],
    ["A paper motivates a layer with smoother gradients. Which test directly addresses a new claim about latency?", ["Timed matched inference", "Plot gradient norms", "Count training epochs"], 0,
      ["Fix hardware, workload and timing protocol.", "This probes the motivation.", "Epochs measure training passes."]],
  ], ["Which wording identifies a falsifier?", ["Usually helps", "Lower error on each named case", "Looks promising"], 1,
    ["Specify how often.", "One equal or higher error suffices.", "No observation is ruled out."]]),
  "research-dynamics": checks("research-dynamics", [
    ["For curvature 8, which rate gives convergence from a nonzero start?", ["1/4", "1/2", "1/8"], 2,
      ["This gives a multiplier of −1.", "The magnitude is three.", "The first update reaches zero."]],
    ["What is the signed multiplier at curvature 4 and rate 3/8?", ["−0.5", "0.5", "1.5"], 0,
      ["Subtract 1.5 from one.", "That drops the sign.", "That is the product before subtraction."]],
  ], [
    ["A coordinate error follows e_next = −0.8e. What happens to squared error each step?", ["Multiplied by −0.8", "Multiplied by 0.64", "Multiplied by 1.6"], 1,
      ["Squared error stays nonnegative.", "Square the signed factor.", "Doubling the magnitude misses the square."]],
    ["Two axes have curvatures 2 and 10. Which common rate contracts both?", ["0.3", "0.2", "0.1"], 2,
      ["The stiff axis doubles in magnitude.", "The stiff axis just flips.", "The factors are 0.8 and zero."]],
  ], ["Why exclude a zero start from a loss ratio?", ["Undefined denominator", "Negative curvature", "Overflow"], 0,
    ["Initial loss is zero.", "Curvature is fixed independently.", "All states remain zero."]]),
  "research-protocol": checks("research-protocol", [
    ["Which key joins the two arms?", ["Rate and start", "Curvature and start", "Final loss"], 1,
      ["Rate varies between arms.", "These inputs must match.", "The outcome depends on treatment."]],
    ["How many runs fill nine complete pairs?", ["9", "27", "18"], 2,
      ["That counts pairs.", "There are two arms per pair.", "Two runs per key."]],
  ], [
    ["A decoding test varies temperature. What should both arms share?", ["Prompts and token budget", "Only final text length", "Different model checkpoints"], 0,
      ["This isolates the setting under study with a fixed model.", "The inputs could differ.", "The model becomes a second change."]],
    ["A benchmark duplicates one scene and skips another. Which audit detects it?", ["Count records", "Compare expected scene keys", "Average runtimes"], 1,
      ["The count can still match.", "The missing key is visible.", "A mean hides coverage."]],
  ], ["A primary run crashes. What comes first?", ["Delete the pair", "Declare a loss", "Log and investigate"], 2,
    ["That changes the grid.", "No endpoint was measured.", "Resolve incomplete evidence before scoring."]]),
  "research-replay": checks("research-replay", [
    ["What exposes a sign flip hidden by identical losses?", ["A signed state trace", "The final loss ratio", "The number of runs"], 0,
      ["Compare each state to its predicted sign and value.", "Squaring loses the sign.", "Counts describe coverage."]],
    ["From −2 at curvature 2 with rate 1/8, what is the first state?", ["−2.5", "−1.5", "−0.5"], 1,
      ["This adds the gradient term.", "Subtract −0.5 from −2.", "That is the candidate state."]],
  ], [
    ["Two simulations agree on energy but disagree on velocity at step 7. What should you compare?", ["File lengths", "Mean energy", "First differing signed velocity and its inputs"], 2,
      ["Equal sizes can hide different values.", "Energy may hide direction.", "This localizes the update discrepancy."]],
    ["Two implementations differ by rounding. How should replay be judged?", ["Predeclared absolute and relative tolerances", "Raise tolerance until accepted", "Compare plot colors"], 0,
      ["Use justified limits across scales.", "This tailors acceptance to the result.", "Colors can mask large errors."]],
  ], ["What can repeated identical output still contain?", ["New independent samples", "A shared implementation error", "Proof of generalization"], 1,
    ["The inputs are unchanged.", "A deterministic bug can replay exactly.", "Only these cases were run."]]),
  "research-sensitivity": checks("research-sensitivity", [
    ["At which positive curvature do these two rates tie?", ["2", "6", "4"], 2,
      ["The candidate contracts faster.", "The candidate grows.", "The signed multipliers are opposites of equal size."]],
    ["What is the candidate stability boundary for rate 3/8 as curvature increases?", ["16/3", "4", "8/3"], 0,
      ["The product reaches two.", "This is the crossover.", "This makes the multiplier zero."]],
  ], [
    ["A new pair has factors 0.2 and −0.9. How does the second behave?", ["Diverges", "Converges more slowly", "Ties"], 1,
      ["Its magnitude is below one.", "It retains a larger fraction of error.", "Magnitudes differ."]],
    ["A scheduler wins on short jobs and loses on long jobs. How can you probe the reversal?", ["Drop long jobs", "Change hardware for long jobs", "Sweep job length on fixed hardware"], 2,
      ["This removes the failure.", "Hardware confounds length.", "Hold other conditions fixed to locate the crossover."]],
  ], ["Which evidence shows growing loss from a nonzero start?", ["Multiplier −1.1", "Multiplier −1", "Multiplier 0.9"], 0,
    ["Squared magnitude exceeds one.", "The loss stays constant.", "Loss shrinks."]]),
  "research-report": checks("research-report", [
    ["Which verdict matches the primary grid?", ["All large rates win", "3/8 wins all three pairs at curvature 2", "3/8 wins every stress test"], 1,
      ["Only two rates were tested.", "This names the tested domain.", "Curvature 6 reverses the result."]],
    ["What should happen to a failed fault-injection run?", ["Pool it with the primary grid", "Hide it", "Log it as a separate audit"], 2,
      ["The algorithm was deliberately changed.", "The failure demonstrates detection.", "Keep the diagnostic evidence distinct."]],
  ], [
    ["A renderer wins on three fixed scenes but loses on a fourth. Which report is defensible?", ["List the four paired outcomes and limit scope", "Promise a universal speedup", "Remove the slow scene"], 0,
      ["Readers can inspect the exception.", "The fourth scene contradicts this.", "That hides a reversal."]],
    ["A noisy trial uses ten independent streams, each shared across two methods. Which units estimate gap variation?", ["Every internal step", "Ten stream-level paired gaps", "Twenty unpaired outputs"], 1,
      ["Successive states are related.", "Streams vary independently while preserving pairing.", "Shared noise couples the outputs."]],
  ], ["What supports a claim about runtime?", ["A final loss", "An update count", "Matched elapsed-time measurements"], 2,
    ["Loss measures objective value.", "Step costs can differ.", "Time comparable workloads on fixed hardware."]]),
};

function link(objective: keyof typeof bank, artifact: string, criterion: string, row: string): ObjectiveEvidence[] {
  return [{
    objective, recallItem: objective + "-recall-1", transferItem: objective + "-transfer-1",
    artifact, criterion, project: { project: "research-study", criterion: row },
  }];
}

export const evidence = {
  "research-claim": link("research-claim", "A claim card.", "State scope, baseline, endpoint and a refuting outcome.", "design"),
  "research-dynamics": link("research-dynamics", "A stability table.", "Derive the interval and predict both factors and loss ratios per curvature.", "theory"),
  "research-protocol": link("research-protocol", "A dated run manifest.", "Specify paired keys, controls, decision rule and failure handling.", "design"),
  "research-replay": link("research-replay", "A replay log.", "Check signed states by hand, isolate the injected fault and compare clean runs.", "replay"),
  "research-sensitivity": link("research-sensitivity", "A sensitivity ledger.", "Explain the crossover and verify a prediction at a new curvature.", "sensitivity"),
  "research-report": link("research-report", "A one-page reproduction report.", "Link the verdict to the primary rows and reversal, disclose deviations and bound the claim.", "reporting"),
} satisfies Record<keyof typeof bank, ObjectiveEvidence[]>;
