export const finderQuestions = [
  { id: "interest", label: "What interests you most?", options: {
    genai: "Building AI applications", mlops: "Operating models", vision: "Computer vision",
    nlp: "Language models", product: "AI product management", experiments: "Reproducing research",
    analytics: "Data analysis", networks: "Neural networks", models: "Building models", products: "Building products", research: "Research",
    strategy: "Strategy and decisions", creative: "Creative work", robotics: "Robots and control",
  } },
  { id: "python", label: "How comfortable are you with Python?", options: {
    none: "I want to start without code", learning: "I’m learning the basics",
    scripts: "I can write and run a script", fluent: "I use Python regularly",
  } },
  { id: "math", label: "How comfortable are you with statistics?", options: {
    none: "I’m new to statistics", learning: "I’m practising the basics",
    statistics: "I can explain means, variation, and samples", fluent: "I use statistics regularly",
  } },
  { id: "hours", label: "How many hours can you study this week?", options: {
    "3": "3 hours", "5": "5 hours", "10": "10 hours", "20": "20 hours",
  } },
  { id: "goal", label: "What is your goal?", options: {
    job: "Prepare for a job", promotion: "Grow in my current role", project: "Build a project", curiosity: "Explore out of curiosity",
  } },
  { id: "domain", label: "Which domain would you like to explore?", options: {
    everyday: "Everyday tools", education: "Education", creative: "Creative work",
    health: "Health", finance: "Finance", robotics: "Robotics",
  } },
  { id: "style", label: "How do you prefer to study?", options: {
    guided: "Follow guided steps", explore: "Try my own examples",
  } },
  { id: "work", label: "What would you like to do most often?", options: {
    build: "Build", analyze: "Analyze", deploy: "Deploy", lead: "Lead",
  } },
] as const;

type Preferences = { [Question in typeof finderQuestions[number] as Question["id"]]: keyof Question["options"] };
export type FinderPathId = "ai-foundations" | "machine-learning-engineer" | "data-science" | "deep-learning"
  | "genai" | "mlops" | "vision" | "nlp" | "product" | "research";
type Lesson = { id: string; title: string; minutes: number };
export type FinderPath = {
  id: FinderPathId;
  title: string;
  lessons: Lesson[];
  project: { id: string; title: string; hours: [number, number] };
};
export type FinderCatalog = Record<FinderPathId, FinderPath>;

export function readFinderAnswers(form: FormData): Preferences | undefined {
  const entries = finderQuestions.map(({ id, options }) => {
    const value = form.get(id);
    return [id, typeof value === "string" && Object.hasOwn(options, value) ? value : undefined];
  });
  return entries.some(([, value]) => value === undefined) ? undefined : Object.fromEntries(entries) as Preferences;
}

const weekPlans = {
  "3": { blocks: [1, 0, 1, 0, 1], projectMinutes: 20 },
  "5": { blocks: [1, 1, 1, 0, 1], projectMinutes: 35 },
  "10": { blocks: [2, 1, 2, 0, 1], projectMinutes: 60 },
  "20": { blocks: [2, 2, 2, 1, 2], projectMinutes: 90 },
};

const interests = {
  genai: "building AI applications",
  mlops: "operating models",
  vision: "computer vision",
  nlp: "language models",
  product: "product decisions",
  experiments: "reproducible research",
  analytics: "data analysis",
  networks: "neural networks",
  models: "building models",
  products: "building products",
  research: "research",
  strategy: "strategy and decisions",
  creative: "creative work",
  robotics: "robots and control",
};

const applications = {
  everyday: "a fictional search or recommendation tool",
  education: "a fictional library or course assistant",
  creative: "a fictional tool that sorts or tags creative assets",
  health: "a fictional clinic appointment organizer using synthetic data",
  finance: "a fictional expense categorizer using synthetic data",
  robotics: "a fictional sensor check using synthetic readings",
};

const nextSteps = {
  job: "Save a short explanation and a piece of evidence you could discuss in an interview.",
  promotion: "Write how you could test a similar idea at work using shareable data.",
  project: "Choose one capstone milestone and record the evidence it will need.",
  curiosity: "Write one question you still have and pick a lesson that can help answer it.",
};

