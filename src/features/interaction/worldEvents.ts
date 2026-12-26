import type {
  ActivityId,
  DiscoveryObjectId,
  LocationId,
  WorldLocation,
  WorldObject,
} from "@/domain/types";

/**
 * Layer C: Renderer-agnostic interaction event definitions.
 * Both the current 2D island renderer and a future 3D scene emit the same events.
 */
export type WorldInteractionEvent =
  | { type: "LOCATION_SELECTED"; location: WorldLocation }
  | { type: "OBJECT_DISCOVERED"; object: WorldObject }
  | { type: "ACTIVITY_LAUNCHED"; activityId: ActivityId; locationId: LocationId }
  | { type: "MASCOT_GREETED" }
  | { type: "LOCKED_LOCATION_TAPPED"; location: WorldLocation };

export type WorldInteractionHandlers = {
  onSelectLocation: (location: WorldLocation) => void;
  onInteractObject: (object: WorldObject) => void;
  onGreetMascot: () => void;
  selectedLocationId: LocationId | null;
  discoveredObjectIds: DiscoveryObjectId[];
};
