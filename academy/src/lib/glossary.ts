export const glossary = {
  loss: {
    name: "Loss",
    definition: "A number that measures how costly a model’s error is according to a chosen rule.",
    example: "For a target of 4, a prediction of 6 has a squared error of 4.",
    related: ["gradient-descent", "learning-rate"],
  },
  "gradient-descent": {
    name: "Gradient descent",
    definition: "An update rule that moves parameters in the direction opposite to the current gradient.",
    example: "On a slope of 4, subtracting one quarter of the slope moves a parameter from 2 to 1.",
    related: ["loss", "learning-rate", "saddle-point"],
  },
  "learning-rate": {
    name: "Learning rate",
    definition: "The multiplier that sets how much the current gradient contributes to a parameter update.",
    example: "At the same slope, increasing the rate from 0.25 to 0.5 doubles the gradient’s contribution.",
    related: ["gradient-descent", "momentum"],
  },
  momentum: {
    name: "Momentum",
    definition: "An optimizer option that carries some of the previous update into the next one.",
    example: "An update can continue across a region where the gradient becomes shallow.",
    related: ["gradient-descent", "learning-rate"],
  },
  "saddle-point": {
    name: "Saddle point",
    definition: "A stationary point with both uphill and downhill directions nearby.",
    example: "A small move in the y direction can lower the loss even if a move in the x direction raises it.",
    related: ["loss", "gradient-descent"],
  },
  "machine-learning": {
    name: "Machine learning",
    definition: "Fitting a model or decision rule from examples or feedback.",
    example: "A model fits weights from labeled emails and uses them to classify new messages.",
    related: ["deep-learning", "sample"],
  },
  "deep-learning": {
    name: "Deep learning",
    definition: "Machine learning with neural networks that use multiple processing layers.",
    example: "A network learns successive image representations before predicting an object’s label.",
    related: ["machine-learning"],
  },
  search: {
    name: "Search",
    definition: "Exploring possible choices or states to find a solution that meets a goal.",
    example: "A planner compares route costs to find a low-cost path across a road map.",
    related: ["machine-learning"],
  },
  sample: {
    name: "Sample",
    definition: "The people or cases that actually contributed observations.",
    example: "Weekday riders who answered at one bus stop are a sample of the city’s riders.",
    related: ["target-population", "sampling-bias"],
  },
  "target-population": {
    name: "Target population",
    definition: "The entire group that a question or conclusion is intended to describe.",
    example: "A city-wide transit estimate is about all of the city’s riders.",
    related: ["sample", "sampling-bias"],
  },
  "sampling-bias": {
    name: "Sampling bias",
    definition: "Systematic distortion introduced by how observations enter a sample.",
    example: "A website-only survey can miss people who use a service in person.",
    related: ["sample", "target-population"],
  },
} as const;
