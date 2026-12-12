import { diagnostic as genaiDiagnostic } from "./genai-assessments.ts";
import { diagnostic as mlopsDiagnostic } from "./mlops-assessments.ts";
import { diagnostic as visionDiagnostic } from "./vision-assessments.ts";
import { diagnostic as nlpDiagnostic } from "./nlp-assessments.ts";
import { diagnostic as productDiagnostic } from "./product-assessments.ts";
import { diagnostic as researchDiagnostic } from "./research-assessments.ts";
import { placementItem as item, type DiagnosticGroup } from "./diagnostic.ts";

const foundations: DiagnosticGroup[] = [
  {
    module: "ai-literacy", count: 5, items: [
      item("placement-f01", "what-counts-as-ai", "Learned and written rules", 2,
        "One newsletter filter uses thresholds written by staff. A second fits its thresholds from labeled newsletters. What establishes that the second filter used machine learning?", 1, [
          ["It uses a threshold.", "A threshold can be written by a person or fitted from examples."],
          ["It fits its decision rule from labeled examples.", "The rule depends on examples through a fitting process."],
          ["It reads a newsletter every time it runs.", "Using a new input at prediction time does not establish training."],
        ]),
      item("placement-f02", "classifier-generalization", "Training and inference", 2,
        "A trained recycling classifier labels a new photograph. Nobody updates the classifier during that operation. What is happening?", 0, [
          ["Inference.", "The fitted rule is being applied to a new input."],
          ["Training.", "Training would update the rule from examples."],
          ["Held-out evaluation by itself.", "Evaluation also needs a known outcome or another independent measure."],
        ]),
      item("placement-f03", "sampling-gaps", "Coverage of a sample", 1,
        "A school surveys only students who attend its morning club. It wants an estimate for every student. Which experience is easiest for the survey to miss?", 2, [
          ["Students who attend every morning.", "They have frequent opportunities to be surveyed."],
          ["The first student to answer.", "That response is already represented."],
          ["Students unable to attend before class.", "The sampling process may systematically exclude them."],
        ]),
      item("placement-f04", "classifier-generalization", "Testing on new examples", 1,
        "Which comparison tests whether a model can label examples it did not train on?", 1, [
          ["Score it again on the examples it used to learn.", "That measures fit on known examples."],
          ["Score it on a separate set with known labels.", "The separate labels let you check unseen predictions."],
          ["Review how long training took.", "Training time does not measure prediction quality."],
        ]),
      item("placement-f05", "sampling-gaps", "Using results across groups", 3,
        "A park-photo classifier scores 94% on a test dominated by sunny photos. The result will be used at night. What would make the deployment claim more defensible?", 0, [
          ["Report a held-out night result and its sample size.", "This tests the underrepresented condition and gives context for its uncertainty."],
          ["Collect more sunny photos and report one larger test.", "More data from the same condition leaves night performance uncertain."],
          ["Infer that the remaining 6% of errors occurred at night.", "An overall score cannot locate its errors without breakdowns."],
        ]),
      item("placement-f06", "classifier-generalization", "Independence of a test set", 3,
        "A model trained on photos of 20 individual objects is tested on new angles of those same objects. It will later classify objects it has never seen. Which split better matches that goal?", 2, [
          ["Assign individual photos to test at random.", "Related photos of the same object can still appear on both sides."],
          ["Test on the original first photo for each training object.", "The object survives across the boundary."],
          ["Keep all photos of an object together and reserve whole objects.", "This measures results on identities the model did not encounter."],
        ]),
    ],
  },
  {
    module: "representations", count: 5, items: [
      item("placement-f07", "forward-pass", "Activation functions", 2,
        "One hidden unit receives a raw value of −3. A ReLU precedes an output weight of 2. How much does this unit contribute after ReLU?", 2, [
          ["−6.", "That multiplies the raw value before applying the activation."],
          ["2.", "The weight scales the activated value."],
          ["0.", "ReLU changes the negative value to zero before multiplication."],
        ]),
      item("placement-f08", "convolution", "Signed filter responses", 2,
        "A two-cell filter has weights [1, −1]. It covers the values [4, 1]. What is its response?", 0, [
          ["3.", "Multiply corresponding values and sum 4 + (−1)."],
          ["5.", "Adding both inputs ignores the negative weight."],
          ["−3.", "This applies the weights in reverse."],
        ]),
      item("placement-f09", "embedding-space", "Distances in a representation", 1,
        "Two items have the smallest measured distance among candidates for a search. What does this establish directly?", 1, [
          ["Both items answer the query correctly.", "A representation distance does not verify the answer."],
          ["Those candidates are closest under the representation and metric used.", "The metric ranks vectors in this representation."],
          ["They contain identical words.", "Different inputs can be mapped to nearby vectors."],
        ]),
      item("placement-f10", "forward-pass", "Layer inputs and outputs", 1,
        "During a forward pass, what gets sent from one layer to the next?", 0, [
          ["The values computed by the current layer.", "The next operation uses the previous layer’s outputs."],
          ["Only the original input, every time.", "A layer normally receives values from an earlier computation."],
          ["A new set of fitted weights.", "The forward pass uses the current weights."],
        ]),
      item("placement-f11", "embedding-space", "Projection and hidden dimensions", 3,
        "Two points share their plotted x and y coordinates. Their unplotted z coordinates are 1 and 6. If all three coordinates have equal weight, what is their full Euclidean distance?", 1, [
          ["0.", "The projection hides the difference on z."],
          ["5.", "The only differing coordinate is z, where the difference is five."],
          ["7.", "Distance measures the difference between the z values."],
        ]),
      item("placement-f12", "convolution", "Stride and patch centers", 3,
        "A filter starts at column 1, covers two columns at a time, and uses stride 2. Which pair of columns will it cover next, with no padding?", 2, [
          ["2 and 3.", "This moves the filter one column."],
          ["1 and 3.", "Stride moves the whole filter and preserves adjacency within the patch."],
          ["3 and 4.", "The starting column advances from 1 to 3."],
        ]),
    ],
  },
  {
    module: "ai-tools", count: 5, items: [
      item("placement-f13", "verify-generated-claims", "Checking claims against evidence", 2,
        "An assistant says a public archive is open until 8 p.m. on Sunday. What should you do before relying on that answer?", 1, [
          ["Ask the same assistant to answer again.", "Repeated wording is not independent evidence."],
          ["Find the archive’s published Sunday hours and check their date.", "This verifies the specific claim against a relevant primary source."],
          ["Accept the answer because it names the archive.", "A specific answer can still be wrong."],
        ]),
      item("placement-f14", "attention-context", "Changing the query", 2,
        "A model keeps the same keys and values. It uses a changed query that matches one key more closely. What can change?", 2, [
          ["The stored values must change.", "The values in this operation stay fixed."],
          ["Only the displayed labels can change.", "The query affects the score calculation itself."],
          ["The weights and the weighted output.", "New query–key scores can change how much each value contributes."],
        ]),
      item("placement-f15", "safe-prompting", "Minimizing sensitive inputs", 1,
        "You need help writing a generic invitation. The original note contains a private address. Which input is enough?", 0, [
          ["The purpose, tone, and a fictional address placeholder.", "These provide the needed context without exposing the original address."],
          ["The entire private note.", "A generic invitation does not need that identifying detail."],
          ["The private address with the name removed.", "The address can still be identifying information."],
        ]),
      item("placement-f16", "verify-generated-claims", "Evidence that addresses the claim", 1,
        "A reply says a museum allows food inside galleries. Which source answers that claim most directly?", 2, [
          ["A list of nearby cafés.", "It does not address rules inside the galleries."],
          ["A review of a different museum.", "Another museum’s policy is not evidence for this one."],
          ["The museum’s visitor policy on gallery food.", "It addresses the location and rule named in the claim."],
        ]),
      item("placement-f17", "attention-context", "Masked attention", 3,
        "Three values contribute to attention. One is masked before the weights are normalized. What happens to the weights on the remaining two?", 0, [
          ["They share the full weight of 1.", "The masked position contributes zero and normalization uses the remaining positions."],
          ["They must become 0.5 each.", "Their relative scores still affect their weights."],
          ["Their sum stays below 1.", "The weights are normalized after the mask is applied."],
        ]),
      item("placement-f18", "safe-prompting", "Evaluating a prompt safely", 3,
        "A team wants to compare two prompts for summarizing support tickets. Which test protects private data and supports a fair comparison?", 1, [
          ["Use one real ticket for each prompt.", "It may expose private data and changes the input between prompts."],
          ["Use the same synthetic tickets and the same scoring rubric for both prompts.", "The inputs are safe to share and differences can be compared under a common standard."],
          ["Try the prompts on unrelated tasks and count response length.", "That confounds the task and may reward irrelevant detail."],
        ]),
    ],
  },
  {
    module: "ai-use-case-audit", count: 5, items: [
      item("placement-f19", "audit-an-ai-use-case", "Comparing with a baseline", 2,
        "A team wants to add an assistant to answer questions about a return policy. Which baseline helps judge whether it adds value?", 2, [
          ["The slowest answer the assistant has ever given.", "This does not represent the service people use today."],
          ["A tool for an unrelated policy.", "It is not a valid comparator for the same task."],
          ["The results people get from the current policy page or staff process.", "The baseline is what the proposed assistant must improve on."],
        ]),
      item("placement-f20", "ai-risk-decisions", "Accountability for a mitigation", 2,
        "A booking assistant sometimes misses accessibility requests. Which mitigation is easiest to verify in a pilot?", 0, [
          ["Route accessibility requests to a named staff role and check that they receive a response.", "This identifies the action, owner, and observed outcome."],
          ["Promise to improve accessibility later.", "Without an owner or measurable action, there is no evidence it happened."],
          ["Hide accessibility requests from the pilot report.", "Omitting failures prevents the pilot from finding risks."],
        ]),
      item("placement-f21", "ai-risk-decisions", "Affected people", 1,
        "A scheduling tool is purchased by a venue manager. Who else should the assessment consider?", 1, [
          ["Only the developer who built it.", "The developer is one party with a role, and the decision affects other people."],
          ["Visitors whose bookings and access depend on its decisions.", "People affected by the outcome matter even when they do not buy the tool."],
          ["Only competing venues.", "Competition does not identify the direct effects of a scheduling error."],
        ]),
      item("placement-f22", "audit-an-ai-use-case", "Recording evidence", 1,
        "What makes a finding in a use-case audit easier to reproduce?", 2, [
          ["A confidence statement alone.", "A confidence statement leaves the observation and method unspecified."],
          ["A recommendation with no test details.", "Readers cannot trace the recommendation to its evidence."],
          ["The input, expected outcome, observed outcome, and reference used.", "These describe the case and how its result was judged."],
        ]),
      item("placement-f23", "audit-an-ai-use-case", "Limiting a pilot to the evidence", 3,
        "A help bot answers standard opening-hours queries correctly but invents policies for exceptional cases. Which proposed enlargement fits the findings?", 1, [
          ["Handle exceptional cases first because they are harder for staff.", "This exposes users to the observed weakness."],
          ["Pilot the standard queries and route exceptions to staff with a clear stop condition.", "The scope follows the demonstrated capability and monitors the failure mode."],
          ["Release both types after rewording the report.", "Changing the report does not change the performance."],
        ]),
      item("placement-f24", "ai-risk-decisions", "Choosing a stopping criterion", 3,
        "The pilot offers appointment suggestions. A recurring error is that it presents full slots as available. Which stopping criterion is actionable?", 0, [
          ["Pause when verified slot errors exceed the agreed limit and return bookings to staff.", "This ties a measurable failure to a response."],
          ["Pause if the tool feels unreliable.", "It lacks a shared definition of when to act."],
          ["Pause only when overall usage declines.", "Usage is an indirect signal and may hide booking errors."],
        ]),
    ],
  },
];

