# North Quay Library • desk trial v1

All records and policies are fictional. Work locally with this packet alone.

## Discovery notes

A clerk says “Finding the exception in the handbook takes longer than typing.”
A patron says “I need to know whether to come in today.”
A supervisor timed 40 requests from receipt to checked reply during one quiet morning.
With manual lookup the mean was 6 minutes. No evening shifts were sampled.
The service goal is a checked answer within four minutes, including corrections.

Two feasible changes fit the same setup budget individually. In planning interviews,
staff estimated a searchable card would save 1 minute on each of 900 monthly cases.
They estimated AI suggestions would save 2 minutes on 500 cases, with zero gain
on the remaining 400. These estimates compare each intervention to manual lookup.
Only the card is available as the fallback. Automatic sending is out of scope.

## Data contract and reference actions

The desk lead allows synthetic request codes and policy v1 for this internal exercise.
No patron identifiers or raw conversations may be included. An independent librarian
assigned the required first action before the test. Staff must check each suggestion.
A wrong first action requires correction and still counts as an error.

- Routine R1, opening time → HOURS
- Routine R2, book location → MAP
- Exception E1, disputed fee → LEAD
- Exception E2, lost access card → LEAD

## Freeze these rules before scoring

Both options face the same eight unique requests. The first action must match on
at least 7 of 8 overall and on every exception. At least 6 of 8 checked replies must
finish within four minutes inclusive. The AI must also have positive monthly net
value over cards. Every condition is required even for a supervised pilot.
These are teaching thresholds. Eight cases cannot certify future quality.

## Paired replay

Measure minutes from receipt to checked reply, including reading, verification
and any correction. In this replay one clerk works continuously on each request
with no queue, so elapsed minutes also measure staff time. Separate staff
replayed the two workflows. No assignments were randomized.

| ID | Code | Card first | Card min | AI first | AI min |
|---|---|---|---:|---|---:|
| 01 | R1 | HOURS | 4 | HOURS | 2 |
| 02 | R2 | MAP | 5 | MAP | 3 |
| 03 | E1 | LEAD | 4 | LEAD | 4 |
| 04 | R1 | HOURS | 3 | HOURS | 2 |
| 05 | E2 | LEAD | 6 | MAP | 6 |
| 06 | R2 | MAP | 4 | MAP | 3 |
| 07 | R1 | HOURS | 3 | HOURS | 2 |
| 08 | R2 | HOURS | 3 | MAP | 2 |

## Operating scenario

Assume the paired average saving applies to all 900 monthly requests. Value each
freed staff hour at 24 credits. Relative to cards, AI adds 0.10 credits per request
and 180 credits per month for maintenance. Ignore one-time setup for this comparison.
Repeat at 450 requests with unchanged unit costs, time saving and monthly maintenance.
These projections value capacity. No staffing change has been agreed.

## Copy into your submission

1. User, decision, observed problem, missing evidence and follow-up question
2. Reach × minutes by option, reversal scenario and comparator
3. Allowed inputs, reference owner, split rule, retention and dispute handling
4. Per-ID expected action, two match flags, two on-time flags and paired minutes saved
5. Aggregate and slice fractions, gate verdicts and limitations
6. Two volume scenarios, gross capacity, added spend, net value and return on spend
7. Decision, evidence, owner, fallback, stop trigger and conditions for a fresh test
