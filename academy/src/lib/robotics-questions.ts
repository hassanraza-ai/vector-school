import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const mdp = "robotics-mdp";
const q = "robotics-q-learning";
const gradient = "robotics-policy-gradient";
const transfer = "robotics-transfer";
const test = "robotics-dynamics";

export const bank = {
  [mdp]: checks(mdp, [
    ["Which state captures the rover’s deadline and position?", ["Cell alone", "Cell and turns left", "Previous command"], 1,
      ["The ending depends on time.", "Both motion and expiry can be determined.", "Different cells allow the same command."]],
    ["What does an undiscounted episode return include?", ["All rewards through termination", "Only the docking bonus", "Only costs before the last turn"], 0,
      ["Each reward enters once.", "Earlier costs also count.", "The last reward belongs to this trip."]],
  ], [
    ["A gate opens after the rover visits B and stays open. What additional state captures this?", ["Slip probability alone", "Length of the last command", "A flag for having visited B"], 2,
      ["The gate depends on prior visits.", "Duration cannot identify the visited tile.", "The flag records whether the gate has opened."]],
    ["On the final turn docking pays 6 with probability 0.6 and failure pays −4 otherwise. What is the expected return from here?", ["2", "3.6", "1"], 0,
      ["Compute 3.6 minus 1.6.", "Include the failures.", "That assumes equal probabilities."]],
  ], ["The rover hits the north edge at (S, 3). What follows?", ["(S, 3) with −1", "(S, 2) with −1", "(S, 2) with −4"], 1,
    ["Blocked moves use time.", "Position stays fixed and a turn passes.", "Two turns remain."]]),
  [q]: checks(q, [
    ["What supplies the future term in a continuing Q-learning target?", ["The mean next value", "The previous reward", "The largest next action value times the discount"], 2,
      ["The target uses a greedy continuation.", "A past reward is already observed.", "The maximizing action can differ from the sampled one."]],
    ["Which target applies when the task itself ends?", ["The final reward", "Zero in every case", "The value after reset"], 0,
      ["There is no further reward in this trip.", "The last reward can be nonzero.", "That starts a different trip."]],
  ], [
    ["Old Q is 1, reward −1, discount 1, next maximum 5 and alpha 0.5. What is the new Q?", ["4", "2.5", "3"], 1,
      ["That is the target.", "Move halfway from 1 to 4.", "That is the gap before scaling."]],
    ["A docking transition pays 6. Starting from 2 with alpha 0.25, what value is stored?", ["3", "6", "1"], 0,
      ["Add a quarter of the four-point gap.", "This would use alpha 1.", "That is only the increment."]],
  ], ["A greedy lookup finds three unseen commands with equal defaults. Which rule decides the move?", ["Discount", "Learning rate", "Tie order"], 2,
    ["Discount weights later rewards.", "Alpha controls updates.", "The starter takes the first maximum."]]),
  [gradient]: checks(gradient, [
    ["For a sampled shortcut at probability p, what is the log probability slope with respect to z?",["−p", "1 − p", "p"],1,["That slope belongs to the detour.", "Substitute x = 1 in x − p.", "The slope shrinks as the shortcut becomes likely."]],
    ["What happens when the sampled return equals the baseline?",["The preference stays fixed", "The preference becomes zero", "The routes become equally likely"],0,["The multiplier on the slope vanishes.", "A zero change preserves any old value.", "The old probabilities remain."]],
  ], [
    ["A scheduler samples the express queue, encoded as 1, at probability 0.75. Return is 8, baseline 6 and rate 0.2. What is the change in express preference?",["0.4", "0.3", "0.1"],2,["This ignores the slope.", "Use one minus the express probability.", "Multiply 0.2 by 2 and 0.25."]],
    ["A sorting policy samples the second bin, encoded as 0. First-bin probability is 0.4 and excess return is 5. With rate 0.1, how does first-bin preference change?",["−0.2", "0.2", "−0.3"],0,["Multiply 0.1 by 5 and −0.4.", "The second bin beat baseline.", "The slope uses the first-bin probability."]],
  ], ["How do you obtain the next shortcut probability after updating z?",["Add the preference change directly to p", "Apply the logistic function to the new z", "Divide z by the trip return"],1,["The parameter and probability use different scales.", "The transform maps the updated parameter into the unit interval.", "Return already influenced the update."]]),
  [transfer]: checks(transfer, [
    ["Which denominator gives the slip rate immediately after a first slip in complete pairs?",["Pairs whose first command slipped", "All commands", "Pairs whose second command slipped"],0,["These are the retry opportunities.", "This pools initial and retry commands.", "That conditions on the later event."]],
    ["At constant independent slip probability p, what is the chance of two consecutive slips in a specified pair?",["2p", "p", "p squared"],2,["Adding counts individual opportunities.", "This describes a single attempt.", "Multiply the two independent probabilities."]],
  ], [
    ["A simulated conveyor jams independently with probability 0.1 per cycle. How many double jams are expected in 500 pairs?",["50", "5", "10"],1,["That counts expected first jams.", "Multiply 500 by 0.1 twice.", "The joint probability is 0.01."]],
    ["A sorter logs 120 pairs. Thirty first picks fail and six of those fail again. What is the conditional retry failure rate?",["5%", "25%", "20%"],2,["Six over 120 gives the joint frequency.", "Thirty over 120 describes the first pick.", "Divide six by thirty."]],
  ], ["What could distinguish tile friction from a prior-slip effect?",["Compare matched cells and turns across different slip histories", "Pool every move", "Repeat the identical calibration record"],0,["This holds position and time fixed while history varies.", "Pooling removes the needed grouping.", "Reusing the record preserves its confounding."]]),
  [test]: checks(test, [
    ["What should change between dry and slick tests of one frozen policy?", ["Training budget", "Slip probability", "Reward for docking"], 1,
      ["Retraining changes the candidate.", "This changes motion while preserving scoring.", "That would also change the objective."]],
    ["What does a paired return difference compare?", ["Two policies on a matched trial", "First and last training losses", "Scores from unrelated surfaces and seeds"], 0,
      ["Subtract the baseline score within each matched setting.", "These concern optimization.", "Those trials differ in more than the policy."]],
  ], [
    ["A policy docks 100/100 on dry tiles and 90/100 on slick tiles. Each needs 95/100. What follows?", ["Pass at 95% pooled", "Pass because dry is perfect", "Fail the slick requirement"], 2,
      ["Pooling hides the weaker surface.", "Dry success cannot compensate here.", "Five more slick docks were required."]],
    ["Paired gains are 1, 1 and −8. What is the mean gain?", ["1", "−2", "−6"], 1,
      ["That is the median.", "Divide the sum of −6 by three.", "This is the sum."]],
  ], ["What probes variability from learning itself?", ["Repeat the same replay", "Increase the docking bonus during scoring", "Train new tables with different seeds"], 2,
    ["Identical draws check reproducibility.", "A new score confounds comparison.", "Independent training histories can produce different choices."]]),
};

