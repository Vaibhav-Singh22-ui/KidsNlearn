# KidsNLearn --- Lagoon Dock Completion & Boat Redesign Brief

**Project:** KidsNLearn\
**Target:** Phase 5.2C.4 follow-up --- Lagoon Dock correction only\
**Status:** Implementation brief for Antigravity\
**Scope boundary:** Work on the Lagoon Dock and its associated boat
only. Everything else must remain as it currently is.

------------------------------------------------------------------------

## 1. Current problem observed by the user

The latest island update does not look complete at the Lagoon Dock:

1.  **Only the starting/entrance portion of the Lagoon Dock appears to
    have been built.** The dock should read as one complete, intentional
    waterfront structure, not as a short beginning section with the rest
    missing, unfinished, or visually disconnected.
2.  **The boat looks like a flag mounted on a rectangular block.** Its
    current silhouette does not read clearly as a small boat. The hull,
    bow, stern, sides, deck, mast, sail and their proportions need to
    work together as one recognizable boat.

The user has explicitly asked that all other parts of the island remain
as they are. Do not reinterpret this as permission to redesign the full
island.

> Important: No new screenshot is included with this brief. Antigravity
> must inspect the actual current implementation and, if possible,
> launch the project and inspect the dock in the browser before deciding
> exactly which geometry is missing or misaligned. Do not invent a
> diagnosis from this text alone.

------------------------------------------------------------------------

## 2. Main objective

Finish and visually correct the **Lagoon Dock only**, including the
boat, so that:

-   The dock is visibly complete from the shoreline connection to its
    intended outer end.
-   The pier has a coherent, continuous walking surface and convincing
    support structure.
-   The boat unmistakably reads as a small, child-friendly wooden
    sailboat floating on the lagoon.
-   The dock, boat, water and shoreline feel like parts of the same warm
    storybook environment.
-   The fox can approach the dock and reach its existing
    interaction/stop area without obstruction.
-   The existing sailboat discovery remains interactive and behaves
    exactly as before.

Do not add a new activity, discovery, game, location, user flow or
gameplay mechanic.

------------------------------------------------------------------------

## 3. Required inspection before editing

Inspect the current working tree first. Do not reset, clean, checkout or
discard any changes.

Read and understand at least:

-   `IslandLandmarks.tsx`
-   `lagoonDock3d.ts`
-   `ModularLandmark3D.tsx`
-   `IslandSceneCanvas.tsx`
-   `worldLayout3d.ts`
-   `worldLocations.ts`
-   `worldObjects.ts`
-   `FoxMascot3D.tsx`
-   The existing sailboat discovery and its interaction/event handler
-   Relevant model files referenced by the dock composition
-   Current `public/models/nature/` and `public/models/village/` assets

Confirm the actual current dock transform, rotation, scale, composition
dimensions, terrain/water level, fox approach point, sailboat position
and discovery hit target. Trace the rendered boat to its actual
component/data source. Do not assume the boat is part of
`lagoonDock3d.ts`; verify where it is rendered and how it is animated.

If browser testing is available:

1.  Open the current island at the normal default camera.
2.  Inspect the full island and the Lagoon Dock at close range.
3.  Inspect the dock from a low shoreline angle and from above.
4.  Check the boat at the actual in-game viewing distance.
5.  Capture before screenshots so the change can be compared.

If browser testing is unavailable, state that clearly and rely on
code/geometry inspection without claiming visual verification.

------------------------------------------------------------------------

## 4. Dock design requirements

### 4.1 Complete the structure

Design a complete small storybook pier, not an oversized marina.

The finished structure should have:

-   A clear connection from the grassy shoreline to the dock entrance.
-   A continuous wooden deck from the entrance to the outer mooring/boat
    area.
-   A readable outer end or small widened landing/platform, if it fits
    the existing footprint.
-   Consistent plank direction, spacing, thickness and alignment.
-   Visible supporting beams/stringers beneath the deck where
    appropriate.
-   Wooden pilings that reach the water convincingly and do not float
    above or penetrate the terrain unnaturally.
-   Low, safe-looking edge curbs or rails only where they do not block
    the fox or the boat.
-   A small number of well-placed nautical details, not clutter.

The dock must be structurally legible from the normal camera: the viewer
should be able to understand where it begins, where it goes and where it
ends.

### 4.2 Geometry and alignment

-   Inspect whether the existing composition contains only an entrance
    segment, missing deck modules, incorrect rotations, incorrect local
    transforms, or geometry hidden by the camera. Fix the actual cause.
-   Make deck modules meet cleanly. Avoid visible gaps, floating planks,
    intersecting surfaces and z-fighting.
