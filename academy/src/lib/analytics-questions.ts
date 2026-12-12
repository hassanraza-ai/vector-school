import type { Question } from "./assessment-item";
import type { ObjectiveEvidence } from "./objective-evidence";

type Checks = {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
};

export const analyticsBank = {
  "audit-arrivals": {
    retrievalQuestions: [
      {
        id: "audit-arrivals-recall-1",
        prompt: "Which event defines a row in the arrivals CSV?",
        options: ["A clock minute", "A scheduled stop arrival", "A receiver message"],
        correct: 1,
        feedback: ["Different weeks reuse clock minutes.", "Each scheduled ID survives even with a blank time.", "Corrections may produce several messages for one trip."],
      },
      {
        id: "audit-arrivals-recall-2",
        prompt: "Of 32 scheduled trips 29 have readings. How many lack readings?",
        format: "number",
        expected: 3,
        tolerance: 1e-05,
        explanation: "Subtract 29 from 32.",
        hint: "Count the complement of the recorded group.",
      },
    ],
    transferQuestions: [
      {
        id: "audit-arrivals-transfer-1",
        prompt: "A tutor booked ten sessions, two at the same hour on different days. Which key preserves each event?",
        options: ["Unique booking ID", "Hour alone", "Tutor name"],
        correct: 0,
        feedback: ["One ID refers to one booking across updates.", "Two bookings share that value.", "One tutor can run many sessions."],
      },
      {
        id: "audit-arrivals-transfer-2",
        prompt: "A survey has 80 invitations and 60 replies. What percent replied?",
        format: "number",
        expected: 75,
        tolerance: 1e-05,
        explanation: "60 divided by 80 is 0.75.",
        hint: "Divide replies by all invitations and multiply by 100.",
      },
    ],
    reviewQuestions: [
      {
        id: "audit-arrivals-review-1",
        prompt: "Why compare IDs with a separate roster?",
        options: ["To guarantee correct times", "To impute punctuality", "To detect absent entries"],
        correct: 2,
        feedback: ["A matching ID can carry a wrong reading.", "A roster gives no actual times.", "An omitted event leaves no duplicate in the extract."],
      },
    ],
  },
  "clean-arrival-times": {
    retrievalQuestions: [
      {
        id: "clean-arrival-times-recall-1",
        prompt: "How should an empty recorded clock be classified?",
        options: ["Early", "Exactly on time", "Unknown"],
        correct: 2,
        feedback: ["There is no evidence of an early arrival.", "This invents a measured outcome.", "Keep the trip but exclude it from measured delays."],
      },
      {
        id: "clean-arrival-times-recall-2",
        prompt: "How many minutes pass from 08:57 to 09:05 on the same day?",
        format: "number",
        expected: 8,
        tolerance: 1e-05,
        explanation: "Three minutes to nine plus five more gives eight.",
        hint: "Break the interval at the hour.",
      },
    ],
    transferQuestions: [
      {
        id: "clean-arrival-times-transfer-1",
        prompt: "A parcel is overdue at ten minutes or more. Due at 13:55, it arrives at 14:05. Which label applies?",
        options: ["Unknown", "Overdue", "Within allowance"],
        correct: 1,
        feedback: ["Both valid clocks are present on the same day.", "The delay equals the inclusive cutoff.", "The last allowed whole minute was nine."],
      },
      {
        id: "clean-arrival-times-transfer-2",
        prompt: "Which response preserves an invalid clock of 25:12 for audit?",
        options: ["Log the ID and seek correction", "Wrap to 01:12", "Replace with planned time"],
        correct: 0,
        feedback: ["The source can be checked before reporting.", "That assumes an undocumented date change.", "That creates a false punctual event."],
      },
    ],
    reviewQuestions: [
      {
        id: "clean-arrival-times-review-1",
        prompt: "A 17:04 reading for 17:05 gives what signed delay in minutes?",
        format: "number",
        expected: -1,
        tolerance: 1e-05,
        explanation: "Recorded minus planned is negative for an early trip.",
        hint: "Subtract the planned clock from the actual one.",
      },
    ],
  },
  "join-arrivals": {
    retrievalQuestions: [
      {
        id: "join-arrivals-recall-1",
        prompt: "Which join keeps schedules without a reading?",
        options: ["Readings LEFT JOIN schedule", "Schedule LEFT JOIN readings", "Schedule INNER JOIN readings"],
        correct: 1,
        feedback: ["That preserves the readings side.", "Unmatched schedules receive NULL reading fields.", "An inner join requires a match."],
      },
      {
        id: "join-arrivals-recall-2",
        prompt: "A schedule has four trips. One has two readings and three have none. How many raw left join rows result?",
        format: "number",
        expected: 5,
        tolerance: 1e-05,
        explanation: "Two matches plus three unmatched rows gives five.",
        hint: "Each unmatched schedule still appears once.",
      },
    ],
    transferQuestions: [
      {
        id: "join-arrivals-transfer-1",
        prompt: "A customer table needs one latest address per customer. Higher revisions are newer. Which ranking works?",
        options: ["Rank revisions globally", "Partition by revision", "Partition by customer and sort revision descending"],
        correct: 2,
        feedback: ["Only one customer gets position one.", "Customers sharing a revision compete for rank.", "Each customer has a newest revision in position one."],
      },
      {
        id: "join-arrivals-transfer-2",
        prompt: "Seven orders have five matched receipts after ranking, each on a different order. What does COUNT(receipt_id) give if unmatched IDs are NULL?",
        format: "number",
        expected: 5,
        tolerance: 1e-05,
        explanation: "Only five IDs are present.",
        hint: "COUNT of a column skips NULLs.",
      },
    ],
    reviewQuestions: [
      {
        id: "join-arrivals-review-1",
        prompt: "Where should the winner test go to preserve unmatched schedules in a left join?",
        options: ["In the join condition", "In WHERE with position equal to one", "In the final ORDER BY alone"],
        correct: 0,
        feedback: ["The match is restricted while all schedules survive.", "NULL positions fail that condition.", "Sorting cannot remove duplicate matches."],
      },
    ],
  },
  "compare-late-rates": {
    retrievalQuestions: [
      {
        id: "compare-late-rates-recall-1",
        prompt: "A rate moves from 20% to 35%. What is the signed change in percentage points?",
        format: "number",
        expected: 15,
        tolerance: 1e-05,
        explanation: "35 minus 20 gives 15 points.",
        hint: "Subtract the baseline percentage.",
      },
      {
        id: "compare-late-rates-recall-2",
        prompt: "What divides a point change to give relative growth when both are in percentage units?",
        options: ["The original percentage", "The final percentage", "The number of groups"],
        correct: 0,
        feedback: ["Relative growth uses the starting level.", "That compares against the endpoint.", "Group count does not measure the starting rate."],
      },
    ],
    transferQuestions: [
      {
        id: "compare-late-rates-transfer-1",
        prompt: "A store had 3 returns in 10 sales, then 4 in 20. What is the signed change in percentage points?",
        format: "number",
        expected: -10,
        tolerance: 1e-05,
        explanation: "20% minus 30% is −10 points.",
        hint: "Compute each week’s fraction before subtracting.",
      },
      {
        id: "compare-late-rates-transfer-2",
        prompt: "A factory changed its defect cutoff between months. How can it isolate the monthly difference?",
        options: ["Use each month’s preferred rule", "Pool both months", "Reclassify both months with the same rule"],
        correct: 2,
        feedback: ["The outcome definition would still vary.", "Pooling removes the time comparison.", "One definition keeps the comparison interpretable."],
      },
    ],
    reviewQuestions: [
      {
        id: "compare-late-rates-review-1",
        prompt: "From 0% to 8%, which result can you report?",
        options: ["No measurable change", "An eight-point increase", "Eight percent relative growth"],
        correct: 1,
        feedback: ["Both endpoints are known.", "Subtraction works at a zero baseline.", "Relative growth divides by zero here."],
      },
    ],
  },
  "bound-missing-arrivals": {
    retrievalQuestions: [
      {
        id: "bound-missing-arrivals-recall-1",
        prompt: "Three known late trips and two blanks among ten schedules give what upper late percentage?",
        format: "number",
        expected: 50,
        tolerance: 1e-05,
        explanation: "At most five of ten are late.",
        hint: "Include every blank in the late numerator.",
      },
      {
        id: "bound-missing-arrivals-recall-2",
        prompt: "What does a missing-outcome range describe?",
        options: ["The probability a clock failed", "Possible shares for the fixed schedule", "A forecast interval for tomorrow"],
        correct: 1,
        feedback: ["The range concerns lateness outcomes.", "It enumerates extreme completions of existing gaps.", "No future sampling model was used."],
      },
    ],
    transferQuestions: [
      {
        id: "bound-missing-arrivals-transfer-1",
        prompt: "A class has 20 submissions, 12 passes and four ungraded. What is the minimum pass percentage across all submissions?",
        format: "number",
        expected: 60,
        tolerance: 1e-05,
        explanation: "Twelve confirmed passes divided by twenty gives 60%.",
        hint: "Use the full roster and assume no extra passes.",
      },
      {
        id: "bound-missing-arrivals-transfer-2",
        prompt: "An earlier defect share lies between 10% and 20%, the later share between 25% and 40%. What is the smallest possible increase in points?",
        format: "number",
        expected: 5,
        tolerance: 1e-05,
        explanation: "The later low minus the earlier high gives five.",
        hint: "Choose the closest feasible endpoints.",
      },
    ],
    reviewQuestions: [
      {
        id: "bound-missing-arrivals-review-1",
        prompt: "If all recorded trips are punctual and two times are missing, what remains possible?",
        options: ["Both missing trips could be late", "The full schedule must be punctual", "The observed denominator includes the blanks"],
        correct: 0,
        feedback: ["Recorded outcomes do not constrain the two blanks.", "That assumes both missing results.", "Those times are unknown."],
      },
    ],
  },
  "chart-route-reliability": {
    retrievalQuestions: [
      {
        id: "chart-route-reliability-recall-1",
        prompt: "Which bar label best communicates the observed rate?",
        options: ["50% of service", "Two late", "2 of 4 recorded late (50%)"],
        correct: 2,
        feedback: ["Service could mean scheduled trips or routes.", "Readers lack the denominator.", "It includes both counts and the population."],
      },
      {
        id: "chart-route-reliability-recall-2",
        prompt: "Where should a rate bar start so length is proportional to the rate, in percent?",
        format: "number",
        expected: 0,
        tolerance: 1e-05,
        explanation: "Zero makes bar length proportional to the rate.",
        hint: "Imagine the length of a bar for zero events.",
      },
    ],
    transferQuestions: [
      {
        id: "chart-route-reliability-transfer-1",
        prompt: "A clinic chart shows 1/2 and 20/40 missed visits. What should its text equivalent say?",
        options: ["The larger clinic has a higher rate", "The smaller clinic is more reliable", "Equal rates with very different counts"],
        correct: 2,
        feedback: ["The numerator increased alongside the denominator.", "The two observed proportions match.", "Both are half, but one case changes the smaller group much more."],
      },
      {
        id: "chart-route-reliability-transfer-2",
        prompt: "Two shifts have 1/2 and 1/8 rejects. What pooled percent of inspected parts failed?",
        format: "number",
        expected: 20,
        tolerance: 1e-05,
        explanation: "Two rejects among ten parts gives 20%.",
        hint: "Pool counts before dividing.",
      },
    ],
    reviewQuestions: [
      {
        id: "chart-route-reliability-review-1",
        prompt: "Why pair weeks within a route and period?",
        options: ["To remove missing outcomes", "To expose changes hidden in aggregate rates", "To force equal sample sizes"],
        correct: 1,
        feedback: ["A chart cannot recover lost readings.", "Group sizes can shift and move the total.", "Displaying pairs cannot change coverage."],
      },
    ],
  },
  "forecast-arrivals": {
    retrievalQuestions: [
      {
        id: "forecast-arrivals-recall-1",
        prompt: "Which rows fit the historical probabilities?",
        options: ["Recorded outcomes before the reserved days", "All rows including later labels", "Only future trips"],
        correct: 0,
        feedback: ["These were available when making forecasts.", "Later labels leak evaluation information.", "Those are reserved for scoring."],
      },
      {
        id: "forecast-arrivals-recall-2",
        prompt: "What percentage does a pooled model learn from 2/5 and 1/10 late?",
        format: "number",
        expected: 20,
        tolerance: 1e-05,
        explanation: "Three late out of fifteen observed gives 20%.",
        hint: "Add numerators and denominators independently.",
      },
    ],
    transferQuestions: [
      {
        id: "forecast-arrivals-transfer-1",
        prompt: "A new shop has no past orders. The sales model uses a pooled fallback. What estimate applies?",
        options: ["Its first evaluation week rate", "The historical all-shop rate", "Zero"],
        correct: 1,
        feedback: ["That uses future outcomes.", "An empty group has no defined empirical rate.", "No history differs from observed zero events."],
      },
      {
        id: "forecast-arrivals-transfer-2",
        prompt: "A region has 2 late orders in 8 observed, plus 2 unknown. What percent does the observed group rule predict?",
        format: "number",
        expected: 25,
        tolerance: 1e-05,
        explanation: "Use 2/8 because only eight outcomes are available.",
        hint: "Exclude unknowns from both counts.",
      },
    ],
    reviewQuestions: [
      {
        id: "forecast-arrivals-review-1",
        prompt: "Which field is valid for a pre-trip forecast?",
        options: ["Final delay", "Correction timestamp after arrival", "Published route"],
        correct: 2,
        feedback: ["It reveals the outcome.", "It becomes available too late.", "The schedule is known before departure."],
      },
    ],
  },
  "score-reserved-days": {
    retrievalQuestions: [
      {
        id: "score-reserved-days-recall-1",
        prompt: "A forecast of 0.8 meets outcome 1. What is its squared loss?",
        format: "number",
        expected: 0.04,
        tolerance: 1e-05,
        explanation: "The gap is −0.2 and its square is 0.04.",
        hint: "Square the difference between 0.8 and 1.",
      },
      {
        id: "score-reserved-days-recall-2",
        prompt: "Which result wins a Brier comparison on identical cases?",
        options: ["The smaller mean loss", "The larger mean loss", "The higher predicted probability"],
        correct: 0,
        feedback: ["Smaller errors give smaller squared distances.", "That indicates larger average penalties.", "A high probability can be costly on a negative outcome."],
      },
    ],
    transferQuestions: [
      {
        id: "score-reserved-days-transfer-1",
        prompt: "A rain forecast of 0.6 is issued twice. It rains once. What is the mean binary Brier score?",
        format: "number",
        expected: 0.26,
        tolerance: 1e-05,
        explanation: "Average 0.16 and 0.36 to obtain 0.26.",
        hint: "Calculate one loss per day, then average.",
      },
      {
        id: "score-reserved-days-transfer-2",
        prompt: "Two forecasters have different sets of scored deliveries. What comparison should you request?",
        options: ["Rescore on shared labeled cases and report exclusions", "Rank their current averages", "Count missing labels as successes"],
        correct: 0,
        feedback: ["This holds case difficulty fixed between methods.", "Different delivery mixes could explain the gap.", "Unknown outcomes cannot justify extra successes."],
      },
    ],
    reviewQuestions: [
      {
        id: "score-reserved-days-review-1",
        prompt: "A probability of 0.3 meets outcome zero. What is its squared loss?",
        format: "number",
        expected: 0.09,
        tolerance: 1e-05,
        explanation: "0.3 squared is 0.09.",
        hint: "Subtract zero and square the probability.",
      },
    ],
  },
  "test-a-schedule": {
    retrievalQuestions: [
      {
        id: "test-a-schedule-recall-1",
        prompt: "What makes an unchanged service a useful comparison?",
        options: ["The same route name", "Receiving the same timetable change", "Similar prior trends and shared calendar shocks"],
        correct: 2,
        feedback: ["A label alone gives no trend evidence.", "Both services would then be exposed.", "It can approximate how the pilot route might have changed anyway."],
      },
      {
        id: "test-a-schedule-recall-2",
        prompt: "Pilot lateness changes by −12 points and comparison lateness by −5. What is the difference in changes, pilot minus comparison?",
        format: "number",
        expected: -7,
        tolerance: 1e-05,
        explanation: "Subtracting −5 from −12 gives −7.",
        hint: "Subtract the signed comparison change.",
      },
    ],
    transferQuestions: [
      {
        id: "test-a-schedule-transfer-1",
        prompt: "A school changes tutoring while only that school also adds study time. What limits the comparison with another school?",
        options: ["The observations cover the same dates", "The extra study time could affect results", "Both schools use the same exam"],
        correct: 1,
        feedback: ["Aligned dates reduce calendar differences.", "It changes alongside tutoring in the participating school.", "A common measure helps comparison."],
      },
      {
        id: "test-a-schedule-transfer-2",
        prompt: "Signups rise from 20% to 35% at a pilot store and from 10% to 18% elsewhere. What is the pilot change minus the other change in points?",
        format: "number",
        expected: 7,
        tolerance: 1e-05,
        explanation: "Fifteen minus eight gives seven.",
        hint: "Find two point differences before comparing them.",
      },
    ],
    reviewQuestions: [
      {
        id: "test-a-schedule-review-1",
        prompt: "Why track actual arrival clocks after changing a published target?",
        options: ["A forecast score proves rider benefit", "A later target could mask unchanged journeys", "Clocks establish random assignment"],
        correct: 1,
        feedback: ["Prediction accuracy cannot establish intervention effects.", "The same arrival can look more punctual after relabeling.", "Times cannot verify the assignment process."],
      },
    ],
  },
  "investigate-bus-reliability": {
    retrievalQuestions: [
      {
        id: "investigate-bus-reliability-recall-1",
        prompt: "What establishes a sole priority under the largest-increase rule?",
        options: ["Its minimum increase exceeds every other maximum", "Its current observed rate is highest", "It has the most missing trips"],
        correct: 0,
        feedback: ["No completion of missing outcomes could reverse that ranking.", "The rule compares changes across all schedules.", "Missing counts alone do not establish an increase."],
      },
      {
        id: "investigate-bus-reliability-recall-2",
        prompt: "What makes a memo recommendation revisable?",
        options: ["A table without a decision rule", "A stronger adjective about confidence", "A named observation and how it would affect the decision"],
        correct: 2,
        feedback: ["Numbers alone leave the next action unclear.", "Wording cannot close evidence gaps.", "Reviewers know which evidence to obtain next."],
      },
    ],
    transferQuestions: [
      {
        id: "investigate-bus-reliability-transfer-1",
        prompt: "One warehouse has a confirmed 20-point increase in losses. Another ranges from 5 to 20. Which memo is supported?",
        options: ["The first must lead alone", "The second must lead", "Start with the first and check whether the second ties"],
        correct: 2,
        feedback: ["The second could reach 20.", "Its upper bound only equals the first.", "The confirmed increase cannot be exceeded, but equality remains possible."],
      },
      {
        id: "investigate-bus-reliability-transfer-2",
        prompt: "A library forecast improved after splitting by branch. What supports changing branch hours?",
        options: ["Only the number of model inputs", "A separate trial comparing visits against unchanged branches", "Only the lower prediction loss"],
        correct: 1,
        feedback: ["More inputs do not measure visitor impact.", "It directly studies the proposed intervention.", "Forecast quality cannot show the effect of new hours."],
      },
    ],
    reviewQuestions: [
      {
        id: "investigate-bus-reliability-review-1",
        prompt: "Which evidence helps a reviewer reproduce the investigation?",
        options: ["Original inputs, commands, rules and resulting counts", "A cropped chart without labels", "A recommendation without the analysis"],
        correct: 0,
        feedback: ["These let a reviewer trace the memo back to records.", "The denominator and threshold are missing.", "The calculations cannot be verified."],
      },
    ],
  },
} satisfies Record<string, Checks>;