const engineer: DiagnosticGroup[] = [
  {
    module: "ml-data-and-framing", count: 4, items: [
      item("placement-m01", "prepare-reproducible-data", "Cleaning a CSV measurement", 2,
        "A temperature column contains numerical strings and the text unknown. A downstream model needs numeric values. Which transformation should you test?", 1, [
          ["Drop the entire column automatically.", "Valid measurements still carry information."],
          ["Parse numeric strings and represent unknown as missing using a documented rule.", "This preserves valid values and makes the handling of missingness explicit."],
          ["Replace unknown with 0 without recording it.", "Zero is a measurement and would silently alter its distribution."],
        ]),
      item("placement-m02", "prevent-data-leakage", "Prediction-time feature availability", 2,
        "A model predicts late shipments at dispatch. Which field is unavailable at that time?", 2, [
          ["The planned route distance.", "The plan is available before dispatch."],
          ["The promised delivery date.", "This is known when the shipment is scheduled."],
          ["The actual delivery timestamp.", "That timestamp is observed after the prediction target occurs."],
        ]),
      item("placement-m03", "prepare-reproducible-data", "Python control flow", 1,
        "What does the Python expression len([reading for reading in [4, 9, 12] if reading > 8]) return?", 0, [
          ["2.", "Only 9 and 12 pass the filter, so the resulting list has two entries."],
          ["3.", "That is the length before the filter is applied."],
          ["21.", "That adds the retained readings instead of counting them."],
        ]),
      item("placement-m04", "frame-a-prediction", "Baselines for rare outcomes", 3,
        "Only 2% of manufactured parts need inspection. A model reports 98% accuracy. What is the most informative initial comparison?", 2, [
          ["Compare with 50% accuracy because there are two labels.", "The observed class frequencies are not balanced."],
          ["Compare with its training accuracy alone.", "That does not tell you what a trivial policy does on the same cases."],
          ["Compare with a never-flag policy and report how many positives each policy catches.", "The baseline may match 98% accuracy while finding none of the parts that need inspection."],
        ]),
      item("placement-m05", "prevent-data-leakage", "Splitting repeated observations", 3,
        "Each patient has several measurements. The intended model will be used on entirely new patients. Which split tests that condition?", 1, [
          ["Randomly split measurement rows.", "A patient can then be seen during both fit and evaluation."],
          ["Reserve whole patient IDs and keep all their measurements on one side.", "This tests generalization to new patients."],
          ["Put every patient’s first measurement in the test set.", "The same patients can still appear in training."],
        ]),
    ],
  },
  {
    module: "optimization", count: 4, items: [
      item("placement-m06", "fit-a-first-model", "Mean absolute error", 2,
        "A fitted line predicts 7, 10, and 8 for targets 5, 10, and 9. What is its mean absolute error?", 2, [
          ["1/3.", "That can result from signed errors canceling."],
          ["3.", "That is the total absolute error before dividing by three."],
          ["1.", "The absolute errors 2, 0, and 1 average to 1."],
        ]),
      item("placement-m07", "gradient-descent", "Choosing a controlled optimizer test", 2,
        "A run repeatedly crosses a valley and its loss grows. Which next experiment isolates the step size?", 1, [
          ["Change the loss function and learning rate together.", "You could not separate their effects."],
          ["Use the same starting point and data with a smaller rate.", "The changed rate is the only difference between runs."],
          ["Start near the end of the previous trajectory and raise the rate.", "The changed starting point confounds the comparison."],
        ]),
      item("placement-m08", "fit-a-first-model", "Interpreting target types", 1,
        "The target is forecast minutes of delay, measured as a real number. Which type of task fits the target as given?", 0, [
          ["Regression.", "The prediction is a numerical quantity."],
          ["Clustering.", "Clustering discovers groups without this labeled target."],
          ["Binary classification.", "That would require converting the target to two categories."],
        ]),
      item("placement-m09", "gradient-descent", "Distinguishing stationary points", 3,
        "At a critical point the gradient is zero. A tiny x move increases the loss and a tiny y move decreases it. What can you conclude?", 2, [
          ["It is a strict local minimum.", "A local minimum would not have a nearby direction of decrease."],
          ["It is a strict local maximum.", "The x direction increases the loss."],
          ["There are uphill and downhill directions at the stationary point.", "The opposing directions show the saddle behavior."],
        ]),
      item("placement-m10", "gradient-descent", "Gradient step direction", 3,
        "The current parameter is 2, the derivative at that point is −4, and the rate is 0.25. What is the next parameter under plain gradient descent?", 1, [
          ["1.", "This adds the derivative contribution instead of subtracting it."],
          ["3.", "The update is 2 − 0.25 × (−4) = 3."],
          ["−2.", "This does not scale the derivative by the rate before the update."],
        ]),
    ],
  },
  {
    module: "ml-evaluation", count: 4, items: [
      item("placement-m11", "evaluate-classifier", "Precision at fixed capacity", 2,
        "Two operating points each flag 80 cases. One catches 48 positives and the other catches 56. Both use the same held-out cases. Which report is justified?", 0, [
          ["The second has higher precision at that review load.", "The denominators are the same and the second correctly flags more cases."],
          ["Their precision is equal because both flag 80.", "The number of true positives also matters."],
          ["The first has higher recall.", "Both used the same set of actual positives, and the first found fewer."],
        ]),
      item("placement-m12", "build-a-pipeline", "Where to fit preprocessing", 2,
        "In a cross-validation fold, which values should determine the median used to fill missing readings?", 2, [
          ["All rows before creating folds.", "The validation inputs would influence the fitted transformation."],
          ["Only the validation rows.", "This lets each evaluation set alter its own transformation."],
          ["Only the training rows for that fold.", "Use the learned median on the fold’s untouched validation inputs."],
        ]),
      item("placement-m13", "evaluate-classifier", "Recall denominator", 1,
        "A model detects 30 of the 40 actual positive cases. What is its recall?", 1, [
          ["30%.", "The count 30 must be divided by the total actual positives."],
          ["75%.", "Recall is 30 divided by 40."],
          ["133%.", "That reverses the numerator and denominator."],
        ]),
      item("placement-m14", "estimate-generalization", "Variation between validation folds", 3,
        "Validation error is low on four locations and high on a fifth. The model is meant to serve new locations. What is a useful next question?", 2, [
          ["Can we omit the fifth location as an outlier before reporting?", "It may represent a real deployment failure."],
          ["Can we report only the best location to show the model’s potential?", "This hides the observed variation across deployment contexts."],
          ["What differs in the fifth location’s cases, measurements, or sample size?", "That investigation can identify a failure condition or uncertainty worth reporting."],
        ]),
      item("placement-m15", "evaluate-classifier", "Separating tuning and final testing", 3,
        "A team chooses a decision threshold after looking at results on a reserved batch. It then reports the score on that same batch as unbiased final evidence. What is the issue?", 0, [
          ["The reported batch influenced the chosen threshold.", "Its outcomes are now part of model selection."],
          ["A threshold is never needed for a classifier.", "Thresholds can implement operational decisions."],
          ["Using a reserved batch always understates performance.", "The concern is dependence between selection and final evidence."],
        ]),
    ],
  },
  {
    module: "ml-model-choices", count: 4, items: [
      item("placement-m16", "compare-tree-ensemble", "Comparing model complexity", 2,
        "A random forest and a simpler model have nearly the same held-out error. Which extra evidence helps decide whether the forest earns its complexity?", 1, [
          ["Its training score alone.", "Fit on training rows does not establish value on new cases."],
          ["Performance by important case group, serving cost, and consistency across the same splits.", "These can reveal practical gains or costs hidden by one aggregate."],
          ["A different test split just for the forest.", "Different splits confound the comparison."],
        ]),
      item("placement-m17", "evaluate-clusters", "Cluster stability", 2,
        "Changing the seed moves most examples into different groups. What should you investigate before using the clusters in a report?", 0, [
          ["Whether the memberships remain similar across seeds and resampling.", "A stable grouping should survive these reasonable perturbations."],
          ["Whether you can rename each cluster to the same label every time.", "Relabeling does not fix substantive membership differences."],
          ["Whether the clusters can be assigned a brighter chart color.", "Visual style does not measure grouping reliability."],
        ]),
      item("placement-m18", "evaluate-clusters", "Clustering without labels", 1,
        "You have unlabeled machine readings and want to explore possible groups. Which technique is suited to that starting point?", 2, [
          ["Fit a supervised classifier using known outcomes.", "No outcome labels have been supplied."],
          ["Apply a classification threshold to labels that do not exist.", "A threshold needs a defined score and decision."],
          ["Cluster the readings and inspect the resulting groups.", "Clustering groups inputs based on similarities without requiring labels."],
        ]),
      item("placement-m19", "compare-tree-ensemble", "Interpreting mixed comparison results", 3,
        "In two held-out time windows, a forest improves precision in busy periods while a linear model improves it in quiet periods. Which observation best supports the choice?", 0, [
          ["Compare the same policies under the periods and error costs expected in service.", "The intended usage and costs determine what the trade-off is worth."],
          ["Pick whichever single result is numerically highest.", "A selected maximum ignores the contexts that produced it."],
          ["Conclude the forest is unreliable because it works differently across conditions.", "The difference is evidence to assess, rather than proof of a universal failure."],
        ]),
      item("placement-m20", "evaluate-clusters", "Evaluating a clustering interpretation", 3,
        "A team calls a cluster “maintenance demand” because its members have similar vibration readings. Which check is needed before acting on that name?", 2, [
          ["Verify that the cluster displays as one color.", "Color displays an assignment but does not validate the interpretation."],
          ["Increase the cluster count.", "This changes the grouping without establishing the meaning."],
          ["Compare membership with independent maintenance outcomes and report discordant cases.", "An external criterion checks the proposed interpretation and its limits."],
        ]),
    ],
  },
  {
    module: "ml-deployment", count: 4, items: [
      item("placement-m21", "serve-a-model", "Input validation at the service boundary", 2,
        "The service requires a numerical temperature. What should it do when a request has a text value with no documented conversion?", 2, [
          ["Convert every unexpected value to zero.", "This changes the input meaning and hides a request error."],
          ["Accept it and omit the temperature silently.", "The caller needs a clear response under the stated contract."],
          ["Return an input error that describes the expected type.", "A clear validation error lets the caller correct the request."],
        ]),
      item("placement-m22", "plan-for-deployment-failures", "Choosing a monitoring response", 2,
        "A new machine starts producing twice as many missing readings. The validation study had very few such cases. What is an appropriate response?", 0, [
          ["Alert the owner and evaluate performance for that machine before expanding automation.", "Missingness changes the operating conditions and warrants targeted evidence."],
          ["Assume the original validation score still applies.", "The original study gave little evidence about this new condition."],
          ["Infer failure on every case from the missingness statistic alone.", "A changed input is a reason to investigate, without establishing every outcome."],
        ]),
      item("placement-m23", "build-an-ml-service", "Recording a reproducible version", 1,
        "Which information lets a teammate identify what generated a prediction later?", 1, [
          ["Which team member opened the report.", "This does not identify the model or its inputs."],
          ["The deployed model and pipeline versions and the documented request inputs.", "These identify the computation to reproduce."],
          ["The number of training attempts alone.", "The count does not identify which run was deployed."],
        ]),
      item("placement-m24", "plan-for-deployment-failures", "Rollback triggers", 3,
        "A new model’s rate of missed inspections crosses the agreed stop threshold. Which runbook action best limits exposure?", 1, [
          ["Wait until the aggregate accuracy also falls.", "This delays the predefined response to a costly error."],
          ["Pause the new policy, restore the last known usable version or manual review, and verify the recovery.", "This executes the planned control and confirms the outcome."],
          ["Delete current monitoring records before comparing versions.", "Those records are needed to understand the incident."],
        ]),
      item("placement-m25", "build-an-ml-service", "Testing the deployed contract", 3,
        "A pipeline handles missing categorical values offline but the deployed JSON endpoint rejects a documented valid request. Which added test addresses the failure?", 0, [
          ["Send that valid request to the built service and assert that its response matches the contract.", "This tests the integration boundary that failed."],
          ["Only recompute training scores.", "Training scores do not exercise parsing or the inference API."],
          ["Only check that a port is open.", "Reachability does not verify behavior for the documented input."],
        ]),
    ],
  },
];

