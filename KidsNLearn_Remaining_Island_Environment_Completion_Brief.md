# KidsNLearn --- Remaining Starter Island Environment Completion Brief

**Phase:** 5.2C.7 --- Remaining Island Areas & Environmental Dressing\
**Purpose:** Complete and visually unify the remaining island areas
after the path-visibility refinement.\
**Execution environment:** Antigravity\
**Project workspace:** `C:\Users\Vaibhav Singh\Downloads\KidsNlearn`

------------------------------------------------------------------------

## 1. Goal

Finish the remaining parts of the existing Starter Island so the entire
island feels like one thoughtfully designed, welcoming storybook
environment.

The main focus is:

-   Color Garden
-   Puzzle Hill
-   Surrounding terrain details and environmental objects
-   Transitions between the landmarks, paths, meadow, shoreline and
    lagoon
-   Small environmental details that make the island feel inhabited and
    coherent

This is a **completion and refinement phase**, not a new island design.
Inspect the current browser result and code before deciding what is
missing. Do not assume that an area is unfinished merely because its
implementation is unfamiliar.

The desired result is a cohesive, natural, child-friendly storybook
island---not a collection of unrelated 3D asset placements.

## 2. Current project context

The project already has:

-   Discovery Cottage
-   Story Treehouse
-   Color Garden
-   Lagoon Dock and redesigned Storybook Sailboat
-   Puzzle Hill
-   Storybook vegetation and environmental models
-   A larger island footprint
-   A reusable terrain-following path system
-   A fox mascot, discoveries and existing learning interactions
-   2D fallback and Hindi/English localization

The path-visibility refinement is the immediate preceding phase. Treat
its path geometry, materials, data and terrain integration as approved
work to preserve.

Relevant project files may include:

-   `src/features/world/IslandLandmarks.tsx`
-   `src/features/world/IslandTerrain.tsx`
-   `src/features/world/IslandPaths3D.tsx`
-   `src/data/worldPaths3d.ts`
-   `src/data/worldLayout3d.ts`
-   `src/data/worldVegetation3d.ts`
-   `src/data/colorGarden3d.ts`
-   `src/data/puzzleHill3d.ts`
-   `src/data/lagoonDock3d.ts`
-   `src/data/discoveryCottage3d.ts`
-   `src/data/storyTreehouse3d.ts`
-   `src/features/world/StarterIsland3D.tsx`
-   Existing reusable GLTF/model renderers and material utilities

Paths may differ. Locate the actual files rather than creating
duplicates.

## 3. Mandatory inspection before editing

First inspect the current project state and the latest available browser
rendering.

Determine:

1.  Which parts of Color Garden are already complete, and which feel
    sparse, unfinished, repetitive or disconnected.
2.  Which parts of Puzzle Hill are already complete, and which feel
    sparse, unfinished, repetitive or disconnected.
3.  Which surrounding areas look empty, artificial, cluttered or
    visually disconnected.
4.  Whether environmental props are correctly grounded and scaled.
5.  Whether paths remain visible and unobstructed after any proposed
    dressing.
6.  Whether any objects overlap landmark entrances, the fox's walking
    areas, discovery targets, dock access or the camera's important
    views.
7.  Whether existing objects can be repositioned or reused instead of
    adding more assets.

Use the existing browser/dev server if available. Capture a full-island
overview and useful close-ups if the environment supports screenshots.
If browser access is unavailable, state that clearly and rely on
code/geometry inspection without claiming visual verification.

Before modifying files, summarize the observed gaps and the minimal
implementation plan. Then continue within the approved scope; do not
pause for another approval unless a genuinely consequential scope
expansion is needed.

## 4. Color Garden --- complete and refine

The Color Garden should feel like a small, carefully tended botanical
learning garden that belongs naturally on the island.

Inspect the current garden and improve only what is needed.

Desired qualities:

-   A clear, welcoming garden entrance connected to the existing path.
-   Readable, varied planting beds with natural curved or gently
    irregular outlines.
