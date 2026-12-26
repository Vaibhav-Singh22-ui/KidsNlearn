import type { WorldLocation } from "@/domain/types";

/**
 * Layer B: Renderer-agnostic starter island location definitions.
 * Contains semantic identifiers, learning links, and availability only —
 * NO pixel coordinates, percentages, CSS classes, or 3D vectors.
 */
export const WORLD_LOCATIONS: WorldLocation[] = [
  {
    id: "discovery-cottage",
    kind: "activity",
    titleKey: "world.spots.activityTitle",
    badgeKey: "world.spots.activityBadge",
    shortHintKey: "world.spots.activityHint",
    route: "/activity/picture-match",
    activityId: "picture-match",
    available: true,
    accent: "orange",
    icon: "play",
  },
  {
    id: "color-garden",
    kind: "activity",
    titleKey: "world.spots.colorTitle",
    badgeKey: "world.spots.colorBadge",
    shortHintKey: "world.spots.colorHint",
    route: "/activity/colors-shapes",
    activityId: "colors-shapes",
    available: true,
    accent: "marigold",
    icon: "shapes",
  },
  {
    id: "lagoon-dock",
    kind: "activity",
    titleKey: "world.spots.lagoonTitle",
    badgeKey: "world.spots.lagoonBadge",
    shortHintKey: "world.spots.lagoonHint",
    route: "/activity/counting",
    activityId: "counting",
    available: true,
    accent: "sky",
    icon: "boat",
  },
  {
    id: "story-treehouse",
    kind: "story",
    titleKey: "world.spots.storyTitle",
    badgeKey: "world.spots.storyBadge",
    shortHintKey: "world.spots.storyHint",
    route: "/stories",
    available: true,
    accent: "sky",
    icon: "book",
  },
  {
    id: "puzzle-hill",
    kind: "upcoming",
    titleKey: "world.spots.hillTitle",
    badgeKey: "common.comingSoon",
    shortHintKey: "world.spots.hillHint",
    route: null,
    available: false,
    accent: "muted",
    icon: "lock",
  },
];
