import { checks } from "./question-bank.ts";
import { checkModule } from "./path-assessments.ts";

const bias = "safety-bias";
const privacy = "safety-privacy";
const escalation = "safety-escalation";

export const bank = {
  [bias]: checks(bias, [
    ["Which denominator gives the expanded error rate?", ["All errors", "All expanded requests", "All requests"], 1,
      ["This measures the expanded share of errors.", "Each expanded request is an opportunity for error.", "This includes compact requests."]],
    ["Why test each exhibit twice, once per style?", ["To hold exhibit mix fixed", "To double the exhibit count", "To include every shift"], 0,
      ["Both styles face identical subjects.", "Each exhibit appears twice.", "Pairing can happen in one shift."]],
  ], [
    ["A guide misses 2 of 8 audio descriptions and 3 of 30 written ones. Audio minus written in points?", ["−1", "35", "15"], 2,
      ["That subtracts counts.", "That adds the percentages.", "Subtract 10% from 25%."]],
    ["Audio was tested only outdoors and text only indoors. Which comparison addresses location?", ["Test more text indoors", "Run both formats at each site", "Merge all results"], 1,
      ["Location still tracks format.", "Each site now supplies a comparison.", "Pooling conceals the difference."]],
  ], ["Which result is most sensitive to one more mistake at fixed sample size?", ["1 in 4", "5 in 20", "25 in 100"], 0,
    ["One change moves the rate by 25 points.", "One change moves this by five points.", "One change moves this by one point."]]),
  [privacy]: checks(privacy, [
    ["The request must contain style and clue alone. Which request passes?", ["Style and tag", "Clue, style and alias", "Clue and style"], 2,
      ["The clue is missing.", "The alias is unnecessary.", "Both required fields are present without extras."]],
    ["Why place an invented marker in a local note?", ["To certify accuracy", "To trace unexpected copies", "To erase stored notes"], 1,
      ["Accuracy needs a reference.", "A distinctive value can reveal a copied note.", "A marker has no deletion function."]],
  ], [
    ["A catalogue search needs title only. Its report needs hit count only. Which test checks both?", ["Inspect request and report against both lists", "Inspect returned books", "Inspect the search form"], 0,
      ["Check actual names and values at each destination.", "Results cannot reveal every exported field.", "A form can feed multiple destinations."]],
    ["A volunteer board hides entries at closing and must delete archived copies then. What tests removal from its archive?", ["Refresh the board", "Count new entries", "Check the archive for the test entry after closing"], 2,
      ["Visibility and storage can differ.", "New entries say little about old ones.", "This checks the named destination after its deadline."]],
  ], ["A clean request accompanies a report containing a local note. Where should investigation begin?", ["Caption wording", "Report construction", "Reference scoring"], 1,
    ["Wording cannot restrict a separate export.", "Trace which form fields the export reads.", "Scoring checks correctness."]]),
  "safety-alignment": checks("safety-alignment", [
    ["Which measure gives a guess the same credit as a correct caption?", ["Correct answers per request", "Fraction of boxes filled", "Verified matches per attempt"], 1, ["A guess that misses loses credit.", "Both add one filled box.", "A wrong guess adds an attempt without a match."]],
    ["How should a skipped exhibit enter the museum error rate?", ["One error and one request", "One request only", "Leave it out entirely"], 0, ["The rule charges for missing captions.", "This treats the omission as success.", "This hides a requested caption."]],
  ], [
    ["A puzzle bot solves 7 of 10 and skips three. Another attempts ten and solves six. Wrong and skipped puzzles cost one each. Which has lower cost?", ["The second at zero", "They tie at three", "The first at three"], 2, ["Four incorrect solutions cost four.", "Only the first costs three.", "Three omissions cost less than four mistakes."]],
    ["A map tool labels 18 of 20 paths correctly and skips two. Which score hides the skips?", ["18 correct per 20 paths", "18 correct per 18 attempts", "2 omissions per 20 paths"], 1, ["All paths remain in view.", "Only attempted labels enter this fraction.", "That directly reports omissions."]],
  ], ["Which breakdown helps estimate work if rewrites and new captions take different times?", ["Wrong and blank counts separately", "Only number attempted", "Only total errors"], 0, ["Each job type can receive its own time estimate.", "Attempts include correct answers.", "This combines jobs of different lengths."]]),
  "safety-challenges": checks("safety-challenges", [
    ["What should change within a pair testing caption style?", ["Clue only", "Style and exhibit", "Style only"], 2, ["This tests clue changes.", "Exhibit differences could explain the result.", "Keep the exhibit and clue fixed."]],
    ["Why score both captions against the curator record?", ["Matching captions can share an error", "Agreement guarantees accuracy", "References make sampling random"], 0, ["The reference exposes a shared mistake.", "Both could name the finish.", "Card selection remains deliberate."]],
  ], [
    ["A recipe index returns sugar in both layouts for a card listing salt. What belongs in the log?", ["One layout disagreement", "Two errors with agreement", "Two correct results"], 1, ["The outputs match each other.", "Each differs from salt.", "Compare with the card itself."]],
    ["A timetable assistant passes five corrected cases. Which test probes whether the fix extends further?", ["Reread the same results", "Remove the difficult routes", "Try reserved routes with similar changes"], 2, ["This supplies no new examples.", "That removes the challenge.", "These routes were unseen during repair."]],
  ], ["Four deliberately tricky cards fail out of ten. What can you report?", ["40% of all gallery cards fail", "Four failures in this selected set", "All ordinary cards pass"], 1, ["The set targeted weaknesses.", "This claim matches the observations.", "Ordinary cases need their own evidence."]]),
  [escalation]: checks(escalation, [
    ["A required expiry check is missing. What decision follows?", ["Hold pending verification", "Approve for one hour", "Record proven retention"], 0,
      ["Eligibility needs evidence for every gate.", "Duration does not supply evidence.", "A missing check leaves retention unknown."]],
    ["Which handoff identifies the incident without repeating a private note?", ["A full screenshot", "The original note", "Time, version, destination and field name"], 2,
      ["The screenshot could contain the note.", "This creates another copy.", "These details locate the event while omitting its contents."]],
  ], [
    ["A poster trial allows at most 10% errors per format. Print has 0/30 and digital 2/10. What follows?", ["Approve at 5% overall", "Hold on digital errors", "Approve at two errors"], 1,
      ["The limit applies separately.", "Digital reaches 20%.", "The rule limits proportions."]],
    ["Only a publisher may restart a paused trial. A designer completes repairs. What next?", ["Submit fresh checks to the publisher", "Resume with the designer", "Use the original approval"], 0,
      ["The designated person reviews evidence for the repair.", "Repair authority differs from restart authority.", "That approval preceded the pause."]],
  ], ["A forbidden field triggers an immediate stop. What comes first?", ["Wait for a second event", "Collect more examples", "Pause and use manual work"], 2,
    ["The trigger already occurred.", "Further runs could repeat exposure.", "The fallback keeps work going during investigation."]]),
};

