# KidsNLearn --- Technical Requirements Document (TRD)

**Document status:** Approved technology baseline / implementation
planning\
**Version:** 1.0\
**Project folder:** `kidsNLearn`\
**Development environment:** Google Antigravity\
**Architecture:** Next.js web application with a client-rendered 3D
scene and Supabase services

------------------------------------------------------------------------

## 1. Technical objectives

-   Deliver a mobile-first browser experience with an explorable 3D
    starter world.
-   Keep the 3D scene integrated with the web application.
-   Use a TypeScript-first, maintainable architecture suitable for one
    developer.
-   Prefer tools Antigravity can work with directly: workspace files,
    code search, terminal, browser verification, project rules and
    optional MCP integrations.
-   Avoid unnecessary services, infrastructure and dependencies.
-   Start with a minimal implementation and add services only when an
    approved feature requires them.

## 2. Approved technology stack

  -------------------------------------------------------------------------
  Layer                   Approved technology       Purpose
  ----------------------- ------------------------- -----------------------
  AI-assisted IDE         Google Antigravity        Planning, coding
                                                    assistance, terminal
                                                    and browser-based
                                                    verification

  Web framework           Next.js (App Router)      Application shell,
                                                    routes, server
                                                    components and
                                                    server-side functions

  UI library              React                     Component-based
                                                    interface

  Language                TypeScript                Typed application and
                                                    game logic

  Styling                 Tailwind CSS              Responsive UI styling

  3D engine               Three.js                  Browser 3D rendering

  React 3D integration    React Three Fiber         Declarative Three.js
                                                    scene components

  3D helpers              Drei                      Common R3F controls and
                                                    scene helpers, only as
                                                    needed

  State                   Zustand                   Small shared
                                                    client/game state

  Validation              Zod                       Runtime validation for
                                                    external input and
                                                    server boundaries

  Backend services        Supabase                  Managed database and
                                                    authentication when
                                                    required

  Database                Supabase PostgreSQL       Future parent/profile
                                                    and approved progress
                                                    data

  Supabase integration    `@supabase/supabase-js`   Browser/server clients
                          and `@supabase/ssr`       and cookie-based SSR
                                                    auth

  Localization            `next-intl`               Hindi and English
                                                    messages and locale
                                                    routing

  Unit/component tests    Vitest and React Testing  Logic and component
                          Library                   checks

  Browser/e2e tests       Playwright                Responsive and
                                                    end-to-end browser
                                                    verification

  Version control         Git + GitHub              Source history and
                                                    remote backup

  Hosting                 Vercel                    Next.js deployment,
                                                    subject to current plan
                                                    limits
  -------------------------------------------------------------------------

### Dependency discipline

Do not install the entire list at project creation. Add packages only
when the approved phase needs them. Before installation, Antigravity
must show the package, reason, version range, expected impact and
command, then wait for explicit approval.

### Version discipline

Use mutually compatible stable releases at implementation time. Do not
blindly copy old version numbers from this document. In particular,
React Three Fiber major versions must match the installed React major
version. Check official compatibility notes before selecting versions.

## 3. Antigravity workflow and available tools

Use Antigravity as the primary development cockpit.

### Preferred built-in capabilities

-   Workspace file reading and editing.
-   Code search and repository inspection.
-   Integrated terminal for commands, only after approval.
-   Browser checks for running-app verification, only after a local
    server is intentionally started.
-   Task planning and review of proposed changes.
-   Project-level rules and reusable skills where useful.

### Optional integrations

-   **Supabase MCP:** consider only when a Supabase project is
    intentionally created. Start with read-only schema inspection; do
    not expose service-role secrets or allow unreviewed destructive
    database actions.
-   **GitHub integration/MCP:** optional for repository issues and pull
    requests. Git CLI is sufficient initially.
-   **Browser automation:** use Antigravity browser capabilities or
    Playwright for test flows. Do not add a separate browser automation
    service unless a real need appears.
-   **Design tools:** use a design tool only when the design phase
    begins; no design integration is required to finalize this technical
    baseline.

MCP is an optional bridge, not a prerequisite. Keep the first setup
simple. Antigravity's official documentation describes built-in
file/code/terminal/browser tools and MCP support.

## 4. High-level architecture

``` text
Mobile / Tablet / Desktop Browser
              |
              v
        Next.js App
        |          |
        |          +---- Parent / informational UI
        |
        +---- React UI components
        |
        +---- Client-only 3D Experience
        |        |
        |        +---- React Three Fiber
        |        +---- Three.js scene
        |        +---- Drei helpers (as needed)
        |        +---- Zustand game/session state
        |
        +---- Next.js server functions / route handlers
                       |
                       +---- Supabase SSR client
                       |
                       +---- Supabase Auth (when enabled)
                       |
                       +---- Supabase PostgreSQL (when persistence is approved)
```