export function findPaths(answers: Preferences, catalog: FinderCatalog) {
  const foundations = catalog["ai-foundations"];
  const engineer = catalog["machine-learning-engineer"];
  const gaps = [
    ...(answers.python === "none" || answers.python === "learning" ? ["Write and run a short Python script with a list and a function."] : []),
    ...(answers.math === "none" || answers.math === "learning" ? ["Compare means and variation and explain what a sample represents."] : []),
  ];
  const technicalWork = ["models", "research", "robotics"].includes(answers.interest) || ["analyze", "deploy"].includes(answers.work);
  const engineerFirst = gaps.length === 0 && technicalWork && answers.work !== "lead";
  const foundationPick = {
    ...foundations,
    gaps: [],
    reason: gaps.length > 0
      ? `Start exploring ${interests[answers.interest]} through AI examples and a written audit while you build your prerequisites.`
      : `Use AI Foundations to evaluate claims and decisions related to ${interests[answers.interest]}, then produce an evidence-based audit.`,
  };
  const engineerPick = {
    ...engineer,
    gaps,
    reason: technicalWork
      ? "Practise model evaluation with Python. Compare a baseline on held-out data and turn the result into a local service."
      : "Choose this path if you want to move from evaluating an AI use case to building and operating a model yourself.",
  };
  const analyticsPick = {
    ...catalog["data-science"],
    gaps,
    reason: "Investigate bus reliability by cleaning records, comparing late rates and testing whether missing arrivals could change a recommendation. You’ll use CSV tables, proportions and averages.",
  };
  const deepPick = {
    ...catalog["deep-learning"],
    gaps,
    reason: "Trace how neural networks process images and sequences, check gradients and measure errors and inference time. Before starting, check that you can multiply matrices, interpret gradients and distinguish training, validation and test sets.",
  };
  const specialistPaths = {
    genai: ["genai", "Build a handbook assistant and check whether its answers are supported by the passages it finds."],
    mlops: ["mlops", "Practise deploying a ticket router, spotting failures and rolling back a release."],
    vision: ["vision", "Measure detection errors on video frames and decide whether an inspection app is ready."],
    nlp: ["nlp", "Work from tokens to a model update and compare checkpoints on reserved examples."],
    product: ["product", "Turn a workflow problem into a product specification, budget and release decision."],
    experiments: ["research", "Derive a prediction and challenge it by rerunning a controlled optimizer comparison."],
  } as const;
  const preference = Object.hasOwn(specialistPaths, answers.interest)
    ? specialistPaths[answers.interest as keyof typeof specialistPaths] : undefined;
  const specialist = preference && {
    ...catalog[preference[0]], reason: preference[1], gaps: preference[0] === "product" ? [] : gaps,
  };
  const prefersNetworks = answers.interest === "networks" || (answers.interest === "research" && answers.work === "build");
  const prefersAnalysis = answers.interest === "analytics" || answers.work === "analyze";
  const technicalPick = specialist ?? (prefersNetworks ? deepPick : prefersAnalysis ? analyticsPick : engineerPick);
  const ready = technicalPick.gaps.length === 0 && (specialist || prefersNetworks || prefersAnalysis || engineerFirst);
  const ranked = ready ? [technicalPick, foundationPick] : [foundationPick, technicalPick];
  const path = ranked[0];
  const { blocks, projectMinutes } = weekPlans[answers.hours];
  // Reserve the project block, wrap-up and at least ten minutes for each study day.
  let spareMinutes = Number(answers.hours) * 60 - projectMinutes - 10 - blocks.length * 10;
  let position = 0;
  const week = blocks.map((count, index) => {
    const lessons: Lesson[] = [];
    let available = spareMinutes + 10;
    for (const lesson of path.lessons.slice(position, position + count)) {
      if (lesson.minutes > available) break;
      lessons.push(lesson);
      available -= lesson.minutes;
    }
    spareMinutes = lessons.length ? available : spareMinutes;
    position += lessons.length;
    return {
      day: index + 1,
      lessons,
      minutes: lessons.length ? lessons.reduce((total, lesson) => total + lesson.minutes, 0) : 10,
      task: lessons.length ? "Do the worked example and explain one answer in your own words." : "Return to a recent lesson and try its review from memory.",
    };
  });
  return {
    ranked,
    week,
    hours: Number(answers.hours),
    projectMinutes,
    projectTask: answers.style === "guided"
      ? `Read your capstone brief and use its first rubric criterion to plan a test for ${applications[answers.domain]}.`
      : `Sketch your own example for ${applications[answers.domain]}. Decide what result you would trust and what would change your decision.`,
    wrapUp: nextSteps[answers.goal],
  };
}