-   Ensure the pier is wide enough to read as a usable child-friendly
    path, while staying within the existing dock footprint as much as
    possible.
-   Keep the shoreline transition natural. Do not create a sharp,
    unexplained gap between grass, shore and dock.
-   Keep the fox's approach and stopping area clear.
-   Do not change the lagoon terrain, water mesh, water level or
    `getTerrainHeight`.
-   Preserve the existing dock location coordinates and interaction
    routing. If a tiny local adjustment is essential for a correct fit,
    explain it first and keep the world-space location/interaction
    contract unchanged.

### 4.3 Visual style

Use the existing warm storybook style:

-   Warm natural oak/light wood with restrained darker wood accents.
-   Soft, sunlit materials consistent with the Discovery Cottage and
    Story Treehouse.
-   Handcrafted, friendly proportions.
-   A small amount of rope, crates, a bollard or a lantern only if each
    item has a clear purpose.
-   No excessive glow, dark muddy materials, generic gradients, or
    repetitive block-like decoration.

Do not add new asset packs or download assets. Prefer the already
approved Quaternius assets and existing project assets. If the existing
assets cannot produce a good result, use carefully modeled custom
geometry only where necessary and keep it lightweight.

------------------------------------------------------------------------

## 5. Boat redesign --- critical visual requirement

The current boat is perceived as **a flag attached to a rectangular
block**. The redesigned object must have an unmistakable boat silhouette
even when viewed small from the normal island camera.

### 5.1 Recognizable hull

Build a proper small wooden sailboat hull:

-   A tapered bow that narrows toward the front.
-   A wider middle section.
-   A narrower stern.
-   A visible hull side/profile, not a plain cuboid.
-   A slightly raised bow and a shaped stern.
-   A visible top rim/gunwale around the opening.
-   A recessed or clearly differentiated inner deck/cockpit area.
-   Optional simple seats or a small bench if they improve readability
    without clutter.

Use a low-poly/stylized handcrafted form, but avoid a rectangular box
with a pointed triangle merely attached to it. The hull should look like
a single coherent boat.

### 5.2 Mast and sail

-   Use a slender vertical mast anchored visibly into the boat's deck.
-   Add a clearly shaped triangular or gently curved sail attached to
    the mast.
-   The sail should have a real sail silhouette with a visible leading
    edge and lower edge; it must not resemble a rectangular flag.
-   Use a warm, restrained sail color such as cream/off-white with a
    small orange or warm-red accent if useful.
-   Add a small boom only if it helps the sail read correctly.
-   Keep the sail proportionate to the hull. It must not dominate the
    boat or look like a flagpole mounted on a box.
-   Do not use a flat rectangular plane as the entire sail.
-   Give the sail thickness or a subtle double-sided material treatment
    as appropriate so it remains visible from both sides.

### 5.3 Boat placement and water interaction

-   Keep the boat at the existing sailboat discovery location unless
    inspection proves a small adjustment is necessary for the dock
    composition.
-   Preserve the existing discovery ID, event, tap target,
    tooltip/panel, and any bobbing/rocking behavior.
-   The hull must sit at the waterline: not float high above the water
    and not be submerged.
-   If the boat bobs, the hull, mast and sail must move together as one
    parent group. Do not animate only the sail or only the hull.
-   Keep the movement subtle and calm; no fast rocking or distracting
    motion.
-   Check that the boat does not intersect the dock, pilings, shoreline,
    discovery hit area or other objects.
-   Preserve existing water geometry and water behavior.

### 5.4 Scale and readability

-   Compare the boat's size against the dock width, fox height and
    nearby props.
-   Ensure the boat reads clearly at both close range and the default
    full-island camera distance.
-   Do not make it so large that it overwhelms the dock or so small that
    its hull disappears.
-   The final silhouette must clearly communicate **boat + hull + mast +
    sail**, not flag + block.

------------------------------------------------------------------------

## 6. Interaction and behavior preservation

Preserve exactly:

-   Existing Lagoon Dock location and route.
-   Existing `counting` activity entry point.
-   Existing sailboat discovery ID and interaction.
-   Existing discovery tap target and feedback.
-   Existing fox navigation, stopping position and movement animation.
-   Existing lagoon water and terrain.
-   Existing 2D renderer and automatic WebGL fallback.
-   Existing Hindi and English behavior and labels.

Do not make the dock or boat decorative-only if they currently have an
interaction. Do not break the current interaction while changing the
visual model.

------------------------------------------------------------------------

## 7. Architecture and implementation constraints