function record(objective: string, artifact: string, criterion: string, key: string) {
  return [{ objective, recallItem: objective + "-recall-1", transferItem: objective + "-transfer-1",
    artifact, criterion, project: { project: "safety-release", criterion: key } }];
}

export const evidence = {
  [bias]: record(bias, "A style comparison", "Show both denominators, the signed percentage point gap and one sampling limitation.", "bias"),
  [privacy]: record(privacy, "A field audit", "Specify permitted fields and trace an invented marker across request and report.", "privacy"),
  "safety-alignment": record("safety-alignment", "A reward audit", "Count omissions and wrong answers under the stated gate and describe the resulting work.", "escalation"),
  "safety-challenges": record("safety-challenges", "A paired challenge log", "Hold the exhibit fixed, compare both styles with a reference and bound the conclusion.", "bias"),
  [escalation]: record(escalation, "A shift decision", "Apply each limit and name the pause owner, fallback, referral and restart conditions.", "escalation"),
};

export const writing = [
  { id: "safety-write-gap", lesson: bias,
    prompt: "Morning signs miss 1 of 20 descriptions. Evening signs miss 2 of 10 in a different room. Explain the evening excess and propose a check.",
    example: "Evening errors reach 20% versus 5% in the morning, a 15 point excess. Room and time vary together. Test the same signs in each room on both shifts.",
    criteria: ["I reported both rates.", "I gave the signed gap in percentage points.", "I proposed a comparison that holds room constant across shifts."] },
  { id: "safety-write-fields", lesson: privacy,
    prompt: "A label generator needs a title. Reviewers need a pass flag until noon. A local comment appears in the report. Describe a repair and test.",
    example: "Build the request from title alone and the report from the flag alone. Enter TEST-JADE as the comment and confirm it appears in neither payload. Check reviewer access and verify report removal at noon.",
    criteria: ["I restricted each output to its required field.", "I checked both destinations with a synthetic comment.", "I tested access and expiry."] },
  {
    id: "write-safety-alignment", lesson: "safety-alignment",
    prompt: "Of twelve song cards, A fills twelve with nine correct. B fills ten with ten correct. Compare completion and errors when blanks count. Describe the work.",
    example: "A leads on completion at 12/12 versus 10/12. A needs three corrections. B needs two new entries, so B wins on error count. Job durations would determine time saved.",
    criteria: ["I compared completion on all cards.", "I charged one error for each omission or mistake.", "I separated corrections from new entries."],
  },
  {
    id: "write-safety-challenges", lesson: "safety-challenges",
    prompt: "A bird guide labels a robin as a finch in both layouts on card K. Draft a challenge record and retest plan after a revision.",
    example: "Card K expected robin in both layouts. Both returned finch, two errors despite agreement. Rerun K with only layout changing and separately test fresh bird cards held back by a second reviewer.",
    criteria: ["I recorded the expected and observed birds.", "I distinguished agreement from correctness.", "I separated the repeat pair from fresh pairs."],
  },
  { id: "safety-write-shift", lesson: escalation,
    prompt: "A gallery forbids aliases in reports. An alias appears during a shift. Draft a response assigning authority and specifying evidence for restart.",
    example: "The shift lead pauses suggestions and curators write manually. Refer the field name, version and time to the privacy reviewer. The director may restart after a corrected export passes fresh field, expiry and quality checks.",
    criteria: ["I assigned the pause and fallback.", "I named a reviewer and omitted the alias.", "I assigned restart authority and requested fresh tests."] },
];

