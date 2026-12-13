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
  "research-synthesis": checks("research-synthesis", [
    ["Which observation challenges uniqueness on one input?", ["A high validation score","Different weights with the same score","Identical weights on replay"], 1,
      ["Accuracy does not exclude alternatives.","A distinct solution reproduces the observable.","Repeating one solution leaves others possible."]],
    ["What does uniform weighting change?", ["The relative input weights","The correct class label","The evaluation sample size"], 0,
      ["Every input receives an equal share.","The target is held fixed for comparison.","The same examples can be scored twice."]],
  ], [
    ["Two studies measure compression quality using bytes and reconstruction error respectively. What should a synthesis preserve?", ["One combined rank without units","Only the larger numeric gap","Separate outcomes on matched files"], 2,
      ["Combining unrelated scales needs a justified tradeoff.","The size of a number depends on its units.","File size and fidelity can move differently."]],
    ["A report proposes removing a sensor but publishes no ablation results. What can your evidence table record?", ["A planned comparison","A measured accuracy drop","A confirmed redundant sensor"], 0,
      ["The intervention is described and its outcome remains open.","A drop requires measurements in both conditions.","Redundancy needs evidence of retained performance."]],
  ], ["Which trace tests a claim about reaching a target sooner?", ["Final loss alone","First crossing step or failure by budget","Parameter count"], 1,
      ["Different trajectories can finish together.","This records both timing and unsuccessful runs.","Model size says nothing about when a target is reached."]]),
  "research-projection": checks("research-projection", [
    ["How is a raw proposal of 0.5 projected onto [1, 3]?", ["Keep 0.5","Choose 3","Choose 1"], 2,
      ["The proposal is below the lower bound.","The far endpoint increases distance.","One is feasible and closest to the proposal."]],
    ["Why can x = 1 minimize x² on [1, 3]?", ["Every positive feasible move increases loss","Its derivative is zero","Its loss is zero"], 0,
      ["The change 2h + h² is positive for h above zero.","The derivative there equals two.","The minimum feasible loss equals one."]],
  ], [
    ["A blend weight starts at 0.8 with gradient −2 and rate 0.3. What proposal and accepted value belong in the log for [0, 1]?", ["0.2 then 0.2","1.4 then 1","1 then 1.4"], 1,
      ["Subtracting a negative gradient increases the weight.","Add 0.6 and project onto the upper endpoint.","The accepted value must satisfy the bound."]],
    ["A budget b in [0, 4] minimizes (b − 7)². Which observation establishes the optimum?", ["The slope vanishes at 7","The lower bound costs 49","Every feasible decrease from 4 increases distance to 7"], 2,
      ["Seven is beyond the allowed budget.","One endpoint value cannot establish the minimum.","Four is the closest feasible budget to the target."]],
  ], ["What reveals whether projection concealed different proposals?", ["Raw and accepted states by step","Only accepted final losses","The shared interval alone"], 0,
      ["The two columns expose when distinct proposals merge.","Equal losses can hide intervening differences.","Bounds do not tell us which proposals were made."]]),
  "research-noise": checks("research-noise", [
    ["Why does the cross term vanish at a fixed start?", ["The rate is zero","The noise has zero mean","Both squared losses agree"], 1,
      ["Both study rates are positive.","The term is linear in the centered noise.","The individual outcomes can differ substantially."]],
    ["Which quantity measures expected squared loss?", ["Mean of squared states","Square of the mean state","Mean signed gradient"], 0,
      ["Evaluate the loss for each possible draw before averaging.","This omits the variance of the state.","A gradient measures local change before the update."]],
  ], [
    ["Two forecasts err by +3 and −3 with equal probability. What is the expected squared error?", ["0","3","9"], 2,
      ["Signed errors cancel before squaring.","Three is the absolute error.","Each outcome contributes a squared error of nine."]],
    ["A sensor update doubles its gain on the same centered noise. How does the expected squared noise contribution change?", ["It doubles","It quadruples","It disappears"], 1,
      ["This scales amplitude only.","Squaring the doubled gain multiplies the contribution by four.","Centering removes the mean but leaves the second moment."]],
  ], ["How should two rates receive a sampled example in one matched step?", ["Share the draw within the pair","Draw only for the larger rate","Select each arm’s easiest example"], 0,
      ["Both rates encounter the same perturbation.","This also changes the gradient source.","Selecting by outcome biases the comparison."]]),
  "research-sign-test": checks("research-sign-test", [
    ["Which sequences enter a one-sided tail for seven wins in eight?", ["Exactly seven wins","Seven or eight wins","Only eight wins"], 1,
      ["This drops the more extreme result.","Include the observed count and every more favorable count.","This omits the observed outcome."]],
    ["What is the denominator for five decisive independent fair signs?", ["5","10","32"], 2,
      ["Five counts the independent pairs.","Each additional sign doubles the possibilities.","Two choices per pair give 2⁵ sequences."]],
  ], [
    ["A decoder wins on six independently sampled tasks and ties on two. Under the fair-sign null, what is the one-sided tail after excluding ties?", ["1/64","1/256","7/64"], 0,
      ["All six decisive signs must favor the decoder.","This treats two ties as additional wins.","This includes five wins although six were observed."]],
    ["A cache saves 1 ms on nine requests and costs 30 ms on one. Which summary is accurate?", ["Mean saving of 9 ms","Nine wins and mean cost of 2.1 ms","Mean cost of 30 ms"], 1,
      ["Nine is the total saving before including the failure.","The net cost is 21 ms over ten requests.","Thirty is the single worst observation."]],
  ], ["Why avoid using epochs from one run as independent pairs?", ["There are too many comparisons to count","The sign must always stay fixed","Later states inherit earlier updates"], 2,
      ["Computation cannot fix dependent sampling.","Signs can change within one trajectory.","Dependence breaks the fair independent sequence model."]]),
  "research-replication": checks("research-replication", [
    ["Which comparison helps isolate a scoring fault?", ["Compare final ranks only","Check file names only","Compare fitted states before losses"], 2,
      ["Ranks can survive incorrect scores.","Names provide no numerical evidence.","Matching states narrow the search to later computations."]],
    ["Which labels determine the fitted update in the frozen fixture?", ["Training labels 1 and 3","Test labels 0 and 1","All four labels"], 0,
      ["Only the training residuals contribute gradients.","Reserved records are for scoring.","Pooling the split leaks test information into training."]],
  ], [
    ["An evaluator returns 12 for three squared residuals of 1, 2 and 9. Which result matches the specified mean?", ["12","4","6"], 1,
      ["Twelve is the sum.","Divide the sum by three observations.","Dividing by two would use the wrong record count."]],
    ["A team picks the best of 50 settings using the final benchmark. What supports a fresh estimate of that selected setting?", ["Reuse the winning score","Reshuffle the same scores","Evaluate once on untouched comparable records"], 2,
      ["Selection favored a high result on those records.","Reordering does not undo reuse.","Freeze the choice before accessing the new evaluation data."]],
  ], ["What does agreement on a fixed synthetic fixture support?", ["Agreement on the checked calculation","A performance guarantee for future tasks","Independent sampling of new data"], 0,
      ["The specified outputs match for those inputs.","A fixture cannot cover future distributions.","Both computations used the same records."]]),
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
  "research-synthesis": link("research-synthesis", "A two-paper comparison.", "Distinguish the tests, show a compatible outcome and name the primary optimizer endpoint.", "design"),
  "research-projection": link("research-projection", "A constrained trace.", "Record raw and accepted states for both rates and explain the boundary using feasible loss changes.", "theory"),
  "research-noise": link("research-noise", "A noise sensitivity table.", "Check the expectation by enumeration and identify where the one-step ranking reverses.", "sensitivity"),
  "research-sign-test": link("research-sign-test", "A paired inference note.", "Count the full one-sided tail, disclose ties and distinguish sign evidence from average magnitude.", "reporting"),
  "research-replication": link("research-replication", "A replication discrepancy log.", "Recover both triples independently and locate the first mismatch after a scoring fault.", "replay"),
} satisfies Record<keyof typeof bank, ObjectiveEvidence[]>;
