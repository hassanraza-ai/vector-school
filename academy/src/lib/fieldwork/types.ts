export type Fieldwork = {
  role: string;
  firstBuild: string;
  dailyWork: string;
  evaluation: string;
  pitfalls: [string, string];
  exercise: {
    title: string;
    setup: string;
    tasks: [string, string, string];
    result: string;
    explanation: string;
    extension: string;
    extensionAnswer: string;
  };
  portfolio: [string, string, string];
};