function outcome(id: string, artifact: string, criterion: string, key: string) {
  return [{
    objective: id + "-audit", recallItem: id + "-recall-1", transferItem: id + "-transfer-1",
    artifact, criterion, project: { project: "robotics-policy-audit", criterion: key },
  }];
}

export const evidence = {
  [mdp]: outcome(mdp, "A state definition and transition table.", "Track remaining turns and account for both slip outcomes and their rewards.", "model"),
  [q]: outcome(q, "Two annotated updates from the training log.", "Use a maximum only on continuing steps and apply the learning rate to the gap.", "update"),
  [gradient]: outcome(gradient, "A route preference update.", "Show the sampled route, excess return, log probability slope and direction of the preference change.", "update"),
  [transfer]: outcome(transfer, "A conditional slip audit.", "Compare expected and recorded double slips and specify a held-out check controlling for position.", "model"),
  [test]: outcome(test, "A paired scorecard and decision note.", "Keep the policy fixed and apply the docking requirement separately to each surface.", "comparison"),
};

export const writing = [
  {
    id: "write-robotics-state", lesson: mdp,
    prompt: "An east command always succeeds immediately after a slip. Explain why the original state fails and specify what to record if this guarantee lasts for just the next command.",
    example: "At A with two turns left, east may slip after an ordinary arrival but must succeed after a slip. Add a previous-slip flag, initialize it to false and replace it after every command with whether that command slipped.",
    criteria: ["I compared identical positions and budgets.", "I identified a change in the next outcome law.", "I specified how to set and clear the flag."],
  },
  {
    id: "write-robotics-target", lesson: q,
    prompt: "A continuing step earns −1. Next values are 4 and 0, but exploration picks the second. Explain the Q-learning update for old value 1, discount 1 and alpha 0.25.",
    example: "Exploration selected the action worth zero. Q-learning still uses the maximum of 4, giving a target of 3. The gap of 2 adds 0.5 to the old estimate, producing 1.5.",
    criteria: ["I distinguished the sampled action from the maximizing one.", "I computed the target including reward.", "I applied alpha to the gap and reported the stored value."],
  },
  {
    id: "write-robotics-policy-gradient", lesson: gradient,
    prompt: "The detour earns 3 when the baseline is 4. With shortcut probability 0.6 and rate 0.2, compute the preference change and explain the sign.",
    example: "The detour gives x = 0 and slope −0.6. Its excess return is −1, so the change is 0.2 × (−1) × (−0.6) = 0.12. Shortcut probability rises because the detour underperformed.",
    criteria: ["I encoded the sampled route.","I subtracted the baseline and used the slope.","I interpreted the sign as a change in preference."],
  },
  {
    id: "write-robotics-transfer", lesson: transfer,
    prompt: "In 80 pairs, 20 first moves slip and 9 of those slip again. Compare with an independent model at 0.25 and propose a follow-up.",
    example: "Independence predicts 80 × 0.25² = 5 double slips. The recorded conditional rate is 9 / 20 = 0.45 versus 0.25. Compare new trials at matched cells and turns with and without a prior slip.",
    criteria: ["I computed the joint prediction.","I used first slips as the conditional denominator.","I proposed a fresh comparison controlling for cell and time."],
  },
  {
    id: "write-robotics-replay", lesson: test,
    prompt: "A group changes the tie order after inspecting slick failures and reports an improved score on the same seeds. Explain what they learned and design a follow-up.",
    example: "The result suggests that tied actions affected those failures. Inspect the first changed state and log its values. Since the trials informed the rule, freeze both tie orders and compare them on new matched seeds per surface.",
    criteria: ["I identified reuse of evaluation evidence.", "I proposed a replay that checks a tie.", "I specified a fresh matched comparison."],
  },
];

