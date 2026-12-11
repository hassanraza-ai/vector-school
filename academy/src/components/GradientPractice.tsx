import GradientLab from "./GradientLab";
import LessonPractice from "./LessonPractice";
import { retrievalQuestions, reviewQuestions, transferQuestions } from "../lib/gradient-questions";

export default function GradientPractice() {
  return (
    <LessonPractice
      lessonId="gradient-descent"
      concept="Gradient descent and loss"
      practiceTitle="Practice on a loss landscape"
      predictionPrompt="What do you expect a much larger learning rate to do to the first two updates?"
      reflectionPrompt="Why did the large-rate run behave differently? What would you inspect before blaming the model architecture?"
      retrievalQuestions={retrievalQuestions}
      transferQuestions={transferQuestions}
      reviewQuestions={reviewQuestions}
    >
        <GradientLab />
        <details>
          <summary>Use the table and example without running the lab</summary>
          <p>Starting at (2, 0) on the convex bowl, a rate of 0.25 gives losses 4 → 1 → 0.25. A rate of 1.25 gives losses 4 → 9 → 20.25.</p>
          <p>For the rate 0.25 run, the second step reaches x = 0.5 with zero momentum and x = 0 with momentum 0.5.</p>
          <p>The saddle stays still at (0, 0). Starting at (0, 0.1) instead, a step at 0.25 moves to about (0, 0.150) and lowers the loss from about 0.990 to 0.978.</p>
          <p>Which outcome is consistent with updates crossing the valley and getting farther from the minimum?</p>
        </details>
    </LessonPractice>
  );
}
