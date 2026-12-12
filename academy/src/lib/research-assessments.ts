import { assessModule } from "./path-assessments.ts";

const design = assessModule("research-design", [
  ["research-claim", "Scaling method", 1,
    ["A score row is [0, 12] and key dimension is 9. What enters softmax after square-root scaling?", 0, [
      ["[0, 4]", "Divide each entry by √9."],
      ["[0, 12]", "This skips scaling."],
      ["[0, 4/3]", "This divides by the full dimension."],
    ]]],
  ["research-claim", "Prediction scope", 1,
    ["A derivation shows reduced logit spread. Which statement requires a separate downstream test?", 0, [
      ["Translation accuracy rises.", "Accuracy needs evaluated translations."],
      ["The largest logit gap shrinks.", "That restates the spread result."],
      ["The range is narrower.", "Range measures that spread."],
    ]]],
  ["research-claim", "Decision rule", 2,
    ["A candidate must win at least three of four pairs. Which full tally rejects it?", 2, [
      ["Four wins", "This exceeds three."],
      ["Three wins and one loss", "Exactly three suffice."],
      ["Two wins and two ties", "Neither tie counts as a win."],
    ]]],
  ["research-claim", "Endpoint choice", 3,
    ["Baseline losses after successive steps are 5, 3, 2. Candidate losses are 4, 1, 3. Which prediction holds?", 1, [
      ["Candidate ends lower.", "It ends at 3 versus 2."],
      ["Candidate first reaches loss below 2 earlier.", "Only the candidate crosses below 2 by step two."],
      ["Candidate wins every step.", "It loses the last comparison."],
    ]]],
  ["research-dynamics", "Gradient direction", 1,
    ["For L = 3w², what is the gradient at −2?", 2, [
      ["12", "This is the loss value."],
      ["−6", "The derivative includes a factor of two."],
      ["−12", "Evaluate 6w at −2."],
    ]]],
  ["research-dynamics", "State update", 2,
    ["On L = 5w²/2, start at 8 with rate 0.15. What is the next state?", 0, [
      ["2", "Subtract 0.15 × 40 from 8."],
      ["6", "This is the size of the decrement."],
      ["−2", "The decrement is smaller than the start."],
    ]]],
  ["research-dynamics", "Loss decay", 3,
    ["With multiplier −1/3 and initial loss 81, what loss remains after two steps?", 1, [
      ["9", "That is the one-step loss."],
      ["1", "Multiply by (−1/3)⁴."],
      ["−9", "A positive quadratic cannot have negative loss."],
    ]]],
  ["research-dynamics", "Oscillatory convergence", 3,
    ["At curvature 10, which rates give strictly alternating signs with shrinking magnitude from a nonzero start?", 0, [
      ["0.1 < η < 0.2", "The multiplier lies strictly between −1 and 0."],
      ["0 < η < 0.1", "The multiplier stays positive."],
      ["0.1 ≤ η ≤ 0.2", "One endpoint reaches zero and the other preserves magnitude."],
    ]]],
  ["research-protocol", "Pair reset", 1,
    ["The baseline starts at 7 and finishes at 2. Where should its paired candidate begin?", 2, [
      ["2", "This gives the candidate a head start."],
      ["−7", "Matching loss does not match the signed input."],
      ["7", "Restore the exact initial state."],
    ]]],
  ["research-protocol", "Run accounting", 2,
    ["A grid compares two rates at four curvatures from five starts each. How many individual trajectories are needed?", 1, [
      ["20", "That counts pairs."],
      ["40", "Each of 20 keys requires both rates."],
      ["80", "This adds a second replay."],
    ]]],
  ["research-protocol", "Version records", 2,
    ["A script reads rates from an editable file. Which archive preserves the rates used last week?", 0, [
      ["A snapshot of that file tied to the run", "This captures the values actually read."],
      ["The current file path", "Its contents may change."],
      ["The interpreter version", "That identifies the runtime alone."],
    ]]],
  ["research-protocol", "Block separation", 3,
    ["All primary pairs improve. An extra curvature chosen after inspection has two losses. How should the team score the original claim?", 2, [
      ["Reject using the combined grid.", "That expands the registered domain."],
      ["Remove the extra results.", "This conceals a scope limit."],
      ["Record primary support and disclose the exploratory losses.", "This preserves the original rule and the new evidence."],
    ]]],
], [
  ["research-claim", "Operational predictions", 2,
    ["Which comparison tests update efficiency to a fixed target?", 0, [
      ["Count updates to first reach loss ≤ 0.1 under a common cap.", "The target and stopping budget are explicit."],
      ["Compare losses at the cap.", "This tests endpoint quality."],
      ["Compare time per iteration.", "This measures step cost."],
    ]],
    ["A researcher predicts a smaller worst final error across fixed starts. What should be compared?", 2, [
      ["Means across starts", "A large error can hide behind a small mean."],
      ["Best errors across starts", "Minima select the easiest cases."],
      ["Maxima across starts", "Each maximum is the worst endpoint."],
    ]]],
  ["research-dynamics", "Signed recurrence", 2,
    ["From −16 with multiplier −1/2, what is w₃?", 1, [
      ["−2", "Three flips reverse the initial sign."],
      ["2", "The states are 8, −4 and 2."],
      ["−4", "This is w₂."],
    ]],
    ["At curvature 3 and rate 1/2, what follows w₀ = 12 after two updates?", 0, [
      ["3", "The multiplier is −1/2 so the path goes through −6 to 3."],
      ["−3", "Two flips restore the initial sign."],
      ["−6", "This stops after one step."],
    ]]],
  ["research-dynamics", "Convergence interval", 3,
    ["For positive curvature 12, which is the full interval of rates ensuring convergence from every start?", 2, [
      ["0 < η < 1/12", "This omits converging oscillations and the one-step solution."],
      ["0 ≤ η ≤ 1/6", "Both boundaries preserve magnitude."],
      ["0 < η < 1/6", "Solve abs(r) < 1 with r = 1 − 12η."],
    ]],
    ["A rate of 1/5 is fixed. What is the full range of positive curvatures for which all starts converge to zero?", 1, [
      ["0 < a ≤ 5", "Negative multipliers can also contract."],
      ["0 < a < 10", "The product a/5 must lie strictly between zero and two."],
      ["0 < a ≤ 10", "At ten the multiplier is −1."],
    ]]],
  ["research-protocol", "Matched comparisons", 1,
    ["What may differ within a pair designed to isolate rate?", 1, [
      ["Objective coefficient", "This changes curvature."],
      ["Learning rate", "This is the intended intervention."],
      ["Step count", "This alters the budget."],
    ]],
    ["Two arms use the same start and objective. A stops after five steps and B after six. Which control failed?", 2, [
      ["Input reset", "The starts agree."],
      ["Objective consistency", "Both use the same function."],
      ["Update budget", "B gets an extra step."],
    ]]],
  ["research-protocol", "Grid integrity", 2,
    ["A ledger has the expected keys plus a row with an unplanned key. Which check catches it?", 0, [
      ["Compare actual and planned key sets for equality.", "The extra key breaks equality."],
      ["Test that every planned key appears.", "Inclusion allows extra rows."],
      ["Check each loss is finite.", "Unplanned rows may be finite."],
    ]],
    ["A row contains two baseline traces under the same key. What validation would reject it?", 2, [
      ["Require two traces per row.", "There are already two."],
      ["Match starts across traces.", "Both copies share the same input."],
      ["Require exactly one trace per planned rate.", "The candidate is missing and baseline duplicated."],
    ]]],
], [
    ["A protocol predicts at least a 20% loss reduction on each pair. Baselines are 10 and 5, candidates 8 and 4.5 respectively. What follows?", 1, [
      ["Accept because both losses fall.", "Direction alone ignores the threshold."],
      ["Reject because the second reduction is only 10%.", "The first meets 20% but each must qualify."],
      ["Reject because the first reduction equals 20%.", "Equality satisfies at least."],
    ]],
    ["At curvature 5, a researcher compares rates 0.1 and 0.3 for two updates from 4. What prediction should be archived?", 0, [
      ["Both end at 1 with equal loss.", "Factors 0.5 and −0.5 square to the same value."],
      ["The larger rate ends at −1.", "The second flip restores positive sign."],
      ["The smaller rate has lower loss.", "Sign differences at step one do not affect squared loss."],
    ]],
]);