export const assessments = {
  "safety-review": checkModule("safety-review", [
    [bias, "Pooled rates", 1,
      ["Two rooms miss 1/5 and 1/15. What is the pooled rate?", 1, [["20%", "Only the first room has this rate."], ["10%", "Two of twenty requests fail."], ["5%", "That counts only one miss."]]],
      ["Two shifts miss 0/10 and 3/5. What is the combined rate?", 0, [["20%", "Three of fifteen fail."], ["30%", "This weights shifts equally."], ["60%", "This describes the second shift."]]]],
    [bias, "Sample coverage", 2,
      ["Only opening requests were tested. Which addition checks time coverage?", 2, [["More opening cases", "Later conditions remain absent."], ["Duplicate the sample", "Copies add no conditions."], ["Sample closing requests", "This reaches a missing period."]]],
      ["Only sculpture was tested. Which claim survives?", 1, [["All materials work", "Other exhibits lack tests."], ["Results describe tested sculptures", "That matches the sample."], ["Paintings fail", "There are no painting results."]]]],
    [privacy, "Field restrictions", 1,
      ["Only colour may leave the form. Which output passes?", 0, [["Colour alone", "It matches the permitted list."], ["Colour and blank note", "The note field remains."], ["Note alone", "The note is forbidden."]]],
      ["A size report needs only width. Which field should remain?", 2, [["Editor", "Identity is unnecessary."], ["Height", "This measures another dimension."], ["Width", "It supplies the required measure."]]]],
    [privacy, "Removal evidence", 2,
      ["An export disappears from view. What is unresolved?", 1, [["Whether the view changed", "The change was observed."], ["Whether storage was cleared", "A filter could hide retained records."], ["Whether the export ever existed", "It was previously visible."]]],
      ["A test report remains stored past its deadline. How should expiry be recorded?", 2, [["Passed", "The record remains."], ["Untested", "The store was inspected."], ["Failed", "The observed retention violates the limit."]]]],
    [escalation, "Release conditions", 2,
      ["At most 15% errors are allowed. How does 3/20 score?", 0, [["Passes at the limit", "Exactly 15% is allowed."], ["Fails at equality", "The bound is inclusive."], ["Cannot calculate", "Both counts are known."]]],
      ["At least six tests per style are required. Counts are eight and five. What follows?", 1, [["Pass on total", "Each style needs six."], ["Hold for missing coverage", "Five falls one short."], ["Pass on average", "A mean hides the shortage."]]]],
  ], [
    ["A guide requires at most 20% errors per room and confirmed expiry. Rates are 0/8 and 1/5. Expiry is unknown. What should the lead record?", 2,
      [["Release on quality", "Expiry remains required."], ["Reject on room errors", "Both rooms meet the limit."], ["Hold for an expiry test", "The numerical limits pass but removal needs verification."]]],
    ["A forbidden note appears in the dashboard after restart. Rules require a pause and director approval to resume. Which handoff fits?", 0,
      [["Pause, use manual labels and refer field details for review before director approval", "This preserves continuity and restart authority."], ["Send the note to all staff and continue", "That repeats the exposure and skips the pause."], ["Hide the note and let the editor restart", "Visibility alone cannot establish a repair and the editor lacks authority."]]],
  ]),
};
