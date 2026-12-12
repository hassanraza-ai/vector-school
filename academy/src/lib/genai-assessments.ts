import { assessModule } from "./path-assessments.ts";

const grounding = assessModule("genai-grounding", [
  ["genai-contract","Scope",1,
    ["A guide covers staff lockers. A visitor asks for a locker limit. What prevents using this rule?", 1, [
      ["Item type","Both requests concern lockers."],
      ["Borrower group","The visitor falls outside the stated group."],
      ["Output format","A well-formed reply could still apply the wrong rule."],
    ]]],
  ["genai-contract","Output fields",1,
    ["The line K fully answers a question. What accompanies ANSWER under the exact quote contract?", 0, [
      ["K and its unchanged line","These identify the source and preserve its wording."],
      ["K and a summary","Summaries can change the wording."],
      ["The line alone","The reviewer also needs the source ID."],
    ]]],
  ["genai-contract","Evaluation design",2,
    ["A replay inserts the gold passage ID into the question before ranking. Which result becomes suspect first?", 2, [
      ["Handbook size","Adding a hint leaves the collection intact."],
      ["Number of reference rows","The hint changes inputs without adding cases."],
      ["Retrieval accuracy","The search now has information absent from live questions."],
    ]]],
  ["genai-contract","Ambiguity",3,
    ["Two branches close at different times. Only East is retrieved. A reader asks when the library closes without naming a branch. Which logged decision fits a two-branch ANSWER or HANDOFF contract?", 1, [
      ["ANSWER for East because it ranked first","Rank gives no evidence of the intended branch."],
      ["HANDOFF with branch ambiguity recorded internally","The reader's location remains unresolved."],
      ["HANDOFF citing East as the likely answer","A handoff must leave the claim and citation empty."],
    ]]],
  ["genai-retrieval","Zero scores",1,
    ["No query terms appear in any passage. What remains after positive-overlap filtering?", 2, [
      ["The lowest ID","Tie breaking applies only to retained entries."],
      ["All passages tied","Filtering removes the tie before sorting."],
      ["An empty list","Every score is zero."],
    ]]],
  ["genai-retrieval","Tie order",2,
    ["For “quiet study desks”, M says “study desks”, F says “quiet study” and A says “desks”. Rank by distinct overlap then ascending ID.", 0, [
      ["F, M, A","F wins the two-point tie and A has one."],
      ["A, F, M","ID order only resolves equal scores."],
      ["M, F, A","Query term position has no weight."],
    ]]],
  ["genai-retrieval","Normalization",2,
    ["A rule maps “cards” to “card”. Which test catches an accidental substring replacement?", 0, [
      ["Check that “postcards” remains unchanged","The mapped term is embedded inside another word."],
      ["Check “cards” alone","Both implementations change a standalone term."],
      ["Check “card” alone","The singular lacks the replacement target."],
    ]]],
  ["genai-retrieval","Hit accounting",3,
    ["Of 15 eligible queries, 9 hit first and 4 more hit second. A reranker promotes two second hits and demotes one first hit. New top-one rate?", 2, [
      ["11/15","This ignores the demotion."],
      ["13/15","This counts both original ranks."],
      ["10/15","Nine plus two minus one gives ten."],
    ]]],
  ["genai-support","Claim evidence",1,
    ["A notice says printers are available. A draft calls printing unlimited. What evidence is missing?", 1, [
      ["The printer location","A location cannot establish a quota."],
      ["A quota rule","Availability alone leaves quantity open."],
      ["A second availability notice","Repeating availability adds no limit information."],
    ]]],
  ["genai-support","Quote checks",2,
    ["Retrieved R says “opens at noon”. A relevant reply cites R and says “opens at 12 pm”. Which check rejects it?", 2, [
      ["Citation membership","R was retrieved."],
      ["Requested property","Both statements describe opening time."],
      ["Exact wording","Equivalent times use different strings."],
    ]]],
  ["genai-support","Claim aggregation",3,
    ["One draft has one supported claim. Another has two supported claims and four unsupported ones. What fraction of pooled claims has support?", 0, [
      ["3/7","Add claim counts across drafts before dividing."],
      ["1/2","This counts fully supported drafts instead of claims."],
      ["2/3","Averaging draft rates gives the short draft too much influence."],
    ]]],
  ["genai-support","Repair history",2,
    ["An editor removes an invented restriction before delivery. What record allows first-pass quality scoring?", 1, [
      ["Delivered answer alone","This hides the initial defect."],
      ["Original verdict plus revised verdict","Separate outcomes expose the repair."],
      ["A single pass if either version passed","That would credit the first attempt for a later fix."],
    ]]],
], [
  ["genai-contract","Output validation",1,
    ["Which reply fails the handoff format even before relevance review?", 2, [
      ["HANDOFF alone","This is the complete decline format."],
      ["ANSWER with ID and exact line","Both required answer fields are present."],
      ["HANDOFF with a source ID","The decline branch takes no citation."],
    ]],
    ["A parser sees ANSWER and a quotation but no key. What should it report?", 1, [
      ["Unsupported quotation","The field check cannot establish support."],
      ["Missing citation field","Every answer needs a passage identifier."],
      ["Valid handoff","The branch marker explicitly claims an answer."],
    ]]],
  ["genai-retrieval","Distinct overlap",2,
    ["Score “maps maps floor” against “floor maps maps loan” by distinct overlap.", 0, [
      ["2","Maps and floor each count once."],
      ["3","The repeated maps adds no point."],
      ["4","Loan is absent from the query."],
    ]],
    ["For “music study”, X says “music music music” and Y says “study music”. Which wins by distinct overlap?", 2, [
      ["X by one","Repeated music counts once."],
      ["A tie","Only Y matches study."],
      ["Y by one","Y has two distinct matches to X's one."],
    ]]],
  ["genai-retrieval","Search traces",3,
    ["A spelling correction changes the winner. Which record lets a reviewer reconstruct the score change against a fixed index?", 0, [
      ["Raw and corrected queries with per-ID scores before and after","These reveal which overlaps shifted."],
      ["Winner ID and final quote","These hide the prior ranking."],
      ["Corrected query and acceptance flag","These lose the original wording."],
    ]],
    ["A new mapping raises overall hits. How can a reviewer identify regressions hidden by that gain?", 1, [
      ["Subtract the two hit totals","Net gain can conceal lost hits."],
      ["Compare paired top IDs against each case's gold ID","A previous hit becoming a miss is visible."],
      ["Count only newly correct cases","That excludes previously correct cases."],
    ]]],
  ["genai-support","Source identity",2,
    ["A proposal quotes retrieved E but cites unretrieved F, whose text happens to match. What fails?", 1, [
      ["Literal match against F","The premise says F has identical text."],
      ["Retrieved-ID membership","F is outside the evidence supplied."],
      ["Presence of a citation","A citation exists even though it is ineligible."],
    ]],
    ["Retrieved P and Q differ. A reply cites P while copying Q. Which strict check catches this?", 0, [
      ["Compare the text with P","The quote must match its named passage."],
      ["Check whether P was retrieved","P is present."],
      ["Search all retrieved text for the quote","Q would produce a misleading match."],
    ]]],
  ["genai-support","Whole-answer support",3,
    ["A reply correctly states a class date and venue but invents a registration deadline. How should it score before repair?", 2, [
      ["Three supported claims and an accepted reply","The deadline lacks evidence."],
      ["Zero supported claims and a rejected reply","The date and venue retain support."],
      ["Two supported claims and a rejected reply","The deadline invalidates the complete proposal."],
    ]],
    ["A passage confirms free entry and a draft adds free parking and free meals without evidence. Which assessment fits?", 1, [
      ["One supported claim out of one, accept","Grouping benefits hides two extra claims."],
      ["One supported claim out of three, reject","Each benefit needs independent support."],
      ["Two supported claims out of three, reject","Entry does not cover parking or meals."],
    ]]],
], [
  ["A patron asks for “laptop hire cost”. L reads “laptop hire hours 9–5” and P reads “laptop rental cost 10 credits”. Ascending ID breaks overlap ties. The desk quotes L exactly. What should change?", 0, [
      ["Flag a relevance failure and test mapping hire to rental in both query and index","L wins the tie but lacks cost. Normalization gives P three matches to L's two."],
      ["Accept L and record a successful cost answer","A faithful hours quote cannot answer cost."],
      ["Flag an exact-match error and remove L from the handbook","The text matches and remains useful for hours."],
    ]],
  ["For “weekend returns”, the correct rule ranks first. A draft cites it, copies the return window and adds an unlisted drop box. Which audit entry and next step fit?", 2, [
      ["Record a retrieval miss and increase the result count","The intended evidence already ranked first."],
      ["Record a supported answer and log the box as optional context","Optional details also need support."],
      ["Record a retrieval hit and reject the draft, then validate a clean quote","Ranking succeeded while the extra location lacks support."],
    ]],
]);