const dataScience: DiagnosticGroup[] = [
  {
    module: "analytics-records", count: 6, items: [
      item("placement-analytics-records-1", "audit-arrivals", "Trip identity", 2,
        "A run number repeats daily. What distinguishes runs across dates on the same route?", 0, [
          ["Date and run number", "Each date starts a new set of runs."],
          ["Run number alone", "A Monday and Tuesday trip can share this number."],
        ]),
      item("placement-analytics-records-2", "clean-arrival-times", "Overnight trips", 2,
        "A bus due at 23:58 arrives at 00:04 the next day. How late is it?", 0, [
          ["6 minutes", "Two minutes to midnight plus four after it gives six."],
          ["1,434 minutes", "An absolute clock difference loses the date change."],
        ]),
      item("placement-analytics-records-3", "audit-arrivals", "Record grain", 1,
        "One row describes one bus visiting one stop. What does counting rows measure?", 1, [
          ["Distinct buses", "A bus can appear in many rows."],
          ["Stop visits", "A single run can contribute several visits."],
        ]),
      item("placement-analytics-records-4", "clean-arrival-times", "Unknown times", 1,
        "The arrival sensor failed. What should the arrival field hold?", 1, [
          ["The scheduled time", "That would fabricate a punctual arrival."],
          ["A missing value", "The actual time is unknown."],
        ]),
      item("placement-analytics-records-5", "join-arrivals", "Join multiplicity", 3,
        "Two trips share route C. A lookup has three rows for C. How many matches does an inner join on route produce for these trips?", 0, [
          ["6", "Each trip matches each of three rows."],
          ["2", "That assumes the lookup key is unique."],
        ]),
      item("placement-analytics-records-6", "join-arrivals", "Coverage", 3,
        "The log omits cancelled runs. Which table should anchor a left join to audit every scheduled trip?", 1, [
          ["The arrival log", "Missing trips cannot be recovered from the left side here."],
          ["The schedule", "Even trips with no log survive."],
        ]),
      item("placement-analytics-records-7", "clean-arrival-times", "Signed delay", 2,
        "A bus due at 08:22 arrives at 08:19. What is actual minus scheduled in minutes?", 1, [
          ["3", "This is the absolute difference."],
          ["−3", "An early arrival gives a negative delay."],
        ]),
      item("placement-analytics-records-8", "audit-arrivals", "Repeated observations", 3,
        "Two conflicting times share a supposedly unique visit key. What should happen before averaging delays?", 1, [
          ["Count both as separate trips", "This gives a single visit extra weight."],
          ["Resolve the conflict using source records", "This establishes whether the visit has one valid observation."],
        ]),
    ],
  },
  {
    module: "analytics-comparison", count: 6, items: [
      item("placement-analytics-comparison-1", "compare-late-rates", "Percentage points", 2,
        "A late rate rises from 20% to 30%. How many percentage points did it increase?", 1, [
          ["50", "Fifty percent is the relative increase."],
          ["10", "Subtract twenty from thirty."],
        ]),
      item("placement-analytics-comparison-2", "bound-missing-arrivals", "Best case", 2,
        "Of 50 scheduled runs, 6 are late and 10 unknown. What is the lowest possible full-schedule late rate?", 0, [
          ["12%", "At least six of the fifty were late."],
          ["15%", "Six divided by forty describes observed trips only."],
        ]),
      item("placement-analytics-comparison-3", "chart-route-reliability", "Rate labels", 1,
        "Two bars show percentages. What gives readers the size of each sample?", 1, [
          ["More decimal places", "Precision of display does not show sample size."],
          ["Observed trip counts", "Counts distinguish small and large samples with equal rates."],
        ]),
      item("placement-analytics-comparison-4", "compare-late-rates", "Rate comparison", 1,
        "A has 12 late trips in 100. B has 9 in 30. Which has a higher rate?", 1, [
          ["A", "The count is larger because the total is larger."],
          ["B", "Thirty percent exceeds twelve percent."],
        ]),
      item("placement-analytics-comparison-5", "bound-missing-arrivals", "Ranking uncertainty", 3,
        "A could be 10–25% late. B could be 15–20% late. Can A be ranked as more reliable for every completion of the missing data?", 1, [
          ["Yes", "A lower minimum does not guarantee a lower rate."],
          ["No", "A at 25% can be worse than B at 15%."],
        ]),
      item("placement-analytics-comparison-6", "chart-route-reliability", "Visual scale", 3,
        "Bars for 91% and 92% on-time start at 90%. Which revision keeps bar lengths proportional to rates?", 1, [
          ["Start both at 91%", "The shorter bar vanishes despite high punctuality."],
          ["Start both at zero", "The lengths then represent the rates themselves."],
        ]),
      item("placement-analytics-comparison-7", "compare-late-rates", "Pooled rates", 3,
        "Monday has 1 late trip in 10 and Tuesday has 9 in 30. What fraction of all trips was late?", 0, [
          ["25%", "Ten late trips divided by forty trips gives a quarter."],
          ["20%", "An unweighted daily average treats unequal totals equally."],
        ]),
      item("placement-analytics-comparison-8", "bound-missing-arrivals", "Upper bound", 2,
        "Of 20 trips, 12 arrived on time, 5 late and 3 are unknown. How many could be late at most?", 1, [
          ["5", "This leaves out every unknown."],
          ["8", "The three unknowns could all be late."],
        ]),
    ],
  },
  {
    module: "analytics-decisions", count: 8, items: [
      item("placement-analytics-decisions-1", "forecast-arrivals", "Forecast cutoff", 2,
        "At noon you predict the evening delay. Which input is already available?", 1, [
          ["The final daily average", "It includes evening outcomes."],
          ["Morning delays logged by noon", "These observations precede the forecast."],
        ]),
      item("placement-analytics-decisions-2", "score-reserved-days", "Binary Brier loss", 2,
        "A forecast gives 0.6 probability of lateness. The trip is punctual. What is its squared error?", 1, [
          ["0.16", "This treats the trip as late."],
          ["0.36", "Square the difference between 0.6 and zero."],
        ]),
      item("placement-analytics-decisions-3", "test-a-schedule", "Assignment", 1,
        "What does random assignment of trial days help reduce?", 0, [
          ["Selection bias in choosing trial days", "Day selection no longer depends on anticipated traffic."],
          ["The number of bus stops", "Assignment changes trial allocation only."],
        ]),
      item("placement-analytics-decisions-4", "investigate-bus-reliability", "Reproducibility", 1,
        "What helps another analyst reproduce a late rate?", 0, [
          ["A cutoff rule and the counts used", "They can reconstruct which trips counted and the denominator."],
          ["The conclusion alone", "It omits the calculation."],
        ]),
      item("placement-analytics-decisions-5", "forecast-arrivals", "Temporal validation", 3,
        "A forecast will serve future weeks. How should a final test mimic this use?", 0, [
          ["Reserve the latest weeks and fit on earlier weeks", "This respects the direction of time."],
          ["Scatter later weeks into training for earlier targets", "Training could see conditions unavailable at forecast time."],
        ]),
      item("placement-analytics-decisions-6", "score-reserved-days", "Baseline comparison", 3,
        "A forecast scores 0.15 Brier loss on sunny days and a baseline scores 0.25 on all days. What supports a fair decision?", 1, [
          ["Declare a 0.10 gain", "Different test conditions can explain the gap."],
          ["Score both on the same reserved days", "Weather and cases are then shared."],
        ]),
      item("placement-analytics-decisions-7", "test-a-schedule", "Confounding", 3,
        "Only weekends receive a new schedule and delays fall. What blocks a causal claim?", 1, [
          ["Delays are measured in minutes", "The unit does not create the comparison bias."],
          ["Weekend traffic may differ", "The schedule and day type changed together."],
        ]),
      item("placement-analytics-decisions-8", "investigate-bus-reliability", "Limits of evidence", 2,
        "A route has perfect observed punctuality but half the logs are missing. What should a report include?", 0, [
          ["Observed coverage and possible full-route rates", "This exposes sensitivity to unseen outcomes."],
          ["A guaranteed 100% on-time claim", "Missing records may hide delays."],
        ]),
      item("placement-analytics-decisions-9", "score-reserved-days", "Model selection", 3,
        "The team chose among ten models using reserved-day errors. What should support its final performance claim?", 0, [
          ["A further untouched period", "The first period influenced model choice."],
          ["The best of those ten errors", "Selecting the minimum can favor luck."],
        ]),
      item("placement-analytics-decisions-10", "forecast-arrivals", "Pooled baseline", 2,
        "In earlier records, 9 of 30 trips are late. What probability does a pooled frequency rule predict for a new trip?", 1, [
          ["0.70", "This is the on-time fraction."],
          ["0.30", "Divide nine by thirty."],
        ]),
    ],
  },
];

