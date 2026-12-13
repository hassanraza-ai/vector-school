import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

export const bank = {
  "architect-scope": checks("architect-scope",
    [["Which comparison isolates the effect of ranking?",["Supplier benchmark","Local on identical queries","Last season’s totals"],1,["Its labels may differ.","This fixes the workload.","The query mix may differ."]],
     ["Who decides which cards may display?",["Remote scorer","Visitor","Current public catalog"],2,["Relevance alone gives no permission.","A request does not confer approval.","It records staff approval."]]],
    [["A library has exact shelf codes and free text. Which route preserves exactness?",["Resolve codes by key","Rank every input","Rank only codes"],0,["This avoids substitutions.","A similar key may win.","Codes already identify records."]],
     ["Overall hits rise but code hits fall. What reveals the conflict?",["Monthly calls","Mean response time","Hits by request kind"],2,["Volume omits outcomes.","Speed omits accuracy.","This exposes the smaller regression."]]],
    ["A returned ID has disappeared locally. What should happen?",["Raise its ranking threshold","Use validated fallback","Display cached text"],1,["Confidence cannot restore approval.","This enforces the current snapshot.","The card may be withdrawn."]],
  ),
  "architect-capacity": checks("architect-capacity",
    [["How do you size active workers for fractional demand?",["Round the demand to capacity ratio up","Round down","Count the spare as active capacity"],0,["Any remainder needs capacity.","This leaves demand uncovered.","The spare cannot double as required capacity."]],
     ["At a fixed per-attempt rate, which count determines the monthly usage charge?",["Peak attempts per second","Successful results only","All monthly attempts"],2,["That determines quota needs.","Failures still count here.","Failures may also incur fees."]]],
    [["A pool needs 17 attempts/s at 6 per worker after losing one. How many to reserve?",["Five at minimum","Four","Three"],1,["Three survivors already suffice.","Three survive and cover 18.","Two survivors cover 12."]],
     ["A plan charges 30 fixed plus 0.002 credits for each of 40,000 calls. Total?",["110 credits","80 credits","830 credits"],0,["Add 80 variable to 30.","Include the fixed charge.","Check the decimal place."]]],
    ["What confirms a burst meets a p95 target?",["Spare count","Timed burst replay","Invoice total"],1,["Queues may still form.","Measure complete response times under load.","Costs omit timing."]],
  ),
  "architect-deadline": checks("architect-deadline", [
    ["What must a sequential remote wait leave time for after timeout?",["Only display","Local lookup and display","Another full remote wait"],1,["The kiosk still needs a result.","Both stages follow the wait.","A second wait can exhaust the budget."]],
    ["When do concurrent searches consume local capacity?",["On every eligible request","Only when local wins","Only on timeout"],0,["Local work starts alongside remote work.","Losing searches also use resources.","Work begins before the timeout."]],
  ], [
    ["A library has 360 ms total, 15 ms routing, 90 ms sequential fallback and 35 ms rendering. At what time since arrival must fallback begin at the latest?",["220 ms","270 ms","235 ms"],2,["That is the remote wait after routing.","Rendering still needs time.","Reserve 125 ms for local work and rendering."]],
    ["A guide starts both searches for 48 queries/s. One in four uses the local result. Local headroom is 40/s. What is the deficit?",["None","8 searches/s","12 searches/s"],1,["Count started searches.","All 48 start locally against 40 available.","That counts selected local results."]],
  ], ["A late ranker reply arrives after fallback commits. How should the kiosk handle it?",["Overwrite the screen","Issue both lookups again","Ignore it for this request"],2,["A settled result should remain stable.","This adds load and delay.","The request already has a chosen route."]]),
  "architect-pilot": checks("architect-pilot", [
    ["Which delays determine the window for new dispatches after a persistent fault?",["Only detection","Only operator response","Detection, intervention and propagation"],2,["Workers may still dispatch after detection.","The fault can precede the alert.","Routing stops only when all workers switch."]],
    ["Why can a random rollout share exceed a fixed count?",["The actual split fluctuates","It disables retries","It limits each second exactly"],0,["A probability controls an expectation.","Retries still require separate accounting.","A random share gives no hard count limit."]],
  ], [
    ["A translation pilot allows 90 calls during an 18-second stop window. Three workers enforce rolling one-second limits. Which allocation uses the full safe allowance?",["3, 3, 3","2, 2, 1","1, 1, 1"],1,["Nine per second permits 162.","Five per second permits 90.","Three per second uses only 54."]],
    ["A caption service limits new jobs to four/s fleet-wide but allows one retry per job outside the limit. In 20 seconds, 80 new jobs and all their retries dispatch. How many calls reached the service?",["80","84","160"],2,["Include each retry.","Retries apply to all 80 jobs.","Each job produces two calls."]],
  ], ["An outbound counter stays flat after rollback while the service is idle. Which test strengthens the evidence?",["Repeat the idle observation","Submit eligible traffic to each worker and check local responses and outbound counts","Inspect a single switch label"],1,["No calls are expected at idle.","This tests actual routing across workers.","The setting may still be propagating."]]),
  "architect-release": checks("architect-release",
    [["Which statistic gives nearest-rank p95 on 40 responses?",["Sorted value 40","Mean of all 40","Sorted value 38"],2,["This is the maximum.","A mean hides the tail.","Multiply 40 by 0.95."]],
     ["What confirms a remote rollback took effect?",["Local results and zero outbound calls for eligible descriptions on every worker","A saved switch setting","A cheaper invoice"],0,["Observe actual routing.","Workers might still use old settings.","Demand could have dropped."]]],
    [["A baseline hits 60 cases. A trial fixes nine and breaks six. New total?",["75","63","69"],1,["Losses reduce hits.","The net change is three.","Subtract the regressions."]],
     ["Local fallback takes 85 ms after a 230 ms wait. The limit is 300 ms. What follows?",["Passes by 70 ms","Passes by 215 ms","Exceeds by 15 ms"],2,["Include local work.","Include waiting time.","Sequential times add to 315."]]],
    ["What should a pilot stop rule include?",["Trigger, owner and response","A general quality goal","A model name"],0,["These make intervention actionable.","It lacks a concrete action.","It identifies no breach."]],
  ),
};

