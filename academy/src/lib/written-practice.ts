import { writing as agentsWriting } from "./agents-questions.ts";
import { writing as roboticsWriting } from "./robotics-questions.ts";
import { writing as safetyWriting } from "./safety-questions.ts";
import { writing as edgeWriting } from "./edge-questions.ts";
import { writing as mediaWriting } from "./media-questions.ts";
import { writing as domainWriting } from "./domain-questions.ts";
import { writing as architectWriting } from "./architect-questions.ts";
import { writing as dataengWriting } from "./dataeng-questions.ts";
import { writing as genaiWriting } from "./genai-assessments.ts";
import { writing as mlopsWriting } from "./mlops-assessments.ts";
import { writing as visionWriting } from "./vision-assessments.ts";
import { writing as nlpWriting } from "./nlp-assessments.ts";
import { writing as productWriting } from "./product-assessments.ts";
import { writing as researchWriting } from "./research-assessments.ts";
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
  {
    id: "write-join-audit", lesson: "join-arrivals",
    prompt: "The schedule has 300 trips. After adding arrival times with a left join, you count 309 rows. Explain how this could happen and how to check the repair.",
    example: "Several readings might match one trip. Count matches per scheduled trip ID, inspect repeats and use a documented rule to select a valid reading. Check that the joined table has exactly the 300 distinct scheduled IDs once each. Keep missing times visible.",
    criteria: ["I gave a reason one trip could appear more than once.", "I specified how to resolve repeated matches.", "I checked unique IDs and kept unmatched trips."],
  },
  {
    id: "write-arrival-bounds", lesson: "bound-missing-arrivals",
    prompt: "Of 100 scheduled trips, 15 ran late and 12 lack readings. The route is flagged if more than 20% ran late. Explain the decision to the operator.",
    example: "Between 15 and 27 of 100 trips were late. We cross the threshold if at least six missing trips ran late. Check dispatch records before making the call.",
    criteria: ["I used all scheduled trips as the denominator.", "I computed the two extreme rates.", "I described what extra evidence would resolve the decision."],
  },
  {
    id: "write-schedule-trial", lesson: "test-a-schedule",
    prompt: "A new timetable starts just as the school holidays begin. Delays fall. Describe a trial to test whether the timetable helped.",
    example: "Assign comparable routes at random to the new or old timetable during the same weeks. Compare late shares under the same definition, reporting missing measurements and checking whether routes share vehicles.",
    criteria: ["I explained how to create comparison groups.", "I controlled the calendar period and outcome definition.", "I named a risk to the comparison."],
  },
  {
    id: "write-axis-check", lesson: "trace-image-axes",
    prompt: "A loader returns 16 images as [16, 32, 32, 3]. A model expects channels before height and width. Describe a conversion and a check that would catch a silent mix-up.",
    example: "Move the last axis to position one to get [16, 3, 32, 32]. Check that image 2 at row 4, column 5, channel 1 now appears at [2, 1, 4, 5]. A plain reshape could scramble pixel identities.",
    criteria: ["I identified the channel axis.", "I preserved the other axes in order.", "I checked one indexed value across the conversion."],
  },
  {
    id: "write-stop-rule", lesson: "compare-loss-curves",
    prompt: "Training loss falls every epoch. Validation loss reaches its minimum at epoch four and then rises for six epochs. Choose a checkpoint and describe your next check.",
    example: "Restore epoch four using the validation minimum. The widening gap suggests overfitting. Freeze that choice and measure the selected checkpoint once on reserved batches.",
    criteria: ["I chose a checkpoint by validation evidence.", "I explained the widening gap.", "I kept final batches separate from checkpoint selection."],
  },
  {
    id: "write-inference-budget", lesson: "profile-inference",
    prompt: "A smaller network processes 80 images per second and a larger one processes 105 on the same machine. The application handles one request at a time. What should you measure before choosing?",
    example: "Throughput can hide time spent waiting for a batch. Time single-image requests after warmup on the target device, include preprocessing, and compare the 95th percentile against the response deadline. Also check accuracy on the same held-out images.",
    criteria: ["I distinguished throughput from latency.", "I matched the timing protocol to actual requests.", "I kept a quality check alongside speed."],
  },
  ...genaiWriting,
  ...mlopsWriting,
  ...visionWriting,
  ...nlpWriting,
  ...productWriting,
  ...researchWriting,
  ...agentsWriting,
  ...roboticsWriting,
  ...safetyWriting,
  ...edgeWriting,
  ...mediaWriting,
  ...domainWriting,
  ...architectWriting,
  ...dataengWriting,
];
