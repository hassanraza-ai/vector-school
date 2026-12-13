import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const tools = "agents-tools";
const state = "agents-state";
const planning = "agents-planning";
const mcp = "agents-mcp";
const replay = "agents-replay";

export const bank = {
  [tools]: checks(tools, [
    ["Which request fields must match the current task before dispatch?", ["Title and reference", "Role and assigned key", "Cost and title"], 1, ["The reference stays with the scorer.", "Check the role against the phase and the key against the assignment.", "No title has been observed yet."]],
    ["A valid request finds no entry. What is its cost?", ["One call", "Zero calls", "Two calls"], 0, ["The tool ran once.", "The missing result came from a dispatched call.", "Missing entries end the case immediately."]],
  ], [
    ["A book task for J begins with (review, J). What happens?", ["Save a title", "Switch the request to read", "Refer before lookup"], 2, ["The reader must act first.", "The coordinator rejects invalid steps.", "The key matches but the phase is read."]],
    ["After reading shelf 4, a planner asks to review shelf 5 with identical stock. Total calls before referral?", ["Zero", "One", "Two"], 1, ["The first request ran.", "The wrong shelf blocks the second request.", "Equal contents cannot authorize a different key."]],
  ], ["Who uses the expected answer in a replay?", ["The scorer", "The planner", "The reviewer"], 0, ["It compares the final decision with the reference.", "Planning from the reference leaks the answer.", "Review requires its own observation."]]),
  [state]: checks(state, [
    ["A review times out with two calls left before dispatch. What remains?", ["Read phase and one call", "Review phase and two calls", "Review phase and one call"], 2, ["A timeout preserves the proposal.", "The failed lookup still costs one.", "Keep the proposal and charge the attempt."]],
    ["What happens when the reviewer sees a different title?", ["Try again", "Refer immediately", "Replace the proposal"], 1, ["Disagreement is terminal.", "A person must resolve conflicting observations.", "A replacement would lack agreement."]],
  ], [
    ["Three calls for a plant tag yield Fern, review timeout, review Fern. Result?", ["Release Fern", "Refer on timeout", "Refer before checking the last result"], 0, ["The retained proposal agrees on the final call.", "A matching retry remains available.", "The limit applies before dispatch."]],
    ["A map reader times out, then reads Lake on its last allowed call. What follows?", ["Release Lake", "Grant review a fresh budget", "Refer"], 2, ["There is no review.", "Both roles share one allowance.", "No call remains for confirmation."]],
  ], ["Why reset the proposal between objects?", ["To avoid logging timeouts", "To prevent stale evidence", "To repair missing entries"], 1, ["Each timeout still counts.", "A previous observation belongs to its original case.", "Resetting state does not change the catalogue."]]),
  [planning]: checks(planning, [
    ["How many calls must remain for an empty case to have a chance of agreement?",["One", "Two", "Three"],1,["A read alone cannot confirm.", "A successful read and matching review suffice.", "A retry is optional."]],
    ["What does the minimum-call bound assume?",["All needed observations succeed and agree", "Every request times out", "Only reads count"],0,["It describes the shortest successful completion.", "Timeouts consume additional capacity.", "Reviews spend the same budget."]],
  ], [
    ["A translation check requires a draft and two separate approvals. One approval is recorded and the draft is unchanged. One call remains. What can still finish?",["A replacement draft and two approvals", "Repeating the first approval", "Requesting the missing approval"],2,["Three steps exceed capacity.", "The first reviewer already signed.", "One successful second approval completes the draft."]],
    ["A parts checker needs a scan and a match. Its first scan times out with one call left. What would the minimum-call planner save over scanning until exhausted?",["No calls", "One call", "Two calls"],1,["Another scan alone cannot finish.", "Stopping now skips the last scan.", "Only one call remains."]],
  ], ["Why keep the coordinator’s validation after replanning?",["The new proposal can still name a different key", "Validation makes a timeout free", "Validation supplies the correct title"],0,["Every proposed step must match the assignment.", "Executed attempts still count.", "A contract cannot observe a title."]]),
  [mcp]: checks(mcp, [
    ["Which MCP method discovers available tool definitions?",["tools/call", "tools/list", "lookup"],1,["This invokes a named tool.", "The listing includes input schemas.", "This is a gallery tool name."]],
    ["What links a response to its pending invocation?",["The title", "The tool description", "The request ID"],2,["Two objects can share a title.", "Descriptions can be reused.", "The client records the ID with the case."]],
  ], [
    ["A library tool accepts any string shelf code. The assigned shelf is B and the planner supplies C. Which check blocks it?",["Assignment match", "String type", "Reply ID"],0,["C is outside the active task.", "C is a string.", "The client has yet to send a request."]],
    ["A timetable tool accepts only station. A request includes the assigned station and a spare date field. Extra properties are forbidden. What happens?",["Count one lookup", "Reject before dispatch", "Accept because the station matches"],1,["Local rejection costs zero.", "The extra field violates the schema.", "Task identity alone is insufficient."]],
  ], ["What should a gallery adapter do with a successful reply to a retired ID?",["Reopen its case", "Apply it to the newest review", "Ignore it for decision making"],2,["The request already closed.", "The new review has a different ID.", "Only a pending request can supply evidence."]]),
  [replay]: checks(replay, [
    ["Under a 12-call cap with zero wrong labels allowed, which run qualifies?", ["13 calls and no errors", "11 calls and one wrong label", "12 calls and no errors"], 2, ["This exceeds the cap.", "One wrong release violates the rule.", "Equality with the cap is allowed."]],
    ["What denominator measures correct label coverage?", ["Cases expected to receive labels", "Released labels", "All cases"], 0, ["Include missed opportunities.", "This hides unnecessary referrals.", "Some cases require referral."]],
  ], [
    ["A library requires zero wrong tags and allows 20 calls. A solves 7 tags in 18 calls, B solves 8 in 20, both without errors. Choose for maximum correct tags.", ["A", "B", "Neither"], 1, ["Two spare calls do not outweigh the lost tag.", "B fits both constraints and solves one more.", "Both runs are feasible."]],
    ["A sorter refers all nine parcels. Five should be referred. How many exact matches?", ["Zero", "Nine", "Five"], 2, ["Correct referrals count.", "Four parcels needed labels.", "Five decisions match the reference."]],
  ], ["Why keep case IDs across policy runs?", ["To locate gains and regressions", "To make retries independent", "To remove timeouts"], 0, ["Paired rows reveal changes hidden by totals.", "Replays reuse inputs.", "Identifiers cannot alter tool behavior."]]),
};

