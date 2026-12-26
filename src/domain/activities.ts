import type {
  ActivityDefinition,
  ActivityId,
  AnswerEvaluation,
} from "./types";

/**
 * Pure activity catalog and answer evaluation logic.
 * Completely independent of 2D/3D rendering and UI frameworks.
 */
export const ACTIVITY_CATALOG: Record<ActivityId, ActivityDefinition> = {
  "picture-match": {
    id: "picture-match",
    locationId: "discovery-cottage",
    ageBand: "4-8",
    titleKey: "activities.pictureMatch.title",
    objectiveKey: "activities.pictureMatch.objective",
    skillKey: "activities.pictureMatch.skill",
    accent: "orange",
    questions: [
      {
        id: "pm-1",
        targetChoiceId: "apple",
        promptKey: "activity.rounds.round1.prompt",
        hintKey: "activity.rounds.round1.hint",
        choices: [
          { id: "mango", imageSrc: "/images/item-mango.svg", labelKey: "activity.items.mango.name", altKey: "activity.items.mango.alt" },
          { id: "apple", imageSrc: "/images/item-apple.svg", labelKey: "activity.items.apple.name", altKey: "activity.items.apple.alt" },
          { id: "boat", imageSrc: "/images/item-boat.svg", labelKey: "activity.items.boat.name", altKey: "activity.items.boat.alt" },
        ],
      },
      {
        id: "pm-2",
        targetChoiceId: "sun",
        promptKey: "activity.rounds.round2.prompt",
        hintKey: "activity.rounds.round2.hint",
        choices: [
          { id: "sun", imageSrc: "/images/item-sun.svg", labelKey: "activity.items.sun.name", altKey: "activity.items.sun.alt" },
          { id: "butterfly", imageSrc: "/images/item-butterfly.svg", labelKey: "activity.items.butterfly.name", altKey: "activity.items.butterfly.alt" },
          { id: "fish", imageSrc: "/images/item-fish.svg", labelKey: "activity.items.fish.name", altKey: "activity.items.fish.alt" },
        ],
      },
      {
        id: "pm-3",
        targetChoiceId: "boat",
        promptKey: "activity.rounds.round3.prompt",
        hintKey: "activity.rounds.round3.hint",
        choices: [
          { id: "fish", imageSrc: "/images/item-fish.svg", labelKey: "activity.items.fish.name", altKey: "activity.items.fish.alt" },
          { id: "sun", imageSrc: "/images/item-sun.svg", labelKey: "activity.items.sun.name", altKey: "activity.items.sun.alt" },
          { id: "boat", imageSrc: "/images/item-boat.svg", labelKey: "activity.items.boat.name", altKey: "activity.items.boat.alt" },
        ],
      },
      {
        id: "pm-4",
        targetChoiceId: "butterfly",
        promptKey: "activity.rounds.round4.prompt",
        hintKey: "activity.rounds.round4.hint",
        choices: [
          { id: "apple", imageSrc: "/images/item-apple.svg", labelKey: "activity.items.apple.name", altKey: "activity.items.apple.alt" },
          { id: "butterfly", imageSrc: "/images/item-butterfly.svg", labelKey: "activity.items.butterfly.name", altKey: "activity.items.butterfly.alt" },
          { id: "mango", imageSrc: "/images/item-mango.svg", labelKey: "activity.items.mango.name", altKey: "activity.items.mango.alt" },
        ],
      },
    ],
  },

  "colors-shapes": {
    id: "colors-shapes",
    locationId: "color-garden",
    ageBand: "4-8",
    titleKey: "activities.colorsShapes.title",
    objectiveKey: "activities.colorsShapes.objective",
    skillKey: "activities.colorsShapes.skill",
    accent: "marigold",
    questions: [
      {
        id: "cs-1",
        targetChoiceId: "red-circle",
        promptKey: "colorsShapes.rounds.r1.prompt",
        hintKey: "colorsShapes.rounds.r1.hint",
        choices: [
          { id: "blue-triangle", imageSrc: "/images/shape-blue-triangle.svg", labelKey: "colorsShapes.items.blueTriangle.name", altKey: "colorsShapes.items.blueTriangle.alt" },
          { id: "red-circle", imageSrc: "/images/shape-red-circle.svg", labelKey: "colorsShapes.items.redCircle.name", altKey: "colorsShapes.items.redCircle.alt" },
          { id: "yellow-star", imageSrc: "/images/shape-yellow-star.svg", labelKey: "colorsShapes.items.yellowStar.name", altKey: "colorsShapes.items.yellowStar.alt" },
        ],
      },
      {
        id: "cs-2",
        targetChoiceId: "yellow-star",
        promptKey: "colorsShapes.rounds.r2.prompt",
        hintKey: "colorsShapes.rounds.r2.hint",
        choices: [
          { id: "green-square", imageSrc: "/images/shape-green-square.svg", labelKey: "colorsShapes.items.greenSquare.name", altKey: "colorsShapes.items.greenSquare.alt" },
          { id: "red-circle", imageSrc: "/images/shape-red-circle.svg", labelKey: "colorsShapes.items.redCircle.name", altKey: "colorsShapes.items.redCircle.alt" },
          { id: "yellow-star", imageSrc: "/images/shape-yellow-star.svg", labelKey: "colorsShapes.items.yellowStar.name", altKey: "colorsShapes.items.yellowStar.alt" },
        ],
      },
      {
        id: "cs-3",
        targetChoiceId: "blue-triangle",
        promptKey: "colorsShapes.rounds.r3.prompt",
        hintKey: "colorsShapes.rounds.r3.hint",
        choices: [
          { id: "blue-triangle", imageSrc: "/images/shape-blue-triangle.svg", labelKey: "colorsShapes.items.blueTriangle.name", altKey: "colorsShapes.items.blueTriangle.alt" },
          { id: "green-square", imageSrc: "/images/shape-green-square.svg", labelKey: "colorsShapes.items.greenSquare.name", altKey: "colorsShapes.items.greenSquare.alt" },
          { id: "red-circle", imageSrc: "/images/shape-red-circle.svg", labelKey: "colorsShapes.items.redCircle.name", altKey: "colorsShapes.items.redCircle.alt" },
        ],
      },
      {
        id: "cs-4",
        targetChoiceId: "green-square",
        promptKey: "colorsShapes.rounds.r4.prompt",
        hintKey: "colorsShapes.rounds.r4.hint",
        choices: [
          { id: "yellow-star", imageSrc: "/images/shape-yellow-star.svg", labelKey: "colorsShapes.items.yellowStar.name", altKey: "colorsShapes.items.yellowStar.alt" },
          { id: "blue-triangle", imageSrc: "/images/shape-blue-triangle.svg", labelKey: "colorsShapes.items.blueTriangle.name", altKey: "colorsShapes.items.blueTriangle.alt" },
          { id: "green-square", imageSrc: "/images/shape-green-square.svg", labelKey: "colorsShapes.items.greenSquare.name", altKey: "colorsShapes.items.greenSquare.alt" },
        ],
      },
    ],
  },

  counting: {
    id: "counting",
    locationId: "lagoon-dock",
    ageBand: "4-8",
    titleKey: "activities.counting.title",
    objectiveKey: "activities.counting.objective",
    skillKey: "activities.counting.skill",
    accent: "sky",
    questions: [
      {
        id: "cnt-1",
        targetChoiceId: "count-2",
        promptKey: "counting.rounds.r1.prompt",
        hintKey: "counting.rounds.r1.hint",
        choices: [
          { id: "count-1", imageSrc: "/images/count-1.svg", labelKey: "counting.items.one.name", altKey: "counting.items.one.alt" },
          { id: "count-2", imageSrc: "/images/count-2.svg", labelKey: "counting.items.two.name", altKey: "counting.items.two.alt" },
          { id: "count-3", imageSrc: "/images/count-3.svg", labelKey: "counting.items.three.name", altKey: "counting.items.three.alt" },
        ],
      },
      {
        id: "cnt-2",
        targetChoiceId: "count-3",
        promptKey: "counting.rounds.r2.prompt",
        hintKey: "counting.rounds.r2.hint",
        choices: [
          { id: "count-3", imageSrc: "/images/count-3.svg", labelKey: "counting.items.three.name", altKey: "counting.items.three.alt" },
          { id: "count-1", imageSrc: "/images/count-1.svg", labelKey: "counting.items.one.name", altKey: "counting.items.one.alt" },
          { id: "count-4", imageSrc: "/images/count-4.svg", labelKey: "counting.items.four.name", altKey: "counting.items.four.alt" },
        ],
      },
      {
        id: "cnt-3",
        targetChoiceId: "count-1",
        promptKey: "counting.rounds.r3.prompt",
        hintKey: "counting.rounds.r3.hint",
        choices: [
          { id: "count-2", imageSrc: "/images/count-2.svg", labelKey: "counting.items.two.name", altKey: "counting.items.two.alt" },
          { id: "count-4", imageSrc: "/images/count-4.svg", labelKey: "counting.items.four.name", altKey: "counting.items.four.alt" },
          { id: "count-1", imageSrc: "/images/count-1.svg", labelKey: "counting.items.one.name", altKey: "counting.items.one.alt" },
        ],
      },
      {
        id: "cnt-4",
        targetChoiceId: "count-4",
        promptKey: "counting.rounds.r4.prompt",
        hintKey: "counting.rounds.r4.hint",
        choices: [
          { id: "count-4", imageSrc: "/images/count-4.svg", labelKey: "counting.items.four.name", altKey: "counting.items.four.alt" },
          { id: "count-3", imageSrc: "/images/count-3.svg", labelKey: "counting.items.three.name", altKey: "counting.items.three.alt" },
          { id: "count-2", imageSrc: "/images/count-2.svg", labelKey: "counting.items.two.name", altKey: "counting.items.two.alt" },
        ],
      },
    ],
  },
};

export const ACTIVITY_LIST: ActivityDefinition[] = [
  ACTIVITY_CATALOG["picture-match"],
  ACTIVITY_CATALOG["colors-shapes"],
  ACTIVITY_CATALOG.counting,
];

export function isActivityId(value: string): value is ActivityId {
  return value in ACTIVITY_CATALOG;
}

export function getActivityById(id: ActivityId): ActivityDefinition {
  return ACTIVITY_CATALOG[id];
}

export function evaluateAnswer(
  correctChoiceId: string,
  selectedChoiceId: string
): AnswerEvaluation {
  const isCorrect = selectedChoiceId === correctChoiceId;
  return {
    isCorrect,
    selectedChoiceId,
    correctChoiceId,
    nextMascotState: isCorrect ? "happy" : "encouraging",
    shouldRevealHint: !isCorrect,
  };
}
