export const backpropExample = { input: 2, target: 4, outputWeight: 3 };

export function backpropStep(hiddenWeight: number, rate: number) {
  const { input, target, outputWeight } = backpropExample;
  const hiddenInput = hiddenWeight * input;
  const activation = Math.max(0, hiddenInput);
  const prediction = outputWeight * activation;
  const residual = prediction - target;
  const gradientAtActivation = residual * outputWeight;
  const hiddenGradient = hiddenInput > 0 ? gradientAtActivation * input : 0;
  const outputGradient = residual * activation;
  // The two updates use gradients from the same forward pass.
  const nextHiddenWeight = hiddenWeight - rate * hiddenGradient;
  const nextOutputWeight = outputWeight - rate * outputGradient;
  const nextPrediction = nextOutputWeight * Math.max(0, nextHiddenWeight * input);
  return {
    activation, prediction, loss: residual ** 2 / 2,
    gradientAtActivation, hiddenGradient, outputGradient,
    nextHiddenWeight, nextOutputWeight, nextPrediction, nextLoss: (nextPrediction - target) ** 2 / 2,
  };
}