Follow the current project architecture rather than introducing a
parallel system.

-   Keep pure environment composition data in the existing Layer D
    pattern.
-   Keep rendering components separate from activity/domain logic.
-   Reuse `ModularLandmark3D` or the existing reusable rendering pattern
    where appropriate.
-   Use cached GLTF loading and preload only when useful.
-   Reuse existing geometry/materials and avoid duplicate model
    downloads.
-   Dispose of cloned materials, merged geometries and any generated
    resources correctly.
-   Avoid unnecessary transparent materials and excess draw calls.
-   Preserve alpha-tested materials where needed.
-   Keep boat animation separate from the static dock geometry so the
    boat can bob as one coherent group.
-   Do not merge the animated boat into static dock geometry.
-   Do not merge objects that need independent animation, interaction,
    visibility control or transforms.
-   Keep asset paths and model references valid.
-   Do not add dependencies or external services.

If custom hull or sail geometry is needed, use a small number of
well-shaped meshes with clean normals and appropriate materials. Prefer
a readable silhouette over adding many tiny details.

------------------------------------------------------------------------

## 8. Strict no-touch list --- everything else stays as it is

Do not redesign, restyle, reposition, optimize or otherwise modify:

-   Discovery Cottage.
-   Story Treehouse.
-   Color Garden.
-   Puzzle Hill.
-   Existing vegetation placements, models or materials.
-   Island terrain, heightfield, shoreline or lagoon water.
-   `getTerrainHeight`.
-   World location coordinates or activity routing.
-   Fox appearance, navigation or animation.
-   Camera framing, fog, fullscreen behavior or mobile camera
    refinements.
-   Other discoveries: wishing well, bluebird and butterflies.
-   Existing learning activities, question content, scoring, speech or
    audio.
-   Hindi/English translations.
-   Parent Zone, navigation, headers, exit behavior or unrelated pages.
-   Existing 2D renderer/fallback.
-   Existing rollback switches.
-   Project documentation unrelated to this dock fix.

Do not change `package.json`, install packages, download assets, add a
database, authentication, analytics, ads or external services.

**Preserve every existing uncommitted change.** Never run `git reset`,
`git checkout`, `git clean`, or any destructive command. Do not commit,
push or deploy.

------------------------------------------------------------------------

## 9. Verification checklist

Run:

``` powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```

Verify:

-   All English and Hindi routes still work.
-   All required model and texture URLs return HTTP 200.
-   All GLTF external buffer/texture URIs resolve.
-   Dock deck modules form one continuous path.
-   Dock supports meet the deck and waterline convincingly.
-   No floating, buried or z-fighting deck parts.
-   Boat hull sits correctly at the waterline.
-   Mast is attached to the hull/deck.
-   Sail is sail-shaped, not flag-shaped.
-   Hull, mast and sail move together if bobbing is present.
-   Boat does not intersect the dock or shoreline.
-   Existing sailboat discovery remains tappable and functional.
-   Fox can approach and stop without collision/obstruction.
-   Counting activity entry point remains unchanged.
-   2D fallback and rollback switches remain intact.

### Browser checks, if available

Capture and inspect:

1.  Full island at default desktop view.
2.  Dock from the normal default camera.
3.  Dock close-up from the shoreline.
4.  Dock close-up from above.
5.  Boat close-up showing hull, mast and sail.
6.  Boat beside the dock with waterline visible.
7.  Fox beside the dock for scale.
8.  Mobile portrait and landscape views.

If browser or device testing is unavailable, state exactly which checks
were not performed. Do not claim visual correctness or an Android
frame-rate target without real testing.

------------------------------------------------------------------------

## 10. Completion report required

After the dock-only work is finished, provide:

1.  Root cause of the incomplete-looking dock.
2.  Files inspected, added and modified.
3.  Exact dock geometry changes and final dimensions.
4.  Exact boat hull, mast and sail construction.
5.  Boat position, scale and waterline alignment.
6.  Confirmation that the sailboat discovery and counting activity still
    work.
7.  Asset reuse and any new geometry; confirm no new downloads or
    textures unless explicitly approved.
8.  Draw-call/triangle and asset-size impact, with measured versus
    estimated values clearly separated.
9.  TypeScript, lint and build results.
10. Route, asset URL and GLTF URI checks.
11. Browser screenshots and actual device checks, if available.
12. Confirmation that every no-touch item remains unchanged.
13. Git status and confirmation: no commit, push or deployment.

**STOP after the Lagoon Dock and boat correction.** Do not start another
landmark, new activity, new game or broader island polish. Wait for the
user's review and explicit approval.