const deepLearning: DiagnosticGroup[] = [
  {
    module: "deep-tensors", count: 4, items: [
      item("placement-deep-tensors-1", "trace-image-axes", "Batch shape", 2,
        "A batch in NCHW order has shape (8, 3, 12, 20). How wide is each image?", 0, [
          ["20 pixels", "W is the last axis."],
          ["12 pixels", "The third axis gives height."],
        ]),
      item("placement-deep-tensors-2", "reproduce-logits", "Linear score", 2,
        "Inputs [2, 3] meet weights [4, −1] and bias 1. What is the logit?", 1, [
          ["5", "This omits the bias."],
          ["6", "Eight minus three plus one gives six."],
        ]),
      item("placement-deep-tensors-3", "trace-image-axes", "Channel count", 1,
        "How many channels describe an RGB image with no alpha channel?", 0, [
          ["3", "Red, green and blue each have one plane."],
          ["1", "A single intensity plane describes grayscale."],
        ]),
      item("placement-deep-tensors-4", "reproduce-logits", "Output interpretation", 1,
        "Can an unnormalized class logit be negative?", 1, [
          ["No", "Probability constraints apply after normalization."],
          ["Yes", "A raw score need not be a probability."],
        ]),
      item("placement-deep-tensors-5", "trace-image-axes", "Axis permutation", 3,
        "To convert NHWC to NCHW while preserving pixel locations, what is needed?", 1, [
          ["Only reshape to the target dimensions", "Reshaping can mix spatial positions with channels."],
          ["Permute the axes to (0, 3, 1, 2)", "The channel axis moves directly after the batch."],
        ]),
      item("placement-deep-tensors-6", "reproduce-logits", "Weight orientation", 3,
        "A (7, 12) input multiplies a weight matrix on the right to yield (7, 4). What shape fits?", 0, [
          ["(12, 4)", "The shared dimension is twelve and four output columns remain."],
          ["(4, 12)", "This requires a transpose before multiplication."],
        ]),
    ],
  },
  {
    module: "deep-training", count: 4, items: [
      item("placement-deep-training-1", "check-gradients", "Descent direction", 2,
        "A weight of 3 has gradient 4. What does one plain gradient descent step with rate 0.1 yield?", 1, [
          ["3.4", "Adding follows ascent."],
          ["2.6", "Subtract 0.4 from three."],
        ]),
      item("placement-deep-training-2", "compare-loss-curves", "Generalization gap", 2,
        "Training loss falls while validation loss rises steadily. What should you investigate first?", 1, [
          ["Too little training in both sets", "Additional training is already worsening validation."],
          ["Overfitting", "Fit improves only on seen data."],
        ]),
      item("placement-deep-training-3", "check-gradients", "Gradient meaning", 1,
        "What does a loss derivative with respect to a weight describe?", 1, [
          ["The current loss value", "A slope alone does not specify height."],
          ["Local sensitivity of loss", "It measures the local slope along that weight."],
        ]),
      item("placement-deep-training-4", "compare-loss-curves", "Validation role", 1,
        "Which split should guide early stopping?", 1, [
          ["Final test", "Selection would consume the independent test."],
          ["Validation", "It can guide checkpoint choice."],
        ]),
      item("placement-deep-training-5", "check-gradients", "Chain rule", 3,
        "The derivative of loss with respect to a prediction is −2. The prediction is 3w. What is the loss gradient with respect to w?", 0, [
          ["−6", "Multiply the local derivatives along the path."],
          ["1", "Adding derivatives does not compose the operations."],
        ]),
      item("placement-deep-training-6", "compare-loss-curves", "Controlled trials", 3,
        "Two learning rates used different validation splits and seeds. How can the rate comparison improve?", 0, [
          ["Use one split and matched seeds across rates", "Pairing removes avoidable variation."],
          ["Keep the best individual run per rate", "The luckiest run may hide instability."],
        ]),
    ],
  },
  {
    module: "deep-images", count: 4, items: [
      item("placement-deep-images-1", "fit-image-filters", "Output extent", 2,
        "A width-3 filter moves across width 8 at stride 1 without padding. How many positions fit?", 0, [
          ["6", "Starts zero through five each fit."],
          ["8", "The last two starts would need padding."],
        ]),
      item("placement-deep-images-2", "inspect-batch-errors", "Slice rate", 2,
        "A batch has 4 errors among 10 dark photos and 6 among 90 bright ones. Which slice has higher error rate?", 1, [
          ["Bright", "Its larger error count comes from a much larger sample."],
          ["Dark", "Four in ten exceeds six in ninety."],
        ]),
      item("placement-deep-images-3", "fit-image-filters", "Shared weights", 1,
        "Does a standard convolution learn new weights at every spatial position?", 0, [
          ["No", "The same kernel is reused across positions."],
          ["Yes", "Different patches can produce different responses with shared weights."],
        ]),
      item("placement-deep-images-4", "inspect-batch-errors", "Label checks", 1,
        "Which pair reveals a classification mismatch?", 0, [
          ["Predicted class and reference class", "Compare them for the same image."],
          ["Prediction and image width", "Width alone gives no target class."],
        ]),
      item("placement-deep-images-5", "fit-image-filters", "Kernel parameters", 3,
        "Four dense 3×3 filters each span three input channels. How many kernel weights, excluding biases?", 0, [
          ["108", "Multiply four by nine by three."],
          ["36", "That counts a single input channel."],
        ]),
      item("placement-deep-images-6", "inspect-batch-errors", "Repeated samples", 3,
        "Five misclassified crops came from one frame. What tests performance on new frames?", 0, [
          ["Split by original frame before cropping", "Related views stay together."],
          ["Randomly split individual crops", "Sibling crops can leak across sets."],
        ]),
    ],
  },
  {
    module: "deep-attention", count: 4, items: [
      item("placement-deep-attention-1", "shape-attention", "Score shape", 2,
        "Three queries score five keys. How many entries are in the attention score matrix for one head?", 0, [
          ["15", "Each query scores every key."],
          ["8", "Adding lengths misses pairwise comparisons."],
        ]),
      item("placement-deep-attention-2", "test-causal-masks", "Visible prefix", 2,
        "With one-based positions and a causal mask including self, which keys can query 3 see in a four-token sequence?", 1, [
          ["1 through 2", "That would exclude self."],
          ["1 through 3", "The prefix includes the current token."],
        ]),
      item("placement-deep-attention-3", "shape-attention", "Normalization", 1,
        "After row-wise softmax, what does a nonempty finite score row sum to?", 0, [
          ["1", "Each exponential is divided by their sum."],
          ["0", "Centering scores differs from normalization."],
        ]),
      item("placement-deep-attention-4", "test-causal-masks", "Future leakage", 1,
        "Why mask later tokens when predicting the next token?", 0, [
          ["They reveal future information", "Later context is unavailable during generation."],
          ["They increase embedding width", "Sequence length and embedding width are separate."],
        ]),
      item("placement-deep-attention-5", "shape-attention", "Head dimension", 3,
        "A width of 96 splits evenly into eight heads. What is the usual divisor for scaled dot products in one head?", 1, [
          ["√96", "This uses the entire model width."],
          ["√12", "Each key has twelve components."],
        ]),
      item("placement-deep-attention-6", "test-causal-masks", "Invariance test", 3,
        "In deterministic causal inference, changing only token 6 alters the logits at position 4. What needs investigation?", 1, [
          ["Normal access to past tokens", "Past context at position four did not change."],
          ["Information flowing from future positions", "The earlier prefix was unchanged."],
        ]),
    ],
  },
  {
    module: "deep-evaluation", count: 4, items: [
      item("placement-deep-evaluation-1", "profile-inference", "Throughput", 2,
        "One batch of 40 images finishes in two seconds. What is throughput?", 1, [
          ["0.05 images per second", "That number describes seconds per image."],
          ["20 images per second", "Divide image count by elapsed seconds."],
        ]),
      item("placement-deep-evaluation-2", "evaluate-deep-model", "Error tradeoffs", 2,
        "A candidate improves overall accuracy but doubles errors on low-light images. What should accompany the average?", 0, [
          ["Slice counts and error rates", "They expose who benefits and where performance regresses."],
          ["Only the total training loss", "Training fit cannot explain held-out slice outcomes."],
        ]),
      item("placement-deep-evaluation-3", "profile-inference", "Timing units", 1,
        "Which metric measures time until a single request returns?", 0, [
          ["Request latency", "Measure elapsed time from submission to result."],
          ["Batch throughput", "It counts work completed per time interval."],
        ]),
      item("placement-deep-evaluation-4", "evaluate-deep-model", "Test independence", 1,
        "Which data should remain untouched until the final model is chosen?", 1, [
          ["Training data", "Training requires examples to update weights."],
          ["Test data", "This preserves independent evidence."],
        ]),
      item("placement-deep-evaluation-5", "profile-inference", "Matched timing", 3,
        "Only one benchmark includes normalization. How can timing better represent both full prediction pipelines?", 1, [
          ["Repeat the mismatched timings more often", "Repeats cannot correct the difference in boundaries."],
          ["Include required preprocessing for each method on the same raw inputs", "Both measurements then capture the work from raw input to output."],
        ]),
      item("placement-deep-evaluation-6", "evaluate-deep-model", "Release criteria", 3,
        "Release requires accuracy ≥90% and p95 latency ≤50 ms. Accuracy is 94% and p95 is 62 ms. What follows?", 1, [
          ["Release on accuracy alone", "That ignores the latency requirement."],
          ["Hold release and investigate tail latency", "Both gates must pass."],
        ]),
    ],
  },
];

export const diagnosticBank: Record<string, DiagnosticGroup[]> = {
  genai: genaiDiagnostic,
  mlops: mlopsDiagnostic,
  vision: visionDiagnostic,
  nlp: nlpDiagnostic,
  product: productDiagnostic,
  research: researchDiagnostic,
  "ai-foundations": foundations,
  "machine-learning-engineer": engineer,
  "data-science": dataScience,
  "deep-learning": deepLearning,
};
