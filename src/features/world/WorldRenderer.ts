import type {
  CharacterState,
  WorldLocation,
  WorldObject,
} from "@/domain/types";
import type { WorldInteractionHandlers } from "@/features/interaction/worldEvents";

/**
 * Layer D: Minimal renderer contract for Starter Island.
 * Current implementation: StarterIsland2D.
 * Future implementation (after separate approval): a 3D renderer consuming
 * the exact same locations, objects, characterState, and interaction handlers.
 */
export type WorldRendererProps = {
  locations: WorldLocation[];
  objects: WorldObject[];
  characterState: CharacterState;
  handlers: WorldInteractionHandlers;
};
