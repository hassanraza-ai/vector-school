// Original, deliberately incomplete examples. Never mix these with consented submissions.
type Example = { criterion: string; excerpt: string; limitation: string };
export const examples: Record<string, Example> = {
  "ai-foundations": {
    criterion: "scope",
    excerpt: "Library staff use a suggestion tool to decide which desk should receive a visitor’s question.",
    limitation: "The task and operator are clear. A visitor who is sent to the wrong desk bears a cost. How does a staff member route the same request today?",
  },
  "machine-learning-engineer": {
    criterion: "problem",
    excerpt: "A policy that flags no parts catches zero of eight defects on the reserved batches. I will compare recall.",
    limitation: "The baseline is measurable. Flagging everything also maximizes recall. How many reviews can the team do, and what does each kind of error cost?",
  },
  "data-science": {
    criterion: "audit",
    excerpt: "I counted 32 scheduled arrivals. The recorded time was present for 29.",
    limitation: "The counts reconcile overall. A missing reading could be concentrated on one route. Recreate the eight ledgers and compare the two joins by arrival ID.",
  },
  "deep-learning": {
    criterion: "split",
    excerpt: "I used batches 0–7 for training, 8–9 for validation and 10–12 for the final comparison.",
    limitation: "The batch boundaries are explicit. Which data decided the rate and epoch count? Record the frozen choice before evaluating it on the final batches.",
  },
  genai: {
    criterion: "contract",
    excerpt: "Answer each handbook question in one sentence and cite the supporting section.",
    limitation: "A citation is requested. Specify what the assistant must return when the section is absent or answers a different question. Keep the scoring key out of the prompt.",
  },
  mlops: {
    criterion: "release",
    excerpt: "The stable router sends scores of 60 or higher to urgent. The trial moves that cutoff to 75.",
    limitation: "Both cutoffs are explicit. Another change in the encoder or index could alter the comparison. Show how to reconstruct and identify both complete bundles.",
  },
  nlp: {
    criterion: "trace",
    excerpt: "The prefix AB contains two tokens. A maps to 1 and B to −1, so the final average is zero.",
    limitation: "The last average alone can hide a look-ahead error. Change B and check that the first row stays fixed. Show the positions and the context limit too.",
  },
  vision: {
    criterion: "features",
    excerpt: "Sliding the filter across 7, 8, 0 in D1 gives 8 − 7 = 1 followed by 0 − 8 = −8.",
    limitation: "The sign is preserved. The compute comparison is missing. Derive the token count at each patch size and square it for the number of attention scores per head.",
  },
  product: {
    criterion: "discovery",
    excerpt: "A desk clerk needs to send a checked reply within four minutes, including any corrections.",
    limitation: "We know whose time is constrained. What was observed on the quiet shift, what did interviews estimate, and what could change on the evening shift?",
  },
  research: {
    criterion: "design",
    excerpt: "I will compare final loss at step three for rates 1/8 and 3/8.",
    limitation: "The outcome and budget are measurable. Specify every paired start, the primary curvature and how a tie or a failed implementation check changes the conclusion.",
  },
  agents: {
    criterion: "contract",
    excerpt: "The coordinator requests a catalogue read and a review before a label can be displayed.",
    limitation: "A reviewer might receive a different object. Bind the role and phase to the assigned key, then demonstrate that a mismatch adds no calls.",
  },
  safety: {
    criterion: "bias",
    excerpt: "Two of twelve captions were wrong. Both errors appeared in the expanded style.",
    limitation: "The overall rate hides unequal denominators. Report both style rates and the signed gap. Explain why one gallery on one day limits your claim.",
  },
  robotics: {
    criterion: "model",
    excerpt: "The rover moves between neighboring squares. It earns six for docking, loses four for running out of turns and loses one for an ordinary move.",
    limitation: "What happens when docking and the deadline coincide? Write both outcomes of a final east move, with their probabilities and terminal rewards.",
  },
  edge: {
    criterion: "conversion",
    excerpt: "Dividing the weights by 0.125 and rounding to even gives codes 6, −4, 1, 0, 0, 0, 0, 0.",
    limitation: "The codes show where a small weight vanished. Trace the products on tile D and compare both totals with the decision threshold.",
  },
  architect: {
    criterion: "scope",
    excerpt: "The kiosk resolves codes locally and sends descriptions to the catalogue service, then displays the returned card.",
    limitation: "The normal route is visible. Define how the kiosk rejects an unknown public ID and what visitors get during an outage. Compare against local lookup.",
  },
  domain: {
    criterion: "scope",
    excerpt: "The museum detector ranks blur in print. The garden club needs to see a vein in a leaf.",
    limitation: "The tasks differ. Set the unit and zoom, define a positive case, and explain who labels the image independently and which cases must be set aside.",
  },
  media: {
    criterion: "replay",
    excerpt: "I used seed 17 for both variants. The amber cue has a delay of two frames and the jade cue has no delay.",
    limitation: "Settings alone cannot show that the output repeats. Reconstruct the height before rounding, then compare the files from two clean runs using their hashes.",
  },
  dataeng: {
    criterion: "replay",
    excerpt: "I stored one row per event ID. A second delivery of e1 leaves just one row.",
    limitation: "One row can still carry the wrong arrival time. Retain the earliest availability on exact replay and show how a conflicting payload is rejected.",
  },
};