-   A balanced mixture of flowers, flowering bushes, ferns, clover,
    small plants and ground cover.
-   Varied plant heights and spacing; avoid a uniform grid or repeated
    asset rows.
-   A few intentional focal clusters, with open space around the
    activity interaction area.
-   Existing marigold archway and four shape sculptures remain visible
    and recognizable.
-   Existing flower cart, stepping stones, fence and patio elements
    should feel integrated rather than randomly placed.
-   Subtle garden details such as a small watering can, planter, seed
    basket or simple wooden marker may be created from existing assets
    or lightweight custom geometry only if they add clear value.
-   Use the existing warm, natural palette. Keep orange as a restrained
    accent, not the dominant color of every object.

Do not overcrowd the garden. Children should be able to understand where
the activity area is and where to approach it.

Preserve the Color Garden's current location, activity route, IDs and
interaction behavior.

## 5. Puzzle Hill --- complete and refine

Puzzle Hill should feel like a small mysterious discovery destination,
welcoming rather than dark, frightening or overly medieval.

Inspect the current arch, gem, terrace, stepping stones, signpost and
surrounding objects.

Desired qualities:

-   A clear approach from the existing path to the archway.
-   A visually readable stone entrance and a small focal area around the
    mystery gem.
-   Natural stone variation in shape, scale and placement.
-   Restrained vines, moss-like accents, low plants, ferns and scattered
    pebbles.
-   A few carefully placed stones or low rock groupings that make the
    hill feel formed by the landscape.
-   A simple, charming environmental identity distinct from the cottage
    and treehouse.
-   Enough negative space to keep the arch and gem visible from the
    normal island camera.
-   No piles of identical rocks, repetitive columns, excessive
    decoration or random props.

Puzzle Hill remains **Coming Soon**. Do not create a new activity,
unlock behavior or game content.

Preserve its existing location, status, interaction and localization.

## 6. Surrounding island environment

Refine the areas between and around landmarks so they feel like a
continuous environment.

### Meadow and path edges

-   Add restrained grass tufts, small stones, clover and low plants in
    selected clusters.
-   Use irregular density: some open meadow, some richer planting.
-   Keep every main path clearly readable.
-   Do not create a continuous hedge or decorative border along every
    path.
-   Avoid placing tall vegetation in front of important landmarks.

### Shoreline and beach

-   Make the transition between meadow, sand and lagoon feel natural.
-   Use subtle variation in shoreline shape and ground color.
-   Add only a few suitable beach-edge details, such as small pebbles,
    low coastal plants or driftwood-like pieces, if compatible with the
    existing art direction.
-   Preserve the lagoon water, dock, boat and shoreline access.
-   Do not add objects that look like obstacles in the fox's route.

### Environmental storytelling

Use a small number of meaningful details to suggest a lived-in island: -
A few naturally grouped stones. - Small flower clusters. - Occasional
fallen branch or driftwood. - A restrained signpost or trail marker
where useful. - A few tiny environmental accents near appropriate
locations.

Every added object should have a reason to be there. Avoid random asset
scattering.

### Visual balance

-   Preserve open views of all five landmarks.
-   Avoid making the island uniformly dense.
-   Balance foreground, middle ground and background.
-   Ensure the full island still reads clearly from the overview camera.
-   Do not add new buildings or new major locations.

## 7. Shared visual quality rules

All new or adjusted work must match the existing storybook style:

-   Warm, natural, child-friendly colors.
-   Soft visual transitions and varied silhouettes.
-   Avoid harsh black outlines or overly dark medieval styling.
-   Avoid generic purple/blue gradients and artificial neon effects.
-   Avoid the appearance of primitive blocks placed without composition.
-   Use variation in scale, rotation and grouping where appropriate.
-   Keep important shapes and entrances readable at the normal camera
    distance.
-   Prefer a few well-composed details over many decorative objects.

Do not redesign the already approved cottage, treehouse, dock, sailboat
or vegetation style.

## 8. Architecture and technical constraints

Keep world composition data separate from renderer and activity logic.

