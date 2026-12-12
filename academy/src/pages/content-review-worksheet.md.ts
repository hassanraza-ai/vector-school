import type { APIRoute } from "astro";
import { contentReviewInventory } from "../lib/content-review";

const repository = "https://github.com/hassanraza-ai/vector-school/blob/main";

function markdown(text: string) {
  return text.replace(/[\\`*_\[\]<>]/g, "\\$&").replace(/\s+/g, " ").trim();
}

function preview(path: string) {
  return `\`PREVIEW_ORIGIN${path}\``;
}

export const GET: APIRoute = async () => {
  const paths = await contentReviewInventory();
  const lines = [
    "# Vector School curriculum review worksheet",
    "",
    "**Keep personal learner data, private notes, and learner project code out of public reviews.**",
    "",
    "Use the rendered combined preview. Keep this worksheet with the pull request so findings can be reproduced.",
    "Check off each pass and record the evidence. For an issue, leave the box open and record the finding or issue link.",
    `Follow the [contribution guide](${repository}/academy/CONTRIBUTING.md#report-or-review-a-change), [curriculum QA checklist](${repository}/ai-academy-plan/08-content-operations.md#5-qa-checklist), and [physical device and assistive technology tasks](${repository}/academy/README.md#physical-devices-and-assistive-technology).`,
    "",
    "- **Preview artifact or Actions run URL** …",
    "- **Preview origin** …",
    "",
    "To open a preview reference, replace `PREVIEW_ORIGIN` with the preview’s scheme, host, and optional port, then open the resulting URL in your browser. The listed paths already include the preview’s base path.",
  ];

  for (const path of paths) {
    lines.push("", `## ${markdown(path.title)}`);
    for (const lesson of path.lessons) {
      const status = lesson.status === "reviewed" ? "Reviewed" : "Awaiting review";
      lines.push(
        "",
        `### ${markdown(lesson.title)}`,
        "",
        `Lesson ID \`${lesson.id}\` · Version \`${lesson.version}\` · ${status} · ${preview(lesson.page)}`,
      );
      if (lesson.lastReviewed && lesson.reviewers) {
        lines.push(`Recorded review on ${lesson.lastReviewed} by ${lesson.reviewers.map(markdown).join(", ")}.`);
      } else {
        lines.push("Independent reviewer pending.");
      }
      const prerequisites = [
        ...lesson.prerequisiteNotes.map(markdown),
        ...lesson.priorLessons.map(prerequisite => `${markdown(prerequisite.title)} · ${preview(prerequisite.page)}`),
      ];
      lines.push(
        "",
        "- **Independent reviewer(s) (GitHub handle)** …",
        "- **Reviewed preview commit** …",
        "- **Review date (YYYY-MM-DD)** …",
        "",
        "- [ ] Accuracy, citation support, and reuse rights · Evidence or issue …",
        ...lesson.sources.map(source =>
          `  - [${markdown(source.title)}](<${source.reference}>) · ${markdown(source.use)} Cited passage ${preview(source.claim)} · Source record ${preview(source.record)}`,
        ),
        "- [ ] Instructional and assessment alignment, including prerequisites and feedback · Evidence or issue …",
        "  - Prerequisites",
        ...(prerequisites.length ? prerequisites : ["No prior experience needed."]).map(text => `    - ${text}`),
        ...lesson.instruction.map(({ label, href }) => `  - ${label} · ${preview(href)}`),
        `  - Objective evidence ${preview(`${lesson.page}#lesson-evidence`)}`,
        ...lesson.objectives.flatMap(objective => [
          `  - [ ] \`${objective.id}\` ${markdown(objective.outcome)} · Evidence or issue …`,
          `    - Practice ${preview(objective.practice)} · ${markdown(objective.artifact)}`,
          `    - Recall \`${objective.recallItem}\` ${preview(objective.recall)} · Application \`${objective.transferItem}\` ${preview(objective.application)}`,
          `    - Acceptance criterion · ${markdown(objective.acceptance)}`,
        ]),
        "- [ ] Code and lab QA, including 2D equivalence where applicable · Evidence or issue …",
        ...(lesson.lab && lesson.fallback ? [`  - Lab ${preview(lesson.lab)} · 2D alternative ${markdown(lesson.fallback)}`] : []),
        "- [ ] Accessibility, including keyboard and mobile · Device, browser, and evidence or issue …",
        `  - Lesson navigation ${preview(`${lesson.page}#lesson-outline`)}`,
        "- [ ] Copy edit, reading level, and link checks · Evidence or issue …",
      );
    }
  }

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Disposition": 'attachment; filename="content-review-worksheet.md"',
    },
  });
};