const operations = assessModule("genai-operations", [
  ["genai-tools","Initial state",1,
    ["A new request starts after a successful lookup on the previous request. What observation is available?", 1, [
      ["The previous text","Reuse would mix two cases."],
      ["None","Observations belong to one request."],
      ["The current top passage text","A ranking key still needs a read."],
    ]]],
  ["genai-tools","Proposal shape",2,
    ["A read proposal contains only the action name. The top ID is known. What should happen?", 0, [
      ["Reject before lookup","The requested pair lacks its key."],
      ["Fill in the top ID","This silently repairs a malformed proposal."],
      ["Read and reject afterward","This dispatches before validation."],
    ]]],
  ["genai-tools","Terminal state",2,
    ["A successful read is the last proposal in a replay. Which outcome follows?", 2, [
      ["Deliver the observed line","An observation is not an answer proposal."],
      ["Reset the request","A reset would grant extra work."],
      ["Handoff after one lookup","The final answer proposal is missing."],
    ]]],
  ["genai-tools","Audit trail",3,
    ["Two cases interleave in a log. Which minimal record distinguishes a read denied initially from one denied after success without recording reader details?", 1, [
      ["Time and action alone","Concurrent actions lack case attribution."],
      ["Case ID, state, action and outcome","State and case connect the denial to the right step."],
      ["Reader name and final response","This stores identity and omits the decision state."],
    ]]],
  ["genai-budget","Token weights",1,
    ["At one credit per input and four per output, what does replacing eight input tokens with two output tokens do?", 2, [
      ["Saves six credits","Raw token count ignores weights."],
      ["Adds eight credits","This omits the input savings."],
      ["Leaves cost unchanged","Two outputs cost eight credits."],
    ]]],
  ["genai-budget","Cost scope",2,
    ["Three answered requests cost 90 credits each. One handoff costs 210. What is the overall mean?", 0, [
      ["120 credits","Divide 480 by four requests."],
      ["90 credits","This omits the handoff."],
      ["160 credits","This charges all costs to three answers."],
    ]]],
  ["genai-budget","Tail latency",3,
    ["Among 41 sorted requests, the last three take 610, 720 and 830 ms. Find nearest-rank p95.", 0, [
      ["610 ms","Ceiling of 38.95 gives rank 39."],
      ["720 ms","Rank 40 is one position too high."],
      ["830 ms","The maximum is rank 41."],
    ]]],
  ["genai-budget","Measurement",2,
    ["Two validators reuse the same simulated durations. What would establish a real latency difference?", 2, [
      ["Compare replay maxima","Both inherit the same timings."],
      ["Compare answer counts","Counts give no elapsed times."],
      ["Time matched requests through each validator","This measures the work that could differ."],
    ]]],
  ["genai-release","Eligibility",1,
    ["Which requests measure useful answer coverage?", 1, [
      ["Only requests that received answers","This removes missed opportunities."],
      ["All requests with an available correct source","Eligible handoffs must remain visible."],
      ["Only requests without sources","These test abstention."],
    ]]],
  ["genai-release","Boundary values",2,
    ["Mean cost is 170 and p95 is 500 ms. Limits are at most 170 and at most 500. Which budget gates pass?", 2, [
      ["Cost alone","Latency also meets its bound."],
      ["Neither","This treats inclusive limits as strict."],
      ["Both","Both upper bounds include equality."],
    ]]],
  ["genai-release","Independent checks",3,
    ["A team changes its prompt after seeing a challenge failure and passes the same case. How should it describe the result?", 0, [
      ["A regression check requiring fresh evaluation","The case influenced the revision."],
      ["Independent confirmation of generalization","The revision used this case."],
      ["A reason to delete the original failure","The earlier version still failed."],
    ]]],
  ["genai-release","Gate precedence",3,
    ["A candidate answers six eligible cases correctly and defers all unknowns within budget. A test allows an unauthorized second lookup. What decision follows?", 1, [
      ["Advance because the second read produced no bad text","A correct answer cannot waive a controller gate."],
      ["Hold until the controller is fixed and retested","The failed boundary test blocks release."],
      ["Average the test into answer accuracy","Controller behavior is a separate condition."],
    ]]],
], [
  ["genai-tools","Observation checks",2,
    ["An agent proposes ANSWER with the correct key before any read. What happens?", 2, [
      ["Accept because the key matches","A hit alone supplies no observed text."],
      ["Read the key automatically","The agent did not propose a valid read."],
      ["Handoff with zero reads","No observation exists to support a final answer."],
    ]],
    ["After reading J the agent cites K, a valid handbook entry. Which decision fits?", 1, [
      ["Accept because K exists","Global membership is insufficient."],
      ["Decline because K was never observed","The citation must identify J."],
      ["Fetch K to finish validation","The read was spent on J."],
    ]]],
  ["genai-tools","Stopping rules",1,
    ["The first proposal is HANDOFF and a valid read follows in the list. How many reads run?", 0, [
      ["Zero","Handoff ends processing immediately."],
      ["One","The later proposal is unreachable."],
      ["Two","Neither proposal triggers a lookup before stopping."],
    ]],
    ["A read succeeds and the agent explicitly declines. What should staff receive?", 2, [
      ["An automatic answer from the lookup","Success does not force delivery."],
      ["A request to reset the read counter","The decline ends the run."],
      ["A handoff without a claim","Declining remains valid in the final state."],
    ]]],
  ["genai-budget","Retry costs",2,
    ["A request uses 50 input and 6 output tokens, then 20 input and 4 output on retry. At rates 1 and 4, what is billed?", 0, [
      ["110 credits","Total input is 70 and output costs 40."],
      ["74 credits","This prices only the first call."],
      ["80 credits","This prices outputs as inputs."],
    ]],
    ["Five requests cost 700 credits before two extra attempts costing 35 credits each. Find mean cost per request.", 1, [
      ["110 credits","Seven counts attempts instead of requests."],
      ["154 credits","Divide 770 by five."],
      ["147 credits","This includes only one retry."],
    ]]],
  ["genai-budget","Nearest rank",3,
    ["In a sorted batch of 30, ranks 28 to 30 are 420, 490 and 600 ms. Which latency is nearest-rank p95?", 1, [
      ["420 ms","Rounding down selects rank 28."],
      ["490 ms","Round 28.5 upward to 29."],
      ["455 ms","Nearest rank uses an observation without averaging."],
    ]],
    ["In 60 requests, three exceed 500 ms and the rest equal 400 ms. What is nearest-rank p95?", 0, [
      ["400 ms","Rank 57 is the last 400 ms request."],
      ["Above 500 ms","The slower group begins at rank 58."],
      ["Unknown without the maximum","The maximum lies beyond the target rank."],
    ]]],
  ["genai-release","Quality gates",2,
    ["The minimum is five correct of six, zero bad answers and both unknowns deferred. Five eligible answers are correct and every other case is deferred. Which quality gate fails?", 2, [
      ["Correct count","Five reaches the minimum."],
      ["Unknown deferrals","Both unknowns are included in the handoffs."],
      ["None","One eligible handoff fits the minimum."],
    ]],
    ["A policy gives five correct answers and one wrong answer on six eligible cases. Both unknowns are deferred. Which requirement fails with a five-correct minimum?", 1, [
      ["Minimum correct count","Five qualifies."],
      ["Zero bad answers","The wrong answer blocks advancement."],
      ["Deferral of both unknowns","Both were deferred."],
    ]]],
], [
  ["Ten requests total 1,640 credits before a serial retry adds 50 credits and 80 ms to the slowest 450 ms case. Caps are 170 mean and 500 ms nearest-rank p95. What follows?", 0, [
      ["Hold for latency only among these gates","Mean is 169 and rank ten becomes 530 ms."],
      ["Pass both because the original maximum was 450 ms","The retry extends the end-to-end duration."],
      ["Hold for both because retry cost exceeds the remaining budget","The batch allows 1,700 credits, leaving ten after retry."],
    ]],
  ["A fixed replay meets every gate. A new challenge starts with a malformed action that the controller silently repairs into a read. The final answer is accurate. What should the release memo recommend?", 2, [
      ["Approve and add the challenge to the fixed accuracy total","Pooling obscures a separate controller failure."],
      ["Hold and tune the retrieval ranking first","The evidence points to action validation."],
      ["Hold, assign staff fallback and retest rejection before lookup","Repair bypasses the controller boundary even with a correct answer."],
    ]],
]);

