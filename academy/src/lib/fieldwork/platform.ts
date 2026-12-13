import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  architect: {
    role: "AI solutions architects turn a promise to users into a system a team can operate. For a captioning service, the promise might be that editors receive every draft before the next broadcast, even if a machine fails.",
    firstBuild: "Draw an upload form, a waiting list, a transcription worker and an editor’s inbox. Move three numbered cards through them. Stop the worker after saving a draft but before marking the job done. Decide how a replacement recognizes the saved draft.",
    dailyWork: "Check yesterday’s busiest interval with operations. Trace one late draft through the queue, transcription and delivery logs. Ask editors which delays matter, then price a change and agree on who can reverse it.",
    evaluation: "Measure the fraction of uploads delivered on time, the oldest outstanding job, duplicate drafts and cost per usable draft. Sample transcription quality separately. A fast draft still consumes editing time if names are wrong.",
    pitfalls: [
      "Timing only completed jobs makes a stalled queue look healthy. Start the clock at upload and include unfinished jobs when their deadlines pass.",
      "Two worker pools can fail together if both need the same storage service. Draw shared dependencies and rehearse losing access to one."
    ],
    exercise: {
      title: "Clear the queue before the next broadcast",
      setup: "A newsroom starts with an empty queue. At the start of each of minutes 1 through 4, 90 clips arrive. From minute 5 onward, 30 arrive each minute. Three workers each finish 30 clips per minute, but one is offline throughout. The queue holds 100 waiting clips after workers take their assignments. Excess clips are lost. A spare worker can start at minute 2 for six credits per whole minute. Spend at most 18 credits, lose nothing and finish minute 6 with an empty queue.",
      tasks: [
        "Track waiting clips minute by minute without a spare. Mark the first overflow and count the losses.",
        "Try starting the spare at minute 2. Find the shortest continuous rental that meets both requirements.",
        "Prove that a cheaper rental cannot work. Specify a queue reading that would tell operations the plan is falling behind."
      ],
      result: "Rent the spare for minutes 2 and 3 at a total of 12 credits. The queue peaks at 60 and clears at the end of minute 6.",
      explanation: "Add arrivals to the previous queue and subtract available slots, stopping at zero. Without help, 30, 60, 90 and then 120 clips need to wait. Only 100 fit, losing 20. With the spare, the six closing counts are 30, 30, 30, 60, 30 and zero. Demand totals 420 clips against 360 surviving slots. The gap requires two extra worker minutes. More than 30 waiting after minute 3 warrants investigation since the remaining capacity has no slack.",
      extension: "Delay the spare until minute 4. Check whether the same rental still works and how close the queue gets to overflowing.",
      extensionAnswer: "Rent the spare for minutes 4 and 5 at the same cost of 12 credits. The closing queues are 30, 60, 90, 90, 30 and 0. At minute 4 the three workers take all 90 arrivals, leaving the backlog unchanged. The peak leaves 10 waiting spaces free. No clips are lost and the queue clears on time."
    },
    portfolio: [
      "Build a queue simulator. Supply one command that replays both staffing plans and verifies every minute that arrivals to date equal completions plus waiting clips plus losses.",
      "Prototype a draft inbox keyed by clip ID. Interrupt delivery after saving, restart twice and verify that each accepted clip has exactly one visible draft.",
      "Write an operator drill with a named decision owner. Replay an extra 30 arrivals in minute 3, trigger the alert and demonstrate recovery within the original budget using a third rental minute."
    ]
  },
  dataeng: {
    role: "Data engineers build the route from source records to model inputs. A warehouse keeps history for analysis. A feature store gives training jobs and live predictions a shared definition of a value such as parcels sorted per depot in ten minutes.",
    firstBuild: "Write four parcel scans on paper, each with a scan ID, depot and minute. Group them by depot and five-minute interval. Copy the latest completed count for each depot onto an index card. The cards model a fast online lookup.",
    dailyWork: "Compare incoming scan totals with stored rows. Investigate late batches, rebuild affected intervals and check that the serving system received each update. Keep the feature definition and source batch IDs alongside every published value.",
    evaluation: "Measure how long updates take to reach serving, how many expected depots have values and how often live lookups disagree with the warehouse for the same version and publication time.",
    pitfalls: [
      "Joining scans to a depot directory with two active rows per depot doubles the count. Test that each scan matches exactly one directory row.",
      "Skipping empty intervals leaves yesterday’s count online. Publish zero when the source confirms an empty interval and mark an unconfirmed interval as missing."
    ],
    exercise: {
      title: "Repair a rolling count without rewriting a prediction",
      setup: "Depot Pine records 4, 7 and 3 scans in consecutive five-minute intervals ending at minutes 5, 10 and 15. Each interval includes its start and excludes its end. At minutes 10 and 15, publish the sum of the last two completed intervals immediately. At minute 17, two additional scans from minutes 6 and 9 arrive. Publish corrections immediately. The online store keeps the greatest interval end, breaking ties by latest publication. A delayed copy of the original minute 15 update reaches it at minute 18.",
      tasks: [
        "Draw a warehouse table with one row per depot, interval end and publication minute. Enter the original ten-minute totals.",
        "Identify the five-minute bucket to rebuild. Append both corrected totals and select the online row after the delayed copy.",
        "Reconstruct the values served at minutes 16 and 19. Explain what goes wrong if a training query always uses the newest correction."
      ],
      result: "Pine served 10 at minute 16 and 12 at minute 19. Keep all four warehouse rows.",
      explanation: "The original sums are 4 plus 7 and 7 plus 3, giving 11 and 10. Both late scans belong to the middle bucket, raising 7 to 9. At minute 17 append 13 for end 10 and 12 for end 15. The delayed copy has publication minute 15, so it loses the tie at end 15. For training, first exclude publications after the prediction, then apply the online ordering. Using 12 at minute 16 would leak two unseen scans.",
      extension: "Move the second late scan to exactly minute 10. Recalculate both corrections and explain why only one of the two corrected totals changes.",
      extensionAnswer: "Minute 10 starts the third bucket. The late scans now raise the middle bucket to 8 and the last to 4. At minute 17 publish 4 + 8 = 12 for end 10 and 8 + 4 = 12 for end 15. The first total falls from 13 because its window excludes minute 10. The second still includes both late scans."
    },
    portfolio: [
      "Create a warehouse migration with a unique key on depot, interval end, definition version and publication minute. Load Pine into an empty database twice and verify four unchanged rows.",
      "Implement a streaming publisher with a persistent checkpoint. Stop after the first correction, restart from the saved position and compare the final online row with an uninterrupted replay.",
      "Introduce a five-minute feature alongside the ten-minute version. Replay Pine through minute 19 and verify independent lookups return 3 and 12 respectively. Switch back and confirm older predictions remain reproducible."
    ]
  }
};
