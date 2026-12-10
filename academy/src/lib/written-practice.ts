import type { WrittenPracticeItem } from "./practice";

export const writtenPractice: (WrittenPracticeItem & { lesson: string })[] = [
  {
    id: "write-sampling-plan", lesson: "sampling-gaps",
    prompt: "A community centre surveys people who attend its weekday morning classes. It wants to set hours for everyone it serves. Name an experience the survey might miss and propose a change to the sampling plan.",
    example: "People working during weekday mornings may be absent from the survey. The centre could collect responses at weekend and evening sessions and invite recent visitors who cannot attend classes. It should report who still could not be reached.",
    criteria: ["I named an affected group that the current sampling method can miss.", "I proposed a way to reach that group or check whether it is missing.", "I stated what would still be uncertain."],
  },
  {
    id: "write-private-prompt-test", lesson: "safe-prompting",
    prompt: "A volunteer has private attendance notes and wants help writing an event reminder. Draft a safe approach and explain how the volunteer could verify that the reminder is accurate.",
    example: "Give the assistant the public date, venue, purpose, and desired tone. Use a placeholder for recipient names and omit the attendance notes. Compare the draft with the official event listing before sending it.",
    criteria: ["I identified the information the task actually needs.", "I kept personal observations and identifiers out of the input.", "I named an independent reference and what I would check against it."],
  },
  {
    id: "write-pilot-limits", lesson: "audit-an-ai-use-case",
    prompt: "A fictional visitor assistant answers routine hours correctly but invents details for special-event bookings. Recommend a pilot scope and a condition that would stop the pilot.",
    example: "Use it only for routine hours backed by the published schedule. Send special bookings to staff. Compare results with the current schedule page and pause if the assistant gives an unsupported opening time during the pilot.",
    criteria: ["My scope follows an observed strength and excludes the observed failure.", "I identified a reference or baseline for assessing performance.", "I proposed an observable stop condition and an action."],
  },
  {
    id: "write-endpoint-leakage", lesson: "prevent-data-leakage",
    prompt: "A team predicts returns when orders ship. In training it uses the final refund amount. Several orders belong to the same buyer. Explain one leakage issue and propose a split for a model intended for new buyers.",
    example: "The final refund is observed after shipping and could disclose the target at training time. Remove it from the feature list and reserve whole buyers so no buyer appears in both training and test sets.",
    criteria: ["I identified after-the-fact information.", "I explained the point in time when the feature is unavailable.", "I proposed a split that keeps each buyer’s records together."],
  },
  {
    id: "write-review-budget", lesson: "evaluate-classifier",
    prompt: "Policy A flags 18 cases and finds 12 positives. Policy B flags 10 and finds 9 positives on the same development set. Staff can review at most 10 cases. Recommend a policy for further evaluation and name the trade-off.",
    example: "Take B to final testing because it fits capacity on these cases. Its precision is 9/10 compared with 12/18, but it finds three fewer positives on the same cases. Freeze the policy before evaluating a separate held-out set.",
    criteria: ["I used the review limit to justify a policy.", "I identified the trade-off in found positives or missed cases.", "I kept an independent batch for the final check."],
  },
  {
    id: "write-service-recovery", lesson: "plan-for-deployment-failures",
    prompt: "A new inspection service is returning a rising share of validation errors after a sensor update. Set a trigger, name who should act, and propose a recovery check.",
    example: "If invalid requests exceed the agreed rate for two review windows, the service owner should pause automated decisions and restore the prior compatible route or manual inspection. Replay a small set of valid and invalid requests and verify that the recovery follows the input contract.",
    criteria: ["I described a measurable trigger.", "I named an owner and a fallback action.", "I proposed a check that verifies the recovered service or manual process."],
  },
];
