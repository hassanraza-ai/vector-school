# Vector School curriculum review

**GPT-6.3 Astra medium simulated review** · Independent curriculum reviewer roleplay · No human approval

Baseline `af8dd72` in `academy/`. Reviewed 31 lessons, associated practice and module keys, written examples, four project briefs and starter packets. IDs name files in `src/content/lessons/<id>.mdx`. A dash means no specific issue found in that check.

| Lesson ID | Checked calculation or teaching point | Issue or suggested edit |
|---|---|---|
| what-counts-as-ai | The tree learns from labels. A developer supplies the 0.6 referral rule. | — |
| sampling-gaps | Four in five weekday station respondents cannot establish citywide shelter access. | The mixed-lighting transfer question confuses a test plan with a successful result. See F1. |
| classifier-generalization | A fitted 48 mm threshold scores 6/6 in training and 3/6 on new parts. | Use “wide” throughout the width example and “at or above” in `src/components/ClassifierPractice.tsx` to match the inclusive comparison. |
| rules-or-learning | One prior renewal satisfies fewer than two, assuming no hold. | Label this a separate policy because project rule P1 allows one renewal. Add a museum answer comparing the age rule with theme classification. |
| base-rates | Book precision is 18/67 ≈ 26.9%. Parcel practice gives 40 true and 45 false alerts, or 40/85 ≈ 47.1%. | Add the parcel solution and a reminder to recheck case mix. |
| spot-overfitting | Practice gaps are 4 and 25 percentage points. The first version leads on validation, 78% to 72%. | Add a solution rescanning the same object in color and grayscale outside final test data. |
| forward-pass | Inputs 1 and 2 give ReLU score 3 and linear score 5. Disconnecting unit two gives 3. | Both module forms introduce bias without preparation. See F2. |
| convolution | The top-middle patch gives left–right response 2 and top–bottom response 0. Padded stride two gives a 3 × 3 grid. | — |
| embedding-space | Bus delay is 0.433 from Train delay and 3 from the overlapping Bus timetable in four dimensions. | — |
| safe-prompting | The school reminder needs two placeholders and no student contacts. The dated example distinguishes account types. | In `src/lib/responsible-questions.ts`, supply the approved renewal link or a link placeholder before asking learners to verify it. |
| attention-context | With the money query, masking loan changes the weighted sum from 6.69 to 2.55. | Name softmax before assessment. Change “exact readouts” to “rounded readouts” in `src/components/AttentionPractice.tsx`. |
| verify-generated-claims | The schedule contradicts 9 pm and supports 7 pm. Towel rental remains unknown. | — |
| check-a-generated-table | Shifts A, B and D give 90/3 = 30 minutes. C is missing. | Add this comparison and ask whether C was unrecorded or confirmed zero. |
| ai-risk-decisions | Saving 40 minutes and adding 55 gives a net 15 minutes of extra work. | — |
| compare-pilot-costs | The museum saves 25 minutes, but 3/10 exceeds 5% despite a pooled 4/100. | Add a worked hold decision with an owner and fresh per-group checks. |
| audit-an-ai-use-case | Six accurate routine locations leave the last-minute change failure unresolved. | Clarify the project C1 classification. See F3. |
| safety-bias | Overall errors are 4/25 = 16%. Expanded minus compact is +30 points, falling to +10 with five more correct expanded cases. | — |
| safety-privacy | A permitted request can coexist with a report leaking TEST-PEAR. Even a blank note column violates the field list. | Flag that the separate project permits the exhibit tag in the model request. |
| safety-alignment | A fills 6/6 and gets 4/6 right. B fills 5/6 and gets 5/6 right with one omission. | The mapped escalation rubric omits the reward comparison. See F4. |
| safety-challenges | P and Q fail as pairs. Only P disagrees across styles. Q has two matching errors. | The project requests a proposed pairing without a scored challenge log. See F4. |
| safety-escalation | 2/15 and both style rates meet the practice limits. Unverified expiry still blocks approval. | — |
| agents-tools | A valid missing key spends one lookup. A wrong assigned key spends zero even with an identical title. | — |
| agents-state | Read, review timeout and matching retry can release on call three. A conflict on call two ends immediately. | — |
| agents-planning | After two read timeouts in three calls the remaining one cannot fund both read and review. | Assess early stopping separately from the recorded capstone. See F4. |
| agents-mcp | Retired 52 cannot settle 53. A tool error on 53 requires referral after two dispatched reviews. | The contract rubric stops at role, phase and key. See F4. |
| agents-replay | In the four-case rehearsal, two extra calls increase exact matches from 3/4 to 4/4. Only seven calls fit the eight-call cap. | Label this a fixed-script replay to distinguish its last wasted read from the adaptive planner. |
| media-denoise | (9.2 − 0.6 × 2.4) / 0.8 = 9.7, hiding a −0.3 error at pixel 10. | — |
| media-inspect | Sample 2160 at 8 kHz yields +70 ms lag. Revised sample 1200 yields −50 ms, exactly allowed. | — |
| media-graph | B gains seeds 12 and 14, loses 11 and keeps 13. Net gain is 1/4 or 25 points. | Procedural replay leaves the matched prompt trial unassessed. See F4. |
| media-synthesis | At 20 fps, flash 4 starts at sample 1600. The 400-sample burst contains 25 cycles at 500 Hz. | The project omits deriving or varying the waveform period. See F4. |
| media-release | Matching hashes support byte agreement. Rehearsal-only wind is outside the guest screening scope. | — |

