import type { Question } from "../components/KnowledgeCheck";

interface Checks {
  retrievalQuestions: Question[];
  transferQuestions: Question[];
  reviewQuestions: Question[];
}

export const safePromptEvidence = {
  retrievalQuestions: [
    {
      id: "safe-prompt-recall-1",
      prompt: "Which information should go into a generic reminder prompt?",
      options: ["Only the task and necessary constraints, with placeholders for private details.", "A full customer record, to make the prompt detailed.", "Any information available to the person writing the prompt."],
      correct: 0,
      feedback: [
        "Include what is needed to draft a useful message. Placeholders keep person-specific values outside the request.",
        "Detail is useful when it serves the task. A full record exposes unnecessary information.",
        "Access to a record does not mean a tool needs it or is authorized to receive it.",
      ],
    },
    {
      id: "safe-prompt-recall-2",
      prompt: "What makes an output constraint easy to check?",
      options: ["It asks for an impressive result.", "It identifies an observable property, such as keeping [date] as a placeholder.", "It is left for the tool to infer."],
      correct: 1,
      feedback: [
        "Impressive is subjective. State what the output should contain or avoid.",
        "You can check directly whether the placeholder is present and unchanged.",
        "A stated condition gives the reviewer a concrete way to check the response.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "safe-prompt-transfer-1",
      prompt: "A community group wants a generic email inviting members to renew. Which request gives the tool enough context while preserving privacy?",
      options: ["Upload the membership spreadsheet and ask the tool to pick recipients.", "Paste a real member's name and address but remove their phone number.", "Ask for a brief template with [name] and [expiry date] placeholders, and check it includes the verified renewal link."],
      correct: 2,
      feedback: [
        "The template can be drafted without the membership list.",
        "The name and address are unnecessary for the generic wording.",
        "The prompt describes the task, avoids sending identifying details, and provides a concrete verification step.",
      ],
    },
    {
      id: "safe-prompt-transfer-2",
      prompt: "A fictional return reminder generated from your template invents a late fee. What should happen before you reuse it?",
      options: ["Remove the unsupported fee and check the message against the actual policy.", "Keep the fee because the model probably inferred it from context.", "Send a real borrower record to make the model more certain."],
      correct: 0,
      feedback: [
        "Use verified policy and remove unsupported claims from the message.",
        "A plausible inference is not evidence of a documented fee.",
        "A real borrower record neither establishes the policy nor belongs in this generic drafting task.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "safe-prompt-review-1",
    prompt: "A generic announcement needs a contact channel whose final value is confidential. What should the prompt use?",
    options: ["A copy of the confidential channel details.", "A placeholder that the authorized sender fills in later.", "A request to invent a channel."],
    correct: 1,
    feedback: [
      "The generic drafting task does not require the real value.",
      "A placeholder produces a usable template while keeping the actual value in the authorized workflow.",
      "Invented contact details could direct readers to the wrong place.",
    ],
  }],
} satisfies Checks;

export const verificationEvidence = {
  retrievalQuestions: [
    {
      id: "verification-recall-1",
      prompt: "What does an official notice tell you about a claim it does not address?",
      options: ["The claim is verified.", "The claim is false.", "That notice leaves the claim unverified."],
      correct: 2,
      feedback: [
        "The source must directly support the claim.",
        "Lack of evidence in this source does not itself show the claim is false.",
        "Record what the source actually covers and look for independent evidence if needed.",
      ],
    },
    {
      id: "verification-recall-2",
      prompt: "Why check the scope of a source before using it?",
      options: ["A source may cover a different date, audience, or location.", "Any source with the right topic covers all situations.", "The source’s scope determines how certain the AI sounds."],
      correct: 0,
      feedback: [
        "The evidence has to apply to the situation named in the claim.",
        "A weekend policy does not establish weekday hours at another branch.",
        "The generated wording is separate from what the original evidence supports.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "verification-transfer-1",
      prompt: "An assistant says local buses run free on Sundays. The transit agency says only Routes A and C are free on Sundays in June. What can you publish?",
      options: ["All routes are free every Sunday.", "Routes A and C are free on Sundays in June, with the agency notice as support.", "The agency confirms that every Sunday in the year is free."],
      correct: 1,
      feedback: [
        "The agency only identifies two routes and a limited time.",
        "This preserves the routes and dates in the direct source.",
        "The notice is limited to June. Other months need their own evidence.",
      ],
    },
    {
      id: "verification-transfer-2",
      prompt: "A generated answer gives a link that opens a page about the right service, but the page does not mention the claimed waiting time. What should you do?",
      options: ["Cite it to verify the stated waiting time.", "Ask three models and take their average waiting time.", "Keep the waiting time uncertain and look for evidence that directly addresses it."],
      correct: 2,
      feedback: [
        "A relevant page is not sufficient when it does not support the exact claim.",
        "Repeated generated guesses do not establish the factual waiting time.",
        "Keep the claim at the level supported by evidence until the specific figure is verified.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "verification-review-1",
    prompt: "One document says an event starts at nine. The organizer’s revised notice gives ten. Which claim has the strongest support for the current schedule?",
    options: ["Ten, citing the organizer’s revised notice.", "Nine, because it was written first.", "Nine-thirty, by averaging the sources."],
    correct: 0,
    feedback: [
      "The revised first-party notice is the relevant evidence for the current event.",
      "The earlier notice may be historically accurate and still be superseded.",
      "An average invents a time neither source gives.",
    ],
  }],
} satisfies Checks;
