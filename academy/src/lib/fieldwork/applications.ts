import type { Fieldwork } from "./types.ts";

export const guides: Record<string, Fieldwork> = {
  genai: {
    role: "An AI application engineer connects a language model to changing information. In retrieval-augmented generation (RAG), the application finds relevant passages and gives them to the model as evidence. You decide when that evidence is good enough to answer.",
    firstBuild: "Write two versions of a festival schedule. Look up a band by name and fill in a sentence with its stage, start time and schedule revision. Save the reply for reuse, then move the band and ask again.",
    dailyWork: "Follow a schedule edit from publication through search to the visitor’s screen. Run a known question with saved replies enabled and again with them disabled. Compare source revisions before changing a prompt.",
    evaluation: "Monitor the share of requests that get a current, supported answer. Break it down by saved and freshly generated replies. Track time since publication, handoffs and model calls per minute alongside it.",
    pitfalls: [
      "A search dashboard can look perfect while visitors see yesterday’s schedule. Requests answered from a cache may never reach search.",
      "A single question can need two passages. If the time comes from the lineup and the location from a map, an edit to either source can invalidate the answer."
    ],
    exercise: {
      title: "The stage moved ten minutes before doors opened",
      setup: "At the start of a minute, 100 distinct questions arrive. The cache serves 60 replies, including 12 that name the old stage. The other 48 are current and correct. All 40 uncached questions retrieve current evidence and get correct answers. You can identify stale entries by revision before serving them. Each fresh answer needs one model call. The limit is 50 calls per minute. Every visitor must get a current answer or a handoff within the minute.",
      tasks: [
        "Score retrieval on requests that used search. Then score current answers across all visitors and calculate the stale share among cache hits.",
        "Compare clearing the entire cache with rejecting only stale entries. For each policy, find the minimum number of handoffs assuming fresh answers remain correct.",
        "Design a check that runs before a saved reply leaves the service. Decide what to do if the current revision cannot be verified."
      ],
      result: "Reject stale entries selectively. Serve 48 verified replies and generate 50 more. Hand off two requests.",
      explanation: "Search succeeded on 40 of 40 requests, yet only 88 of 100 visitors got current answers. Twelve of 60 cache hits were stale, or 20%. Clearing everything leaves 100 calls competing for 50 slots, forcing 50 handoffs. Selective rejection needs 40 plus 12 calls, two over budget. Compare every cited revision with the publication record. When that record is unavailable, hand off unless another trusted source confirms freshness.",
      extension: "Now replace the 12 stale requests with four copies each of three public questions. Recalculate demand if simultaneous duplicates share one in-progress call.",
      extensionAnswer: "Assume each group of four can reuse the same public answer at the current revision and the other 88 questions remain distinct. Three calls serve all 12 visitors, saving nine calls. Selective rejection needs 40 + 3 = 43 calls, leaving seven slots and no handoffs. Clearing the cache needs 48 + 40 + 3 = 91 calls. Serve the three groups and 47 single visitors within the 50-call limit, leaving 100 − 12 − 47 = 41 handoffs."
    },
    portfolio: [
      "Build a dependency map from answers to source revisions. Replay separate map and lineup edits. Assert that each edit invalidates every dependent reply and leaves unrelated replies reusable.",
      "Simulate a one-minute traffic burst with a fixed clock. Include the arrival list and a replay command that reproduces 98 current answers, two handoffs and zero stale replies.",
      "Create a monitoring drill with a deliberately outdated saved reply. Run the same probe through both routes and capture an alert identifying the affected revision without logging visitor text."
    ]
  },
  mlops: {
    role: "MLOps engineers make model releases repeatable and keep services running as data changes. For a search service, that includes the vector database where each passage has a numerical representation used to find similar text.",
    firstBuild: "Store three named points on paper at (1, 0), (2, 0) and (5, 0). Find the nearest point to the origin. Copy the list, delete the first point from the copy and compare the two answers.",
    dailyWork: "Review automated build results, inspect how far each search replica trails the update log and send test queries directly to each copy. Check whether slower responses coincide with an index rebuild.",
    evaluation: "Compare approximate search with an exhaustive scan of the same snapshot. Measure the fraction of exact neighbors recovered, response time under load and the delay before deleted records disappear from every serving copy.",
    pitfalls: [
      "Matching vector dimensions can hide a change in meaning. Pair the query encoder with the encoder used to build the index and test known neighbors.",
      "A high update number can hide a skipped deletion. Track the last uninterrupted sequence of applied events and retain deletion records so older writes cannot revive a passage."
    ],
    exercise: {
      title: "Switch search replicas without reviving a deleted exhibit",
      setup: "At event 80 a gallery index holds A1, B1 and C1. Letters identify exhibits and digits identify revisions. Event 81 replaces B1 with B2, 82 deletes A, 83 adds D1 and 84 replaces C1 with C2. Writes pause after 84. Replica East applied 81, 83 and 84. West applied 81 and 82. Both started at 80. Promotion requires both replicas to match the authoritative contents through event 84.",
      tasks: [
        "Replay the full log to get the expected live records. Write down each replica’s actual contents and its last uninterrupted event number.",
        "Calculate each replica’s gap from 84 and list the events actually missing. Explain why checking the largest event number would mislead the operator.",
        "Plan a repair using ordered replay from each uninterrupted checkpoint. Count replay attempts and verify the live records before switching traffic."
      ],
      result: "Hold the switch. Replay three events on East and two on West. Both must return only B2, C2 and D1.",
      explanation: "East holds A1, B2, C2 and D1. Its checkpoint is 81, three behind, although only 82 is missing. West holds B2 and C1 at 82, two behind and missing both 83 and 84. Replay 82 through 84 on East and 83 through 84 on West. Five attempts fill three missing events because East has already applied two. Make repeat writes harmless by recording applied event IDs. Confirm both checkpoints reach 84 and directly test that neither replica returns A.",
      extension: "Deliver a delayed copy of A1 after repair. Specify how the saved deletion at 82 prevents the earlier write from taking effect.",
      extensionAnswer: "Assume the delayed write carries its original event number. A1 was present by event 80, so its write predates the deletion at 82. On each replica, keep a deletion record for A at 82 and reject any write to A with an event number at or below 82 before indexing it. Replay A1 and verify that A stays absent, B2, C2 and D1 remain live, and both checkpoints stay at 84."
    },
    portfolio: [
      "Build a Docker image containing a tiny search service and a fixed test index. Document the build and run commands. A fresh container must reproduce the expected neighbors and reject an incompatible encoder.",
      "Add a continuous integration job that rebuilds both replicas from the event fixture. Drop event 82 in one run and restore it in another. Save the failed and passing checks for promotion.",
      "Automate delivery to a local staging endpoint. Replay a fixed query stream during the switch, log the serving revision per request and verify no missing responses or deleted exhibits after promotion."
    ]
  }
};