const reproduction = assessModule("research-reproduction", [
  ["research-replay", "Trace indexing", 1,
    ["A log includes the initial state and every state after four updates. How many entries are expected?", 1, [
      ["4", "That omits step zero."],
      ["5", "The indices run from zero through four."],
      ["6", "The fourth update already produces the endpoint."],
    ]]],
  ["research-replay", "Independent checks", 1,
    ["Which reference avoids calling the update routine under test?", 0, [
      ["Evaluate w₀(1 − ηa)ᵗ directly.", "This computes the prediction from immutable inputs."],
      ["Wrap the loop in another function.", "A wrapper still calls the same code."],
      ["Run that routine on a second machine.", "The same logic travels with the script."],
    ]]],
  ["research-replay", "Fault localization", 2,
    ["For r = 1/2 the log reads 16, 8, 4, 4, 2 starting at step zero. Which step first fails?", 2, [
      ["Step 1", "Half of 16 is 8."],
      ["Step 2", "Half of 8 is 4."],
      ["Step 3", "The second 4 should be 2."],
    ]]],
  ["research-replay", "Tolerance rule", 3,
    ["A check accepts absolute error ≤ 0.002. Expected −0.010, observed −0.007. What should the audit record?", 1, [
      ["Pass with error 0.001.", "Subtract the signed numbers before taking magnitude."],
      ["Fail with error 0.003.", "The difference exceeds the frozen limit."],
      ["Fail with error 0.017.", "Adding magnitudes treats the signs as opposite."],
    ]]],
  ["research-sensitivity", "Ranking factors", 1,
    ["Which factor removes the most quadratic loss in one step from the same nonzero state?", 0, [
      ["−0.1", "Only 1% of loss remains."],
      ["0.3", "This retains 9%."],
      ["−0.8", "This retains 64%."],
    ]]],
  ["research-sensitivity", "Scale invariance", 2,
    ["Double a nonzero start while keeping rates, curvature and budget fixed. How does a nonzero final loss gap change?", 2, [
      ["It doubles.", "The states double but losses are quadratic."],
      ["It stays fixed.", "The normalized loss ratios stay fixed."],
      ["It quadruples.", "Each final loss scales by four."],
    ]]],
  ["research-sensitivity", "Crossover calculation", 3,
    ["Rates 0.1 and 0.4 tie in final quadratic loss at which positive curvature for a common nonzero start and positive budget?", 1, [
      ["2.5", "The larger rate alone reaches zero."],
      ["4", "The factors are 0.6 and −0.6."],
      ["5", "The larger rate reaches its stability boundary."],
    ]]],
  ["research-sensitivity", "Relative versus absolute loss", 3,
    ["At curvature 7, compare baseline 1/8 with candidate 3/8 from 1. What happens after one update?", 0, [
      ["Candidate loss grows and baseline loss shrinks.", "The factors are −13/8 and 1/8 respectively."],
      ["Both losses shrink.", "Candidate magnitude exceeds one."],
      ["Both losses grow.", "The baseline still contracts."],
    ]]],
  ["research-report", "Evidence trail", 1,
    ["What lets a reader locate a quoted gap in a paired ledger most directly?", 2, [
      ["An interpreter release", "This identifies the runtime."],
      ["A count of all rows", "This indicates size."],
      ["A ledger revision and row key", "These identify the exact comparison."],
    ]]],
  ["research-report", "Scope of evidence", 2,
    ["A study varies starts on a single scalar quadratic. Which conclusion needs a different objective family?", 1, [
      ["The script handles both starting signs in the tested grid.", "Signed traces can verify this."],
      ["The ranking persists on deep networks.", "No network was tested."],
      ["Losses agree with the scalar formula on the grid.", "Compare the archived values directly."],
    ]]],
  ["research-report", "Noise controls", 2,
    ["A proposed noisy study draws a fresh stream for each pair. How should arms consume noise to match shocks?", 0, [
      ["Use the same draw at each corresponding step.", "This keeps shocks aligned within a pair."],
      ["Give the second arm the next unused stream.", "The shocks now differ by arm."],
      ["Reverse the sequence for the second arm.", "The same values arrive at different steps."],
    ]]],
  ["research-report", "Paired summary", 3,
    ["Three independent pairs give baseline losses 4, 8, 6 and candidate losses 5, 5, 5 in matching order. What should accompany the mean candidate-minus-baseline gap?", 2, [
      ["Mean +1 and all wins", "The sign is reversed and the first case loses."],
      ["Mean −1 and all wins", "A favorable mean hides a loss."],
      ["Mean −1 with gaps +1, −3, −1", "The three gaps total −3 and expose variation."],
    ]]],
], [
  ["research-replay", "First discrepancy", 2,
    ["Expected states are 8, −4, 2. Logged states are 8, 4, 2. Where should inspection begin?", 0, [
      ["The first update", "Its sign is wrong despite endpoint agreement."],
      ["The second update alone", "The earlier discrepancy would be missed."],
      ["Initialization", "The saved start matches."],
    ]],
    ["The planned start is 3. A trace begins 1, 0.5, 0.25 with expected factor 0.5. What should be checked first?", 1, [
      ["The multiplication at step two", "It halves the previous value correctly."],
      ["The loaded start and row key", "The mismatch precedes the loop."],
      ["The endpoint rounding mode", "The start is already wrong."],
    ]]],
  ["research-replay", "Analytic audit", 3,
    ["For curvature 2, rate 0.75 and start 6, which pair of step-two state and loss passes both checks?", 2, [
      ["−1.5 and 2.25", "Two negative factors restore a positive state."],
      ["1.5 and 1.125", "Curvature two makes loss equal to the square."],
      ["1.5 and 2.25", "The state is 6 × (−0.5)² and loss is its square."],
    ]],
    ["For curvature 4, rate 0.125 and start −8, which step-three record is consistent?", 0, [
      ["State −1, loss 2", "Three halvings give −1 and L = 2w²."],
      ["State 1, loss 2", "A positive multiplier preserves sign."],
      ["State −1, loss 1", "The loss coefficient is two."],
    ]]],
  ["research-sensitivity", "Crossover reasoning", 3,
    ["At curvature 8 the baseline rate is 1/16. Which distinct rate ties its loss after one step from 2?", 1, [
      ["1/8", "This reaches zero."],
      ["3/16", "This gives −0.5 opposite the baseline factor 0.5."],
      ["1/4", "This preserves the initial loss."],
    ]],
    ["Rates 1/6 and 1/3 tie from the same nonzero start after three updates. Which positive curvature explains it?", 2, [
      ["3", "Only the larger rate reaches zero."],
      ["6", "Only the smaller rate reaches zero."],
      ["4", "Their factors are 1/3 and −1/3."],
    ]]],
  ["research-sensitivity", "Stress blocks", 2,
    ["A stress block has positive candidate-minus-baseline gaps but candidate losses below initial values. How should it be labeled?", 0, [
      ["Candidate improves from initialization but loses the comparison.", "The baseline improves more."],
      ["Candidate exceeds its initial loss.", "The recorded endpoints rule this out."],
      ["Candidate wins because loss falls.", "Winning requires beating the baseline."],
    ]],
    ["One block favors each rate. Adding many starts to the first changes the pooled winner. What should remain visible?", 1, [
      ["Only the new pooled rank", "It depends on block weights."],
      ["Both block rankings and their counts", "Readers can distinguish weighting from a reversal within a block."],
      ["Only the larger block", "This hides the opposing evidence."],
    ]]],
  ["research-report", "Study boundaries", 1,
    ["An author proposes random gradients after completing a deterministic run. Where does that proposal belong?", 2, [
      ["Observed outcomes", "No noisy runs have occurred."],
      ["Original protocol", "The idea came after the run."],
      ["Future work", "It describes a separate study."],
    ]],
    ["A correction to a mislabeled axis leaves all gaps unchanged. What should the report include?", 0, [
      ["A correction note identifying the affected figure", "Readers can reconcile versions."],
      ["A new count of independent runs", "Relabeling creates no new trials."],
      ["A revised decision threshold", "The axis error does not justify changing the rule."],
    ]]],
], [
    ["A new study reports 40 noisy paired gaps from four independent streams replayed ten times each with identical inputs. Which analysis respects the design?", 1, [
      ["Use 40 independent gaps.", "Replays duplicate each stream."],
      ["Summarize four independent gaps and document replay consistency.", "Only four distinct random inputs were drawn."],
      ["Use 80 independent arm values.", "This ignores both pairing and replay."],
    ]],
    ["At curvature 9, rates 0.1 and 0.2 are tested from 10. After one step the ledger shows 1 and 8 respectively. Which review is warranted?", 2, [
      ["Accept the loss ranking and close the audit.", "The signed trace fails a required check."],
      ["Expect both states to be negative.", "The first multiplier is positive 0.1."],
      ["Flag the second state and investigate before scoring.", "The second multiplier is −0.8 so the state should be −8."],
    ]],
]);