function link(id: string, criterion: string, artifact: string, requirement: string) {
  return [{ objective: id, recallItem: id + "-recall-1", transferItem: id + "-transfer-1",
    artifact, criterion: requirement, project: { project: "agents-gallery-audit", criterion } }];
}

export const evidence = {
  [tools]: link(tools, "contract", "Annotated request diagram", "Show role and key checks before dispatch and charge only executed calls."),
  [state]: link(state, "state", "Timeout trace", "Retain the proposal and account for the shared limit through review."),
  [planning]: link(planning, "state", "A branching request trace", "Show remaining calls and minimum work before each step, including an early referral."),
  [mcp]: link(mcp, "contract", "An annotated MCP message exchange", "Check task identity and input schema before dispatch and match the reply to its pending request."),
  [replay]: link(replay, "reliability", "Paired policy memo", "Reconcile recoveries, wrong releases and total costs against both ceilings."),
};

export const writing = [
  { id: "agents-write-contract", lesson: tools,
    prompt: "Object S is absent. Object T exists. Compare starting S with (read, S) and (read, T).",
    example: "Reading S passes the phase and key checks, spends one call and ends in REFER because S is missing. Reading T fails the key check and ends in REFER at zero cost.",
    criteria: ["I checked both roles and keys.", "I distinguished missing data from rejection.", "I charged each dispatched lookup."] },
  { id: "agents-write-state", lesson: state,
    prompt: "Trace a three-call plan for K with a read timeout, a read of Key and a review of Key.",
    example: "After timeout the reader has no proposal and two calls left. Reading Key hands that proposal to review with one left. The match releases Key with zero remaining.",
    criteria: ["I retained the read phase on timeout.", "I tracked the proposal across the handoff.", "I counted the last permitted response."] },
  {
    id: "agents-write-planning", lesson: planning,
    prompt: "Three calls remain for Y. The reader times out twice. Compare an adaptive plan with a script that schedules a review immediately after the first read.",
    example: "The adaptive planner can read again with two calls left. The second timeout leaves one, below the two needed for read and review, so it refers after two calls. The scripted review fails the phase check after just one dispatched lookup.",
    criteria: ["I named the phase after timeout.","I compared the balance with the minimum.","I counted each plan’s dispatched calls."],
  },
  {
    id: "agents-write-mcp", lesson: mcp,
    prompt: "Request 8 timed out while reviewing F. The retry uses pending request 9. Reply 8 matches the proposal and reply 9 reports a tool error. Explain the decision and review cost.",
    example: "Ignore retired request 8. Request 9 matches the pending review but carries an error, so refer without accepting its text. Two dispatched reviews cost two calls.",
    criteria: ["I matched the pending ID.","I interpreted the error before the text.","I charged the timeout and the error."],
  },
  { id: "agents-write-replay", lesson: replay,
    prompt: "A retry recovers two missed labels but changes one correct referral into an incorrect release. Calls rise from 16 to 19. The baseline has no wrong releases. Recommend a run under a 20-call cap and zero wrong releases.",
    example: "Keep the baseline. Both fit the cap. Three extra calls gain two matches and lose one, but the new wrong label rules out the retry.",
    criteria: ["I reconciled both directions of change.", "I compared costs with the cap.", "I enforced the wrong-release rule."] },
];