-   Reuse existing reusable model/landmark renderers where appropriate.
-   Reuse already downloaded and approved Quaternius assets.
-   Reuse existing textures and material rules.
-   Prefer existing assets and lightweight custom geometry.
-   Do not duplicate GLTF loaders, caches or material-tuning code.
-   Preserve resource cleanup and disposal behavior.
-   Instance repeated small props when that is already the established
    pattern and it reduces draw calls.
-   Keep static geometry batching compatible with the existing renderer.
-   Do not merge animated or independently interactive objects into
    static batches.
-   Do not introduce a new pathfinding system or a new state-management
    layer.
-   Keep the new content data-driven so future locations can reuse the
    same patterns.

## 9. Strict preservation list

Do not redesign, replace or break:

-   Discovery Cottage
-   Story Treehouse
-   Lagoon Dock and Storybook Sailboat
-   Existing island terrain and its height sampling
-   The approved island footprint and shoreline silhouette
-   The approved path network, path geometry, materials and endpoints
-   Fox appearance, navigation, animation and stopping positions
-   Wishing Well, Bluebird, Butterflies and Sailboat discoveries
-   Existing activity logic, counting, colors/shapes and picture-match
    activities
-   Speech, sound and auto-advance behavior
-   Hindi and English localization
-   Location IDs, routes and interaction handlers
-   Camera framing, fog, fullscreen and Fit Island behavior
-   2D renderer and automatic fallback
-   Parent Zone and unrelated application pages
-   Existing rollback switches

Only make small adjustments to nearby decorative objects when essential
to resolve a genuine collision with the garden or Puzzle Hill
refinement. Report every such adjustment.

Do not add new games or learning activities in this phase.

## 10. Assets, downloads and dependencies

-   Do not download new assets.
-   Do not install packages.
-   Do not add external services.
-   Use the already extracted and approved asset packs and assets
    already present in the project.
-   If a desired detail cannot be made convincingly with existing assets
    or lightweight custom geometry, omit it and report it rather than
    downloading something.
-   Keep disk size, GPU memory and draw-call impact low.

## 11. Verification

Run the project's existing checks:

-   TypeScript typecheck
-   ESLint
-   Production build
-   Existing localized route checks
-   Relevant model/texture URL checks
-   GLTF URI integrity checks if model references changed

Inspect, where possible:

1.  Full-island overview.
2.  Color Garden close-up and its path entrance.
3.  Puzzle Hill close-up and its path entrance.
4.  Meadow and path-edge transitions.
5.  Shoreline and beach composition.
6.  All five landmarks remain visible and unobstructed.
7.  Fox navigation and existing discovery targets.
8.  Portrait and landscape camera framing.
9.  2D fallback.

Do not claim visual, interaction, Android or FPS testing unless actually
performed. If screenshots cannot be captured, say so.

## 12. Git and change-control rules

Preserve all current completed and uncommitted work.

-   Do not run `git reset`.
-   Do not run `git clean`.
-   Do not use destructive checkout/restore commands.
-   Do not discard, overwrite or revert previous phase changes.
-   Do not commit.
-   Do not push.
-   Do not deploy.

Modify only the files needed for Color Garden, Puzzle Hill and
surrounding environmental dressing.

## 13. Final report

Provide:

1.  Initial visual/code gaps found.
2.  Color Garden improvements.
3.  Puzzle Hill improvements.
4.  Surrounding environment improvements.
5.  Files added and modified.
6.  Assets reused and any new asset count (expected: zero downloads).
7.  Geometry, draw-call and memory impact, with estimates clearly
    labeled.
8.  Confirmation that paths, terrain, dock, boat, fox, discoveries,
    activities, camera and 2D fallback were preserved.
9.  Typecheck, lint, build and route-check results.
10. Browser screenshots and actual visual/interaction testing
    availability.
11. Remaining issues and anything that needs my visual review.

Stop after this phase. Do not begin another phase, commit, push or
deploy. Wait for my review and explicit approval.
