import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const replay = "dataeng-replay";
const cutoff = "dataeng-cutoff";
const watch = "dataeng-watch";

export const bank = {
  [replay]: checks(replay, [
    ["What stays fixed after an idempotent table replay?", ["Only the row count", "Every stored field", "The run timestamp"], 1,
      ["Values could change silently.", "The same input leaves the table unchanged.", "A new run can have its own time."]],
    ["Which pair can describe a retry of one immutable event?", ["Same count, different IDs", "Same ID, different docks", "Same ID and payload, later delivery"], 2,
      ["Observations may share counts.", "A dock change conflicts with the record.", "Delivery time can change."]],
  ], [
    ["A conveyor scan arrives at 7 and again at 12. A replay reads the later copy first. Which arrival should history store?", ["7", "12", "The replay time"], 0,
      ["The scan was already usable at 7.", "This hides earlier availability.", "Processing today cannot establish original visibility."]],
    ["Each gallery has one counter with a unique counter ID. Ticket numbers are unique only within each counter. Which key survives retries and distinguishes counters?", ["Ticket number", "Counter and ticket number", "Delivery time"], 1,
      ["Numbers collide.", "Each ticket has a stable scope.", "A retry changes the time."]],
  ], ["Why retain raw deliveries?", ["To replay a revised cleaning rule", "To guarantee complete coverage", "To remove the need for keys"], 0,
    ["The original duplicates remain available.", "Silent devices can still be missing.", "Retries still need identities."]]),
  [cutoff]: checks(cutoff, [
    ["When should availability be tested in a historical join?", ["After selecting one winner", "Only on the final day", "Before ranking each request’s candidates"], 2,
      ["An unavailable winner can hide an eligible row.", "Earlier decisions have different limits.", "Only visible readings compete."]],
    ["What should define a ranking partition for one feature per forecast?", ["Request ID", "Free places", "Dock alone"], 0,
      ["Each request gets its own winner.", "Equal values can cross docks.", "One dock may have many cutoffs."]],
  ], [
    ["A greenhouse has readings observed/delivered at 2/4, 5/9 and 6/8. Which observation supplies a minute 7 forecast?", ["5", "2", "6"], 1,
      ["It arrives at 9.", "It arrived at 4.", "It arrives one minute too late."]],
    ["A new station has no weather history. Which join preserves its forecast request?", ["Inner join", "Left join with a required right-side time in WHERE", "Left join with time conditions in ON"], 2,
      ["A match is required.", "A NULL time fails that filter.", "The unmatched request survives."]],
  ], ["Why sort eligible rows by observation time first?", ["To eliminate missing requests", "To choose the most recent measurement", "To prioritize late deliveries"], 1,
    ["Ordering does not create matches.", "A late arrival can describe an older state.", "Late messages can be stale."]]),
  [watch]: checks(watch, [
    ["How do we measure freshness at a cutoff?", ["Cutoff minus observation time", "Delivery minus observation time", "Cutoff minus delivery time"], 0,
      ["This measures the age of the state.", "This measures transport delay.", "An old reading might just have arrived."]],
    ["Under the dock rule which input must be held?", ["Age five", "No measurement", "Zero places at age one"], 1,
      ["Five is allowed.", "Age cannot be verified.", "Zero is a valid count."]],
  ], [
    ["A library holds readings older than four minutes. At 20, rooms X and Y last reported observations from 15 and 16. Which room is held?", ["Both", "Y only", "X only"], 2,
      ["Y meets the boundary.", "Y is exactly four minutes old.", "X is five minutes old."]],
    ["A stream replay agrees with training totals but swaps two station values. What comparison catches it?", ["Values by request ID", "Total values", "Number of stations"], 0,
      ["The swap changes individual assignments.", "Swapping preserves sums.", "The station set is unchanged."]],
  ], ["What permits resuming a held dock?", ["Any message from the network", "A new run identifier", "A valid reading within the age limit for that dock"], 2,
    ["Another dock could be active.", "A restart cannot refresh old values.", "This checks the affected input."]]),
};

function record(lesson: string, criterion: string, artifact: string, rule: string) {
  return [{ objective: lesson, recallItem: lesson + "-recall-1", transferItem: lesson + "-transfer-1",
    artifact, criterion: rule, project: { project: "dataeng-feed", criterion } }];
}

export const evidence = {
  [replay]: record(replay, "replay", "An ingestion ledger.", "Compare all fields after replay and retain earliest arrival."),
  [cutoff]: record(cutoff, "cutoff", "A ranked request ledger.", "Exclude unavailable observations before choosing a winner per request."),
  [watch]: record(watch, "watch", "A dock incident trace.", "Calculate age and show hold and recovery at specific cutoffs."),
};