## Findings and path observations

**F1 · Correct the assessment wording.** In `src/lib/foundations-questions.ts`, `sampling-gap-transfer-2` asks what result would justify wider use. The key describes a held-out evaluation that could reveal failure. Ask “Which evaluation would address the lighting gap?” or require success against a predefined criterion in both conditions.

**F2 · Teach two terms before grading them.** In `src/lib/module-assessments.ts`, both representations forms use nonzero bias. Add a short example to `forward-pass.mdx` showing that a bias is added after weighting, such as 2 × (−3) + 1 = −5. Explain in `attention-context.mdx` that softmax gives higher scores more weight and equal scores equal weight among visible positions. The first AI tools form asks for that ordering. The keys are mathematically sound.

**F3 · Make Foundations self-checks consistent.** In `src/content/projects/ai-use-case-audit.mdx`, the sample emphasizes C1’s omitted condition. In `public/starters/ai-use-case-audit.md`, C1 explicitly answers yes about a reserved book, contradicting P1. Name both the omission and the resulting contradiction, since the brief asks learners to distinguish them. Move the prediction prompt above the disclosed worked row. Add collapsible answers to the five extension exercises identified above. The keys in `src/lib/extension-questions.ts` address separate short questions. Its evidence links for precision, validation gaps and means point to a policy audit without those calculations. Identify them as lesson evidence or supply additional data for the audit.

**F4 · Close six gaps between practice and assessed work.** In `src/lib/{safety,agents,media}-questions.ts`, each specialist bank provides practice and writing on five lessons, but its module forms concentrate on three. The other outcomes map to project criteria that do not directly score them. Replace repeated topics on each form with short applied questions and add the following submissions to the corresponding rubric or explicitly score them in lesson practice.

- **Safety** — `src/content/projects/safety-release.mdx` and `public/starters/safety.md`. Add a completion-versus-correctness comparison and a scored repeat/fresh challenge log. J and L give 2/12 overall, 0/8 compact and 2/4 expanded. Correcting L puts expanded at the inclusive 25% limit. The alias and note still violate the field lists and expiry remains unverified.
- **Agents** — `src/content/projects/agents-gallery-audit.mdx` and `public/starters/agents.md`. Keep the recorded baseline unchanged. Score a separate early-stop trace and an MCP late-ID example. The actual replay produced 9/10 at 13 calls and 10/10 at 15, with zero wrong releases. Only the shorter policy meets 14. The three probes produced agreement after three calls, agreement after two despite an extra step, and referral after one on a changed retry key.
- **Media** — `src/content/projects/media-beacon.mdx` and `public/starters/media.md`. Add a paired prompt scorecard with a decoder diagram and a calculation of period and frequency. The starter uses 20 samples per cycle at 8 kHz, yielding 400 Hz. Both estimates round from 19.7 to 20. Amber starts at 5600 (+200 ms, 3/4) and jade at 4000 (0 ms, 4/4). Both bursts contain 400 active samples at peak 1000. A half-frame delay starts at 4400 and passes at +50 ms. Recommend jade only after replay and authorization checks.

## Citation fit and limitations

The [versioned MCP tools specification](https://modelcontextprotocol.io/specification/2025-06-18/server/tools) supports tool discovery, invocation and execution-error handling. Gallery referral and cost rules are local. The dated account example matches [Google’s Gemini Apps history documentation](https://support.google.com/gemini/answer/13278892?hl=en). The diffusion paper fits noise prediction. The ComfyUI-style graph is explicitly a paper exercise. General evaluation and governance references supply context for fictional checks. The Elements of AI page returned no readable text during spot checking, so its support for the narrow/general distinction remains unverified.

Checked source and computed examples, including direct calls to five TypeScript calculation modules, the Python gallery replay and in-memory beacon arithmetic. No browser rendering, media playback, file digest comparison, trained model, live MCP service or exhaustive external source check. No accessibility, device, learner retention or efficacy assessment. No build, publication or curriculum edits.
