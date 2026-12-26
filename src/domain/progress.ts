import type {
  ActivityId,
  DiscoveryObjectId,
  SessionProgress,
  WorldLocation,
} from "./types";

/**
 * Pure session-only progress helpers (zero database, zero localStorage,
 * zero child-data persistence). Safe for supervised MVP testing.
 */
export const INITIAL_SESSION_PROGRESS: SessionProgress = {
  completedActivityIds: [],
  discoveredObjectIds: [],
};

export function markActivityCompleted(
  progress: SessionProgress,
  activityId: ActivityId
): SessionProgress {
  if (progress.completedActivityIds.includes(activityId)) return progress;
  return {
    ...progress,
    completedActivityIds: [...progress.completedActivityIds, activityId],
  };
}

export function markObjectDiscovered(
  progress: SessionProgress,
  objectId: DiscoveryObjectId
): SessionProgress {
  if (progress.discoveredObjectIds.includes(objectId)) return progress;
  return {
    ...progress,
    discoveredObjectIds: [...progress.discoveredObjectIds, objectId],
  };
}

export function isLocationAvailable(location: WorldLocation): boolean {
  return location.available;
}