export const writing = [
  {
    id: "write-dataeng-conflict", lesson: replay,
    prompt: "A turnstile sends event K twice with count 8, then again with count 9. Describe the table update and the investigation.",
    example: "Store K once with count 8 and its first delivery time. Stop publication on the conflicting 9 and keep both payloads. Ask the producer whether it issued a correction under an existing key.",
    criteria: ["I collapsed exact retries.", "I kept the first arrival.", "I isolated the conflict and named a producer check."],
  },
  {
    id: "write-dataeng-history", lesson: cutoff,
    prompt: "A shelf reading taken at 3 arrives at 7. A second taken at 5 arrives at 6. Reconstruct forecasts at 4 and 7.",
    example: "Keep the request at 4 with no feature because neither message arrived. At 7 both qualify. Select the measurement from 5 despite the older measurement arriving last.",
    criteria: ["I retained the missing request.", "I included the delivery at equality.", "I selected by observation time."],
  },
  {
    id: "write-dataeng-response", lesson: watch,
    prompt: "Two rooms have readings aged one and nine minutes. The limit is five. Write a handoff explaining why average age is misleading and how to recover.",
    example: "The average of five passes while the second room fails. Hold its forecast and keep the first visible. The feed operator should check the second sender and confirm a valid reading aged at most five before resuming.",
    criteria: ["I computed the average.", "I isolated the affected room.", "I named an owner and a measurable recovery condition."],
  },
];

export const assessments = {
  "dataeng-pipeline": checkModule("dataeng-pipeline", [
    [replay, "Event identity", 1,
      ["A sensor delivers three copies of one event. How many warehouse events remain?", 0, [
        ["One", "One ID identifies one measurement."], ["Two", "A retry adds no measurement."], ["Three", "This counts deliveries."]]],
      ["Two different event IDs report zero. How many observations should survive?", 1, [
        ["One", "Values are not keys."], ["Two", "Both events are distinct."], ["None", "Zero is valid."]]]],
    [replay, "Replay integrity", 2,
      ["Which check detects a replay that moves an arrival without changing IDs?", 2, [
        ["Count rows", "Counts agree."], ["Compare keys", "Keys agree."], ["Compare full records", "Arrival is a field."]]],
      ["A retry changes a dock for the same immutable ID. What should ingestion do?", 0, [
        ["Stop and flag", "The payload conflicts."], ["Use the later dock", "It may be corrupted."], ["Keep both under one ID", "The ID would lose uniqueness."]]]],
    [cutoff, "Visibility", 2,
      ["A reading taken at 8 arrives at 12. When is it first eligible?", 1, [
        ["8", "It was still in transit."], ["12", "Equality qualifies."], ["13", "This waits an extra minute."]]],
      ["A request at 9 sees which observed/delivered pair?", 2, [
        ["7/11", "It arrives too late."], ["10/10", "Both times exceed 9."], ["8/9", "Both times qualify."]]]],
    [cutoff, "Ordering", 2,
      ["At 15, choose between readings observed/delivered at 9/15 and 12/13.", 0, [
        ["12/13", "It measures the later state."], ["9/15", "It only arrived later."], ["Neither", "Both are visible."]]],
      ["Events a and b share an observation minute and both qualify. The rule favors greatest text ID. Which wins?", 1, [
        ["a", "It sorts first ascending."], ["b", "It sorts first descending."], ["Both", "The request needs one feature."]]]],
    [watch, "Publication boundary", 3,
      ["A count of zero observed at 13 arrives at 17. At 18 the age limit is five. What happens?", 1, [
        ["Hold as missing", "Zero is observed."], ["Publish at age five", "The boundary passes."], ["Publish at age one", "That measures time since delivery."]]],
      ["At 30 a retry arrives for a reading from 24. With a five-minute limit and no newer reading, what happens?", 2, [
        ["Publish at age zero", "A retry cannot refresh observation time."], ["Publish at age six", "Six exceeds five."], ["Hold at age six", "The reading expired."]]]],
  ], [
    ["At 20 a meter has readings observed/delivered at 12/13 and 18/21. History reports age two. What should a live replay with a five-minute limit do?", 0, [
      ["Hold at age eight", "Only the older reading was available."], ["Publish at age two", "The newer reading arrives at 21."], ["Hold at age seven", "Age starts at measurement."]]],
    ["At 14 a greenhouse has readings observed/delivered at 10/11 and 7/14. A replay holds the feature using a five-minute limit. Which repair is appropriate?", 2, [
      ["Increase the limit to seven", "This would still select stale data."], ["Use delivery time for age", "Old observations would look fresh."], ["Rank by observation and publish at age four", "The more recent state was already visible."]]],
  ]),
};
