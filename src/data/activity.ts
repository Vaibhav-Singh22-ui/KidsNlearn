export type ActivityItemId =
  | "apple"
  | "sun"
  | "boat"
  | "butterfly"
  | "mango"
  | "fish";

export type ActivityItem = {
  id: ActivityItemId;
  imageSrc: string;
};

export type ActivityRound = {
  id: "round1" | "round2" | "round3" | "round4";
  targetId: ActivityItemId;
  optionIds: [ActivityItemId, ActivityItemId, ActivityItemId];
};

export const ACTIVITY_ITEMS: Record<ActivityItemId, ActivityItem> = {
  apple: { id: "apple", imageSrc: "/images/item-apple.svg" },
  sun: { id: "sun", imageSrc: "/images/item-sun.svg" },
  boat: { id: "boat", imageSrc: "/images/item-boat.svg" },
  butterfly: { id: "butterfly", imageSrc: "/images/item-butterfly.svg" },
  mango: { id: "mango", imageSrc: "/images/item-mango.svg" },
  fish: { id: "fish", imageSrc: "/images/item-fish.svg" },
};

// 3 large, uncluttered choices per round — ideal for ages 4–5 on touch screens.
export const ACTIVITY_ROUNDS: ActivityRound[] = [
  {
    id: "round1",
    targetId: "apple",
    optionIds: ["mango", "apple", "boat"],
  },
  {
    id: "round2",
    targetId: "sun",
    optionIds: ["sun", "butterfly", "fish"],
  },
  {
    id: "round3",
    targetId: "boat",
    optionIds: ["fish", "sun", "boat"],
  },
  {
    id: "round4",
    targetId: "butterfly",
    optionIds: ["apple", "butterfly", "mango"],
  },
];
