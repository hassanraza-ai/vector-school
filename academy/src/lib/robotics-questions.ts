import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const mdp = "robotics-mdp";
const q = "robotics-q-learning";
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