export const assessments = {
  "agents-gallery": checkModule("agents-gallery", [
    [tools, "Request identity", 1,
      ["Assigned X in review phase, which step passes?", 1, [
        ["Read X", "Reading has finished."], ["Review X", "Both fields match."], ["Review Y", "The object changed."]]],
      ["A fresh case for V permits which first step?", 2, [
        ["Review V", "A proposal must come first."], ["Read W", "W belongs to another case."], ["Read V", "The reader starts on the assigned key."]]]],
    [tools, "Lookup costs", 1,
      ["A planner starts with a forbidden publish step. How many lookups run?", 0, [
        ["Zero", "Validation stops dispatch."], ["One", "A proposed step need not run."], ["Two", "Neither role gets to act."]]],
      ["A valid read times out and a valid retry finds a missing key. Calls spent?", 1, [
        ["One", "Both requests reached the tool."], ["Two", "Each observation costs a call."], ["Three", "There is no title to review."]]]],
    [state, "Proposal retention", 2,
      ["A read of Shell is followed by a review timeout. What evidence remains?", 2, [
        ["Nothing", "Timeout keeps earlier evidence."], ["A confirmed Shell", "The review supplied no title."], ["An unconfirmed Shell", "The proposal survives until review."]]],
      ["A new case starts immediately after a successful label. What is its initial proposal?", 0, [
        ["Empty", "Each assignment starts fresh."], ["The last label", "That evidence belongs to another case."], ["The expected title", "Only scoring sees the reference."]]]],
    [state, "Terminal outcomes", 2,
      ["Read Fan, review Flag, scheduled review Fan. What ends the case?", 1, [
        ["Agreement on call three", "That request never runs."], ["Conflict on call two", "Different titles require referral."], ["Success on call one", "A read alone cannot confirm."]]],
      ["A reader and reviewer agree with one call left. What happens to the spare step?", 2, [
        ["Run it for certainty", "Agreement already closed the case."], ["Start a new read", "There is no new assignment."], ["Skip it", "The decision is final."]]]],
    [replay, "Paired evaluation", 3,
      ["One missed label is recovered and another correct label is now referred. Change in exact matches?", 0, [
        ["Zero", "A gain offsets a loss."], ["Plus one", "This omits the regression."], ["Minus one", "This overlooks the recovery."]]],
      ["A retry adds a call on each of four cases and recovers two labels. Extra calls per recovery?", 1, [
        ["One", "Include calls without gains."], ["Two", "Four divided by two gives two."], ["Four", "That is total extra work."]]]],
  ], [
    ["A theatre archive uses a three-call limit. Read Mask, review timeout, review Mask, then a scheduled read for another object. What should the trace show?", 2, [
      ["Refer after four calls", "The last step exceeds the limit and follows agreement."], ["Refer after two calls", "The proposal remains available for retry."], ["Release Mask after three calls", "The last allowed lookup confirms the proposal and closes the case."]]],
    ["An indexer must maximize correct tags within 30 calls and zero wrong releases. A gets 12 right in 27 calls, B gets 14 in 31 and C gets 13 in 30. Only A and B avoid wrong releases. Choose a policy.", 0, [
      ["A", "It alone satisfies both limits."], ["B", "The higher yield exceeds capacity."], ["C", "Meeting the call limit cannot excuse a wrong release."]]],
  ]),
};