export const diagnostic = [design.diagnostic, reproduction.diagnostic];
export const assessments = {
  "research-design": design.assessment,
  "research-reproduction": reproduction.assessment,
};

export const writing = [
  {
    id: "write-research-threshold", lesson: "research-claim",
    prompt: "A colleague says a new rate reliably halves error. Turn this into a test of final quadratic loss against rate 0.1 at curvature 3. Give a numeric example that rejects your prediction.",
    example: "From each of −1 and 2, predict that rate 0.2 finishes five updates with at most half the baseline loss after five updates. A baseline loss of 0.04 paired with a candidate loss of 0.021 would violate the 0.02 limit on either start.",
    criteria: ["I specified the candidate, baseline and tested starts.", "I fixed the same budget and a loss threshold for each pair.", "I gave a numeric outcome that crosses my rejection threshold."],
  },
  {
    id: "write-research-trace", lesson: "research-replay",
    prompt: "A loop for L = w² with rate 0.75 records 12, −6, −3, 1.5. Write a fault report explaining why a loss check could pass and how you would verify a repair.",
    example: "The multiplier is −0.5. Step two should give 3, but the log shows −3. Both square to 9. Inspect how the loop reads the previous signed state, preserve the failing trace and rerun the corrected grid against 12 × (−0.5)ᵗ for this row and the corresponding formulas for the others.",
    criteria: ["I located the first mismatch with observed and predicted states.", "I explained why the loss hides it.", "I described a signed check for the repaired run."],
  },
  {
    id: "write-research-probe", lesson: "research-sensitivity",
    prompt: "Design a probe for rates 0.1 and 0.2 at curvature 8 from −5 and 5. Predict the winner after four updates and explain what the two starts can establish.",
    example: "Reset each rate to each start and run four updates. The factors are 0.2 and −0.6, so rate 0.1 retains the smaller fraction of loss, 0.2⁸ versus 0.6⁸. Check both signed paths for symmetry. The starts exercise sign handling on one deterministic objective and provide no estimate of variation across new tasks.",
    criteria: ["I matched the starts and budget across rates.", "I used both factors to predict the ranking.", "I stated a benefit and a limitation of testing opposite starts."],
  },
];
