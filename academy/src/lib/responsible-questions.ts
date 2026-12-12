import type { ChoiceQuestion as Question } from "./assessment-item";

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
      prompt: "A community archive wants generic submission instructions with [intake address] left as a placeholder. A working file mixes approved file formats with contributor contact details. Which plan gives the tool enough information and lets staff verify the draft?",
      options: ["Send the approved formats and placeholder. Check that the draft keeps both as given.", "Remove names and send the rest of the working file. Check the draft for names.", "Send the placeholder and ask the tool to suggest common formats. Check that the draft lists formats."],
      correct: 0,
      feedback: [
        "This supplies the necessary facts without sharing contact details and gives staff two concrete checks.",
        "Contact details can identify someone even without a name. The task does not require them.",
        "The draft might list formats the archive cannot accept. Verify the list against the approved formats.",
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

export const stakeholderEvidence = {
  retrievalQuestions: [
    {
      id: "stakeholder-recall-1",
      prompt: "What makes a mitigation enforceable?",
      options: ["It has an accountable owner and an observable action.", "It says the tool will be helpful.", "It omits who acts if something goes wrong."],
      correct: 0,
      feedback: [
        "Name who can intervene and what they will do.",
        "A promise alone gives the operator no action to take.",
        "An owner is needed to carry out or verify the action.",
      ],
    },
    {
      id: "stakeholder-recall-2",
      prompt: "Who belongs in a stakeholder analysis?",
      options: ["Only the person buying the system.", "Anyone affected by the decisions or responsible for responding to them.", "Only people who interact with the system every day."],
      correct: 1,
      feedback: [
        "A buyer may benefit while other groups bear the costs.",
        "Include affected people and the people who operate, review, or fix the workflow.",
        "A person can be affected even if they never use the interface.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "stakeholder-transfer-1",
      prompt: "A school chatbot is helpful in English but repeatedly misroutes other-language requests. What is the strongest first response?",
      options: ["Ignore the languages that account for few requests.", "Use the overall satisfaction score alone.", "Provide a staffed channel, name its owner, and test routing by language before expanding."],
      correct: 2,
      feedback: [
        "A small group can still be seriously affected.",
        "The aggregate score can hide a repeated failure in a particular group.",
        "The response addresses the identified failure and gives the operator a way to verify the safeguard.",
      ],
    },
    {
      id: "stakeholder-transfer-2",
      prompt: "A form assistant sometimes gives advice beyond its verified policy. Which stop rule can a pilot team use?",
      options: ["Pause if a tested exception is presented as an approved decision instead of being escalated.", "Continue if the assistant sounds reassuring.", "Continue as long as it answers common questions quickly."],
      correct: 0,
      feedback: [
        "The condition identifies a concrete failure and the action triggered by it.",
        "Tone does not establish that the tool handled the exception safely.",
        "Speed measures one benefit and can coexist with serious exception failures.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "stakeholder-review-1",
    prompt: "What should a risk entry record after naming the failure and affected group?",
    options: ["The time spent choosing an interface color.", "A mitigation, a responsible owner, and how to check the intervention.", "Only the team’s overall optimism."],
    correct: 1,
    feedback: [
      "Record evidence that helps the operator prevent or respond to the failure.",
      "These details make the mitigation actionable.",
      "A risk entry should identify a response and the evidence needed to judge it.",
    ],
  }],
} satisfies Checks;

export const auditEvidence = {
  retrievalQuestions: [
    {
      id: "audit-recall-1",
      prompt: "Why define an existing baseline?",
      options: ["It shows what the proposed tool must improve on.", "It guarantees the new tool will be safer.", "It sets the answer to every individual test."],
      correct: 0,
      feedback: [
        "A baseline lets you assess whether the proposal improves a real workflow.",
        "Compare risks and outcomes in both approaches.",
        "Individual tests still need appropriate reference outcomes.",
      ],
    },
    {
      id: "audit-recall-2",
      prompt: "What should a recommendation include when one type of request was not tested?",
      options: ["An assurance that similar cases will all work.", "The scope that was tested and an explicit gap.", "A single average score that hides the gap."],
      correct: 1,
      feedback: [
        "Untested requests need evidence of their own.",
        "This tells the reviewer what decision the evidence supports and what still needs testing.",
        "Reporting an average does not describe missing coverage.",
      ],
    },
  ],
  transferQuestions: [
    {
      id: "audit-transfer-1",
      prompt: "A visitor chatbot answers directions well, but often invents requirements for borrowing assistive devices. Which proposal best matches the evidence?",
      options: ["Publish it for every question immediately.", "Stop measuring exception cases because directions pass.", "Consider a directions-only trial and require an effective staffed route for device requests."],
      correct: 2,
      feedback: [
        "The evidence reveals an important failure outside the safe scope.",
        "Exception cases may matter more to the people affected.",
        "This matches the tested capability and addresses the observed failure with an intervention.",
      ],
    },
    {
      id: "audit-transfer-2",
      prompt: "You can only add one check before a password-free booking assistant pilot. Unverified answers about refunds could cause losses. Which check addresses the risk?",
      options: ["Test that ambiguous refund requests reach the verified policy or a human.", "Measure how often generated replies use friendly language.", "Check that the color scheme matches the booking page."],
      correct: 0,
      feedback: [
        "This tests whether the system handles the relevant failure with a reliable response.",
        "Tone does not establish correct handling of refund questions.",
        "Visual consistency does not verify a policy claim.",
      ],
    },
  ],
  reviewQuestions: [{
    id: "audit-review-1",
    prompt: "What can a reviewer do with a clearly stated stop rule?",
    options: ["Assume other cases will always work.", "Identify when evidence warrants pausing or narrowing the pilot.", "Skip future evaluation because the rule is written."],
    correct: 1,
    feedback: [
      "A stop rule addresses the failure it describes.",
      "The rule gives operators a concrete decision to make when a defined condition occurs.",
      "The team still needs to monitor whether the condition occurs.",
    ],
  }],
} satisfies Checks;