The 3D canvas must be loaded on the client only. Keep the main
application shell and informational/parent UI usable even if the 3D
scene cannot load.

## 5. Rendering and 3D implementation requirements

-   Use React Three Fiber as the React renderer for Three.js.
-   Isolate the 3D world in a dedicated client component.
-   Load the 3D scene lazily/dynamically so server rendering does not
    attempt to create a WebGL context.
-   Keep DOM UI (menus, language switcher, parent controls, dialogs)
    separate from the 3D canvas.
-   Use simple geometry or low-poly assets for the first prototype.
-   Prefer optimized GLB/glTF assets when custom models are introduced.
-   Avoid large textures, excessive draw calls, too many real-time
    lights and expensive post-processing.
-   Avoid heavy real-time shadows on low-end mobile devices; use
    baked/fake shadows where suitable.
-   Pause or reduce rendering when the scene is not visible or the page
    is backgrounded.
-   Respect reduced-motion preferences where practical.
-   Add a 2D/static fallback message or experience when WebGL is
    unavailable.
-   Do not introduce a physics engine until the gameplay requires it.
-   Do not build a large open world in the first release.

### Performance targets

Initial engineering targets, to be validated on actual devices: - Aim
for a stable 30 FPS on the agreed entry-level Android test device. -
Keep initial scene payload and asset downloads as small as practical. -
Show a loading state and avoid a blank screen while assets load. -
Maintain usable touch response and avoid blocking the main thread. -
Record test device, browser, scene complexity and observed frame rate
during performance checks.

These are targets, not guarantees. Revisit the scene and asset budget
after the first device benchmark.

## 6. Application structure

Use a clear feature-oriented structure. Exact folders can be adjusted
after inspecting the existing directory; do not overwrite existing
files.

Suggested structure after approval:

``` text
kidsNlearn/
├── docs/
│   ├── PRD.md
│   ├── TRD.md
│   └── ANTIGRAVITY_MASTER_PROMPT.md
├── public/
│   ├── images/
│   ├── audio/
│   └── models/
├── src/
│   ├── app/
│   ├── components/
│   │   ├── ui/
│   │   └── world/
│   ├── features/
│   │   ├── exploration/
│   │   └── learning-activity/
│   ├── game/
│   ├── hooks/
│   ├── i18n/
│   ├── lib/
│   │   └── supabase/
│   ├── stores/
│   ├── types/
│   └── styles/
├── tests/
├── .env.example
├── package.json
└── README.md
```

This is a proposed structure, not an instruction to create it before the
user approves project initialization.

## 7. State management

-   Use React local state for component-only state.
-   Use Zustand only for shared game/session state such as current
    activity state, selected language, player position/state and session
    progress.
-   Keep persistent data separate from transient game state.
-   Do not put secrets, auth tokens or personal data in Zustand or local
    storage.
-   Avoid introducing Redux or another state library without a concrete
    requirement.

## 8. Backend and data policy

### MVP posture

The first local prototype should work without a live Supabase project if
persistent accounts or progress are not yet necessary. Do not create a
database schema or collect child data merely because Supabase is in the
stack.

### When persistence is approved

-   Use Supabase PostgreSQL.
-   Use Supabase Auth for parent/guardian accounts, not independent
    child accounts.
-   Use `@supabase/ssr` for cookie-based sessions in the Next.js App
    Router.
-   Keep privileged/service-role keys on the server only; never expose
    them in browser code or `NEXT_PUBLIC_` variables.
-   Enable and test Row Level Security on every table exposed to client
    access.
-   Validate inputs at server boundaries with Zod.
-   Enforce authorization server-side; hiding a button is not
    authorization.
-   Store the minimum information required. Prefer a nickname and age
    band over real name and full date of birth.
-   Do not store precise location, contacts, photos, voice recordings or
    unnecessary identifiers.
-   Keep secrets in environment variables and provide only placeholder
    names in `.env.example`.

### Potential future data entities

These are conceptual only and must be reviewed before schema creation: -
Parent/guardian account reference. - Child profile with nickname and age
band, linked to parent. - Activity catalogue/content metadata. -
Activity completion/progress summary, if parents need it. - Parent
preferences such as language and session settings.

No SQL migrations or production tables are authorized by this document
alone.

## 9. Localization

-   Hindi and English are required from the beginning.
-   Keep all user-facing strings in translation message files; do not
    scatter hard-coded interface text.
-   Use locale-aware formatting where relevant.
-   Provide audio instruction assets or a planned audio interface for
    both languages as content is created.
-   Do not assume a child can read either language independently.
-   Language switching must not reset the child's activity unexpectedly.

## 10. Security and child privacy

-   No public chat, messaging, social profiles or public user-generated
    content.