export const assessments = {
  "robotics-gridworld": checkModule("robotics-gridworld", [
    [mdp, "State sufficiency", 1,
      ["A battery level changes motion. What should a fully observed controller retain?", 0, [
        ["Remaining charge", "Motion depends on it."], ["Total wins", "Past successes cannot specify current charge."], ["Next random draw", "It is unavailable before the move."],
      ]],
      ["The floor alternates between two modes every step in an unlimited trip. What captures the relevant history?", 2, [
        ["Cell alone", "Each cell may occur in either mode."], ["Last reward alone", "The same cost may occur in both modes."], ["Current mode alongside position", "The mode determines which motion law applies."],
      ]]],
    [mdp, "Reward accounting", 2,
      ["A trip pays −1 twice and then +6. What is its undiscounted return?", 1, [
        ["6", "Include both costs."], ["4", "Subtract two from six."], ["3", "Arrival replaces the ordinary cost."],
      ]],
      ["A rover stalls three times and expires on its fourth command. What is its score?", 0, [
        ["−7", "Add three costs and the final −4."], ["−8", "The last penalty replaces an ordinary cost."], ["−4", "Earlier stalls also count."],
      ]]],
    [q, "Target selection", 2,
      ["A continuing step pays 2, with discount 0.5 and next values 6 and 2. What is the target?", 2, [
        ["8", "Discount the future term."], ["3", "Add the immediate reward to the discounted maximum."], ["5", "Two plus half of six gives five."],
      ]],
      ["A continuing step pays 0, with discount 0.5 and next values −2 and −6. What is the target?", 1, [
        ["−3", "This selects the minimum."], ["−1", "Half of the larger value is −1."], ["0", "The trip continues with negative estimates."],
      ]]],
    [q, "Update size", 2,
      ["An entry of −2 has target 2 and alpha 0.5. What replaces it?", 1, [
        ["2", "That takes the entire gap."], ["0", "Half the four-point gap offsets −2."], ["−1", "The target is positive."],
      ]],
      ["An entry of 6 has target 2 and alpha 0.25. What replaces it?", 2, [
        ["4", "That uses half the gap."], ["−1", "That is the change alone."], ["5", "A quarter of the gap lowers six by one."],
      ]]],
    [test, "Matched evaluation", 3,
      ["A detour uses a different start cell from the learner. How should you repair the comparison?", 0, [
        ["Replay both from common starts", "This controls initial distance."], ["Double only the detour trials", "Extra trials retain the mismatch."], ["Pool all returns", "Pooling loses the policy contrast."],
      ]],
      ["Only the learner receives a fifth turn during testing. Which change isolates the policy effect?", 1, [
        ["Use identical names", "Labels leave the extra opportunity intact."], ["Apply the same deadline to both", "This aligns their opportunity to dock."], ["Compare only successful trips", "This hides deadline failures."],
      ]]],
  ], [
    ["A shortcut beats the detour by 2 on four seeds and loses by 10 on one. The decision uses mean return. Which route leads?", 2, [
      ["Shortcut by 2", "This excludes the loss."], ["Detour by 2", "Divide the total difference by five."], ["Detour by 0.4", "The shortcut totals −2 relative to the detour over five trials."],
    ]],
    ["Both policies must dock at least 18/20 per surface. A scores 20 and 17, B scores 18 and 18. A has higher mean return. Which qualifies?", 0, [
      ["B alone", "Both counts reach the floor."], ["A alone", "The second surface misses the floor."], ["Both", "The constraint applies separately."],
    ]],
  ]),
};