export const assessments = {
  "architect-design": checkModule("architect-design", [
    ["architect-scope", "Visitor outcome", 1,
      ["What supplies the reference answer for a card hit?",2,[["First prediction","This would grade itself."],["Fastest result","Speed does not imply relevance."],["Reviewed expected ID","It defines the target."]]],
      ["What belongs in a testable visitor goal?",1,[["Install a ranker","Installation says little about users."],["Expected card displayed first","This specifies observable success."],["Modernize discovery","There is no success event."]]]],
    ["architect-scope", "Display boundary", 2,
      ["Where should a kiosk obtain the approved title?",0,[["Local public snapshot","Staff control its contents."],["Remote suggestion","It may be stale."],["Prior visitor input","Input is not catalog data."]]],
      ["A malformed ID arrives. Which boundary enforces display policy?",2,[["Billing export","This occurs too late."],["Latency dashboard","It tracks speed."],["Kiosk validation before rendering","It can block invalid output."]]]],
    ["architect-capacity", "Surviving capacity", 2,
      ["What capacity does a 20/s worker contribute at 60% planned utilization?",1,[["20/s","That assumes saturation."],["12/s","Multiply 20 by 0.6."],["8/s","That is unused capacity."]]],
      ["Six workers each cover 7/s. What survives one failure?",0,[["35/s","Five remain."],["42/s","One worker is gone."],["28/s","Only one fails."]]]],
    ["architect-capacity", "Cost allocation", 2,
      ["What cancels when comparing offers with identical kiosk costs?",1,[["Worker price","This changes the reserved total."],["Shared kiosk cost","Subtract it on both sides."],["Variable call fees","Only one offer may incur them."]]],
      ["A spare costs 45 per month even when idle. Where does it belong?",2,[["Per-call fee","Usage does not change its cost."],["Excluded overhead","The invoice includes it."],["Fixed monthly cost","It remains reserved."]]]],
    ["architect-release", "Recovery checks", 2,
      ["Which test isolates loss of the ranker?",0,[["Replay identical traffic with ranking unavailable","Only availability changes."],["Change queries and model","Two variables change."],["Check nominal throughput","No failure occurs."]]],
      ["What tests whether a withdrawal fix is too broad?",1,[["Check request count","Traffic says little about display."],["Verify a public card still displays","This detects blocking everything."],["Retest only the removed card","A complete shutdown could pass."]]]],
  ], [
    ["A 300-credit ceiling covers three workers at 90 each plus 20 shared. Each handles 9/s. Peak is 19/s after losing one worker. Decide.",2,[["Approve at 290","Price passes but capacity fails."],["Buy a fourth immediately","380 exceeds budget."],["Hold for capacity","Two survivors cover only 18/s."]]],
    ["A pilot requires zero withdrawn displays and higher hits. Hits rise by five but a withdrawn card appears locally. Choose a response.",0,[["Pause display and check the snapshot","Local approval has failed."],["Disable ranking alone","The local problem remains."],["Continue on net gain","The display gate is independent."]]],
  ]),
};

