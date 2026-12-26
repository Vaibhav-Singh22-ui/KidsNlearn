/**
 * Layer A: Pure game & learning domain types.
 * Zero React, DOM, 2D, or 3D dependencies so a future 3D renderer
 * can reuse every definition and rule without modification.
 */

export type ActivityId = "picture-match" | "colors-shapes" | "counting";

export type LocationId =
  | "discovery-cottage"
  | "story-treehouse"
  | "color-garden"
  | "lagoon-dock"
  | "puzzle-hill";

export type DiscoveryObjectId =
  | "wishing-well"
  | "bluebird"
  | "sailboat"
  | "butterflies";

export type CharacterState =
  | "idle"
  | "speaking"
  | "listening"
  | "happy"
  | "encouraging"
  | "celebrating";

export type ActivityChoice = {
  id: string;
  imageSrc: string;
  labelKey: string;
  altKey: string;
};

export type ActivityQuestion = {
  id: string;
  targetChoiceId: string;
  promptKey: string;
  hintKey: string;
  choices: [ActivityChoice, ActivityChoice, ActivityChoice];
};

export type ActivityDefinition = {
  id: ActivityId;
  locationId: LocationId;
  ageBand: "4-8";
  titleKey: string;
  objectiveKey: string;
  skillKey: string;
  accent: "orange" | "sky" | "marigold";
  questions: ActivityQuestion[];
};

export type AnswerEvaluation = {
  isCorrect: boolean;
  selectedChoiceId: string;
  correctChoiceId: string;
  nextMascotState: CharacterState;
  shouldRevealHint: boolean;
};

export type SessionProgress = {
  completedActivityIds: ActivityId[];
  discoveredObjectIds: DiscoveryObjectId[];
};

export type LocationKind = "activity" | "story" | "upcoming";

export type WorldLocation = {
  id: LocationId;
  kind: LocationKind;
  titleKey: string;
  badgeKey: string;
  shortHintKey: string;
  route: string | null;
  activityId?: ActivityId;
  available: boolean;
  accent: "orange" | "sky" | "marigold" | "meadow" | "muted";
  icon: "play" | "book" | "shapes" | "boat" | "lock";
};

export type WorldObject = {
  id: DiscoveryObjectId;
  locationId: LocationId;
  titleKey: string;
  factKey: string;
  voiceKey: string;
  icon: "well" | "bird" | "boat" | "butterfly";
};