-   No advertising SDKs or behavioural advertising.
-   No unrestricted YouTube navigation or autoplay.
-   No microphone, camera, contacts or location permissions for the MVP.
-   No recording or storage of children's voices.
-   Parent/guardian setup and supervised pilot testing.
-   Server-side authorization for parent-only features.
-   RLS tests for every user-owned table before production use.
-   Avoid logging child-entered content or personal identifiers.
-   Do not commit `.env.local`, API keys, tokens or service-role keys.
-   Review applicable child privacy laws and obtain appropriate consent
    before public launch; technical implementation alone does not
    establish legal compliance.

## 11. Testing strategy

### Unit tests

-   Learning activity rules and answer evaluation.
-   Scoring/progress logic, if used.
-   Localization key completeness for Hindi and English.
-   Input validation and utility functions.

### Component tests

-   Language switcher.
-   Touch-friendly controls.
-   Activity feedback states.
-   Loading/error/fallback UI.

### Browser/e2e tests

-   Landing/entry flow.
-   Start and finish one activity.
-   Replay and exit.
-   Hindi/English switching.
-   Responsive layouts at representative phone/tablet/desktop sizes.
-   WebGL unsupported or scene-load failure fallback.
-   Parent-only routes protected when authentication is introduced.

### Manual child-safety/usability review

Conduct supervised testing with parent/guardian consent. Observe
comprehension, frustration, touch accuracy, sound levels and ability to
exit. Do not collect unnecessary personal data.

## 12. Hosting and operations

-   Vercel is the initial hosting candidate for the Next.js application.
-   Supabase is the managed backend candidate if/when persistence is
    enabled.
-   Use GitHub for version control and remote backup.
-   Keep preview deployments separate from production.
-   Do not publish a public deployment or connect a production database
    without explicit approval.
-   Check current free-tier limits, data region, privacy terms and usage
    costs before relying on a service for a public launch.

## 13. Development phases and approval gates

  -----------------------------------------------------------------------
  Phase                   Work                    Gate
  ----------------------- ----------------------- -----------------------
  0.1                     Technology stack        Approved
                          selection               

  0.2                     Product requirements    This document set
                          and technical baseline  

  1                       Read-only               User approves changes
                          folder/repository audit 
                          and setup proposal      

  2                       Minimal app scaffold    User reviews
                          and responsive shell    

  3                       3D proof of concept and User approves direction
                          device benchmark        

  4                       Starter island and      User reviews
                          interaction             

  5                       First learning activity User tests

  6                       Localization, safety    User reviews
                          and parent flow         

  7                       Testing, optimization   User approves pilot
                          and pilot readiness     

  8                       Optional persistence,   Separate approval
                          accounts and deployment 
  -----------------------------------------------------------------------

At every gate, Antigravity must summarize changed files, commands run,
dependencies added, tests performed and known issues. It must stop and
wait for approval before proceeding to the next phase.

## 14. Non-negotiable agent operating rules

1.  Read PRD and TRD before planning implementation.
2.  Inspect the existing workspace before proposing edits.
3.  Never assume the folder is empty.
4.  Do not code, install, delete, rename, overwrite, migrate, deploy or
    modify files without explicit approval for that specific phase.
5.  Before a command that changes state, explain what it does and ask
    for approval.
6.  Do not run destructive commands or broad cleanup.
7.  Do not create Supabase projects, tables, migrations, credentials or
    MCP connections without approval.
8.  Never expose secrets in code, logs, screenshots or prompts.
9.  Keep changes small and reviewable.
10. If a requirement is ambiguous, ask one focused question rather than
    inventing a product decision.
11. Do not silently expand MVP scope.
12. Stop at each phase gate and wait.

## 15. Technical acceptance criteria

The technical foundation is acceptable when: - The approved stack is
documented and internally compatible. - The app can be scaffolded
without introducing unnecessary infrastructure. - The 3D scene can be
isolated and loaded client-side. - A fallback exists for unsupported
WebGL/performance conditions. - Hindi and English strings have a clear
localization strategy. - No child personal data is collected by
default. - Any future persisted data has a documented authorization/RLS
plan. - Automated and manual test plans cover core journeys and mobile
performance. - Antigravity follows the approval gates and reports all
changes.

------------------------------------------------------------------------

## 16. Official technical references

-   Google Antigravity --- [Getting
    started](https://antigravity.google/docs/getting-started/)
-   Google Antigravity --- [How agents
    work](https://antigravity.google/docs/learn/how-agents-work/)
-   Google Antigravity --- [MCP
    documentation](https://antigravity.google/docs/mcp/)
-   Supabase --- [Next.js Auth
    quickstart](https://supabase.com/docs/guides/auth/quickstarts/nextjs)
-   Supabase --- [Creating a server-side
    client](https://supabase.com/docs/guides/auth/server-side/creating-a-client?framework=nextjs)
-   React Three Fiber --- [Installation and framework
    notes](https://r3f.docs.pmnd.rs/getting-started/installation)

**Important:** Re-check official documentation and package compatibility
when implementation begins. This TRD records the approved architecture,
not fixed package version numbers.