export const analyticsEvidence = {
  "audit-arrivals": [{
    objective: "audit-arrivals",
    recallItem: "audit-arrivals-recall-1",
    transferItem: "audit-arrivals-transfer-1",
    artifact: "A count ledger for eight groups.",
    criterion: "Show the row key and verify that observed plus missing equals scheduled in every group.",
    project: {"project": "analytics-study", "criterion": "audit"},
  }],
  "clean-arrival-times": [{
    objective: "clean-arrival-times",
    recallItem: "clean-arrival-times-recall-1",
    transferItem: "clean-arrival-times-transfer-1",
    artifact: "A cleaning log with boundary tests.",
    criterion: "Show the input, rule and result for an early, exact-boundary, blank and malformed reading.",
    project: {"project": "analytics-study", "criterion": "audit"},
  }],
  "join-arrivals": [{
    objective: "join-arrivals",
    recallItem: "join-arrivals-recall-1",
    transferItem: "join-arrivals-transfer-1",
    artifact: "A before-and-after SQL audit.",
    criterion: "Report rows, unique schedule IDs and recorded times for both views and explain the correction rule.",
    project: {"project": "analytics-study", "criterion": "audit"},
  }],
  "compare-late-rates": [{
    objective: "compare-late-rates",
    recallItem: "compare-late-rates-recall-1",
    transferItem: "compare-late-rates-transfer-1",
    artifact: "A two-week rate comparison.",
    criterion: "Give both fractions, the threshold and the signed change in percentage points for each group.",
    project: {"project": "analytics-study", "criterion": "comparison"},
  }],
  "bound-missing-arrivals": [{
    objective: "bound-missing-arrivals",
    recallItem: "bound-missing-arrivals-recall-1",
    transferItem: "bound-missing-arrivals-transfer-1",
    artifact: "A four-row table of possible changes.",
    criterion: "Use scheduled denominators at both extremes and identify the exact condition for a tie.",
    project: {"project": "analytics-study", "criterion": "uncertainty"},
  }],
  "chart-route-reliability": [{
    objective: "chart-route-reliability",
    recallItem: "chart-route-reliability-recall-1",
    transferItem: "chart-route-reliability-transfer-1",
    artifact: "A labeled chart and text equivalent.",
    criterion: "Pair weeks within each route and period, show late and recorded counts, and explain the most important gap in words.",
    project: {"project": "analytics-study", "criterion": "comparison"},
  }],
  "forecast-arrivals": [{
    objective: "forecast-arrivals",
    recallItem: "forecast-arrivals-recall-1",
    transferItem: "forecast-arrivals-transfer-1",
    artifact: "A forecast sheet frozen before evaluation.",
    criterion: "Give the pooled rate, each group estimate, the fallback and the fields available before arrival.",
    project: {"project": "analytics-study", "criterion": "prediction"},
  }],
  "score-reserved-days": [{
    objective: "score-reserved-days",
    recallItem: "score-reserved-days-recall-1",
    transferItem: "score-reserved-days-transfer-1",
    artifact: "A reserved-day scorecard.",
    criterion: "Show a hand calculation, both average losses, the scored fraction and the location of unobserved outcomes.",
    project: {"project": "analytics-study", "criterion": "prediction"},
  }],
  "test-a-schedule": [{
    objective: "test-a-schedule",
    recallItem: "test-a-schedule-recall-1",
    transferItem: "test-a-schedule-transfer-1",
    artifact: "A schedule trial protocol.",
    criterion: "Specify the intervention, comparison service, time window, metric, coverage check and one alternative explanation.",
    project: {"project": "analytics-study", "criterion": "decision"},
  }],
  "investigate-bus-reliability": [{
    objective: "investigate-bus-reliability",
    recallItem: "investigate-bus-reliability-recall-1",
    transferItem: "investigate-bus-reliability-transfer-1",
    artifact: "A one-page investigation memo.",
    criterion: "Name the first investigation, quantify its evidence, describe a tie condition and propose a separate schedule test.",
    project: {"project": "analytics-study", "criterion": "decision"},
  }],
} satisfies Record<string, ObjectiveEvidence[]>;