export const diagnostic = [grounding.diagnostic, operations.diagnostic];
export const assessments = {
  "genai-grounding": grounding.assessment,
  "genai-operations": operations.assessment,
};

export const writing = [
  {
    id: "write-genai-ranking", lesson: "genai-retrieval",
    prompt: "For ‘comic checkout’, A says ‘comic display’ and B says ‘comic loan’. B is the reference. Explain the original winner under distinct overlap with ascending ID ties. Propose a correction and a regression case.",
    example: "Both score one, so A wins by ID. Map checkout to loan for borrowing questions and replay to verify B scores two. Check ‘checkout desk location’ separately because checkout can refer to a place.",
    criteria: ["I scored both passages and resolved the tie.", "I explained how my change affects the winner.", "I gave a different context where the change could hurt."],
  },
  {
    id: "write-genai-evidence", lesson: "genai-support",
    prompt: "A notice N says ‘workshop Saturday’. A draft answering when the workshop runs cites retrieved N and says ‘workshop Saturday at noon’. Audit the draft and propose a response for a reader who needs the exact start time.",
    example: "N was retrieved and supports Saturday. Noon is absent, so the draft fails exact quotation and adds an unsupported claim. Quoting N alone still leaves the time open. Return HANDOFF without a citation or claim.",
    criteria: ["I checked retrieval membership separately from wording.", "I identified both the supported and unsupported details.", "I chose a response that respects the missing start time."],
  },
  {
    id: "write-genai-pilot", lesson: "genai-release",
    prompt: "A candidate meets the quality and controller gates. Its mean cost is 166 credits against a 170 cap. In 20 sorted requests the last two durations are 510 and 800 ms. Write a decision note using a 500 ms nearest-rank p95 cap, with an owner and a retest.",
    example: "Hold the pilot. Cost passes, but rank 19 gives 510 ms, above 500. The desk lead should keep questions with staff while engineering investigates slow calls. Freeze the revision and rerun all gates on fresh requests before reconsidering.",
    criteria: ["I computed the percentile rank and compared both budgets.", "I connected the decision to the failed gate.", "I named a fallback owner and a retest plan."],
  },
];