export const evidence = {
  "architect-scope": [{
    objective: "architect-scope", recallItem: "architect-scope-recall-1", transferItem: "architect-scope-transfer-1",
    artifact: "Annotated request diagram.",
    criterion: "Map a visitor task to a baseline, routing contract and acceptance test.",
    project: { project: "architect-catalog", criterion: "scope" },
  }],
  "architect-capacity": [{
    objective: "architect-capacity", recallItem: "architect-capacity-recall-1", transferItem: "architect-capacity-transfer-1",
    artifact: "Monthly invoice and peak worksheet.",
    criterion: "Calculate surviving throughput and monthly cost under a peak forecast.",
    project: { project: "architect-catalog", criterion: "capacity" },
  }],
  "architect-deadline": [{
    objective: "architect-deadline", recallItem: "architect-deadline-recall-1", transferItem: "architect-deadline-transfer-1",
    artifact: "Two request timelines and a load estimate.",
    criterion: "Compare sequential and concurrent search using a deadline and a local capacity limit.",
    project: { project: "architect-catalog", criterion: "scope" },
  }],
  "architect-pilot": [{
    objective: "architect-pilot", recallItem: "architect-pilot-recall-1", transferItem: "architect-pilot-transfer-1",
    artifact: "An exposure bound and shutdown drill.",
    criterion: "Bound pilot exposure across detection and rollback and verify recovery with test traffic.",
    project: { project: "architect-catalog", criterion: "release" },
  }],
  "architect-release": [{
    objective: "architect-release", recallItem: "architect-release-recall-1", transferItem: "architect-release-transfer-1",
    artifact: "Pilot decision record.",
    criterion: "Combine paired errors, outage behavior and delivery gates into a release decision.",
    project: { project: "architect-catalog", criterion: "release" },
  }],
};

export const writing = [
  {
    id: "architect-write-scope", lesson: "architect-scope",
    prompt: "A garden guide has plant tags and descriptive queries. Propose a routing contract and a baseline.",
    example: "Resolve tags against the published list locally. Rank descriptions and verify each ID against that list before display. Compare first hits with local keyword search on the same descriptions.",
    criteria: ["I separated tags from descriptions.", "I stated which list authorizes display.", "I specified a matched comparison."],
  },
  {
    id: "architect-write-capacity", lesson: "architect-capacity",
    prompt: "A worker covers 5 calls/s at the planning limit and costs 60 credits/month. Peak is 16 calls/s. Explain a reservation that tolerates one failure.",
    example: "Four active workers cover 20 calls/s. Reserve five at 300 credits/month so four survive. Test burst latency separately.",
    criteria: ["I rounded up active demand.", "I paid for a spare.", "I distinguished throughput from latency."],
  },
  {
    id: "architect-write-deadline", lesson: "architect-deadline",
    prompt: "A help desk allows 400 ms including 30 ms routing, 100 ms local lookup and 40 ms display. At 44 descriptions/s, half fall back. Local headroom is 35/s. Compare both designs.",
    example: "Sequential allows 230 ms remote wait and starts 22 local searches/s normally. Concurrent allows 330 ms but starts 44 local searches/s. Both exceed headroom by nine during an outage. Test capacity before launch.",
    criteria: ["I computed both waits.","I compared local starts in normal traffic.","I quantified the outage shortfall."],
  },
  {
    id: "architect-write-pilot", lesson: "architect-pilot",
    prompt: "A trial allows 84 new calls after a fault. Checks take up to 12 seconds to detect it, intervention takes five and propagation takes four. Two workers currently allow three calls each per rolling second. Revise the plan.",
    example: "The window is 21 seconds. Six per second permits 126 calls. Give each worker two per rolling second for 84 total. Exercise both workers after shutdown and verify local results with zero outbound calls.",
    criteria: ["I counted all delays.","I calculated the fleet limit and worker shares.","I verified the switch under traffic."],
  },
  {
    id: "architect-write-release", lesson: "architect-release",
    prompt: "A remote outage produces 410 ms p95 against a 350 ms target. Local lookup passes. Write a response and a condition for restoring traffic.",
    example: "Operations should switch to local lookup, confirm no outbound attempts and check p95. Restore only after an outage replay meets 350 ms and the repaired path retains baseline hits.",
    criteria: ["I assigned a routing action.", "I verified the switch.", "I included a timed recovery test and a quality check."],
  },
];
