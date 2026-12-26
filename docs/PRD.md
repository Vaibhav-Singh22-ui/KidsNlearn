# KidsNLearn --- Product Requirements Document (PRD)

**Document status:** Approved foundation / planning baseline\
**Version:** 1.0\
**Project folder:** `kidsNlearn`\
**Product type:** Mobile-first, browser-based 3D learning adventure\
**Audience:** Children aged 4--8, with parent/guardian supervision

------------------------------------------------------------------------

## 1. Product vision

KidsNLearn is a playful, safe digital world where children learn through
exploration, stories, and short interactive games. It should feel like
entering a charming cartoon adventure---not opening a conventional
worksheet or quiz app.

The product balances **learning and entertainment equally**. Learning
should be embedded in the activity: children explore, notice, listen,
choose, solve, create, and receive encouraging feedback.

The first release must be intentionally small. Build one polished,
testable experience, observe children using it with a parent/guardian,
and expand only after learning from that feedback.

## 2. Problem and opportunity

Children are drawn to mobile screens, but much of their screen time can
be passive or poorly matched to their developmental stage. KidsNLearn
aims to make a portion of that time more active, creative,
age-appropriate, and educational.

The product should: - Encourage active participation rather than endless
passive viewing. - Make early learning feel like play, not an exam. -
Support children who are not yet confident readers. - Work on Android
phones first, while adapting to tablets and desktop browsers. - Give
parents a clear, safe and manageable experience.

## 3. Target users

### Primary users

-   Children aged 4--8.
-   Early learners with varied reading, language, motor and attention
    abilities.
-   Children using a touch screen, often with adult supervision.

### Secondary users

-   Parents and guardians who introduce the experience, supervise
    sessions and eventually manage settings.
-   The project owner/developer, who needs a small and maintainable
    first release.

### Design implications

-   Use large touch targets, simple choices, clear icons and short
    instructions.
-   Provide spoken instructions and audio feedback; do not assume
    independent reading.
-   Support Hindi and English from the beginning.
-   Avoid timers, leaderboards, public competition, punitive failure
    states and pressure-based streaks.
-   Allow children to retry without shame.

## 4. Product principles

1.  **Play first, learning woven in:** the activity must be enjoyable
    even while it teaches.
2.  **One coherent world:** locations and activities belong to one
    continuous explorable environment, not unrelated app tiles.
3.  **Small and polished:** one excellent activity is better than many
    unfinished mini-games.
4.  **Child-safe by default:** no public chat, public profiles, targeted
    advertising or unrestricted video browsing.
5.  **Inclusive interaction:** visual, touch and audio interactions;
    typing is not a requirement for younger children.
6.  **Parent-aware:** parent/guardian controls and transparent session
    boundaries as the product grows.
7.  **Performance before spectacle:** a responsive, lightweight
    experience is more important than complex graphics.

## 5. Experience concept

### World

A small, welcoming starter island with: - A clear starting point and a
simple path. - An original friendly mascot/guide. - A few interactive
environmental objects. - One learning location. - One playable
educational activity. - A simple completion moment that celebrates
effort and invites the child to explore or replay.

The island is the first piece of a future continuous world. Potential
future areas may include number meadows, story forests, discovery lakes,
puzzle hills and creativity gardens; these are future concepts, not
first-release commitments.

### Characters and visual identity

-   Create original cartoon characters and a mascot; do not imitate
    copyrighted characters or franchises.
-   Use a warm, cheerful, readable art direction.
-   Avoid generic purple/blue AI gradients.
-   Final brand name, logo, detailed art direction and character designs
    are separate decisions and are not locked by this PRD.

### Interaction model

-   Touch-first: tap, drag and simple guided movement.
-   Audio instructions and optional replay.
-   Large controls and forgiving hit areas.
-   Keyboard and mouse support for desktop testing.
-   No typing-speed mechanic in the first release.

## 6. First release (MVP) scope

### Must have

-   A responsive web application that opens in a modern mobile browser.
-   One small 3D starter island.
-   One original mascot/guide placeholder that can be replaced with
    final artwork.
-   Basic player movement or guided navigation suitable for touch.
-   A few non-essential interactive objects to make the world feel
    alive.
-   One learning activity with a clear beginning, interaction, feedback
    and finish.
-   At least one activity that works for pre-readers using pictures,
    audio and tap choices.
-   Hindi and English language selection and translated
    interface/instructions.
-   Positive, non-punitive feedback and a replay path.
-   Loading, error and unsupported-device fallbacks.
-   A simple parent-facing entry/exit or supervision boundary for the
    pilot.
-   A way to test the activity without collecting a child's real name,
    precise location, photos, voice recordings or other unnecessary
    personal data.

### Explicitly out of scope for MVP

-   Multiple worlds, many mini-games or a large open-world map.
-   Full video library, unrestricted YouTube browsing, autoplay or
    recommendation feeds.
-   Multiplayer, chat, social profiles, public leaderboards or
    user-generated public content.
-   Payments, subscriptions or advertising.
-   AI tutor/chatbot or generative content shown directly to children.
-   Complex progression economies, collectible stores or manipulative
    streaks.
-   Native Android/iOS apps.
-   Production-grade analytics or extensive personalization.
-   A requirement to create a child account.

### Future possibilities (not MVP commitments)

-   Parent-approved curated educational videos, with clear controls and
    no unrestricted YouTube navigation.
-   More locations and learning activities based on observed feedback.
-   Parent account and progress dashboard.
-   Carefully designed progress summaries that avoid ranking children.
-   Additional accessibility and language options.

## 7. First activity direction

A short visual learning adventure is the preferred starting pattern. The
exact subject and mechanic should be finalized as a later product-design
decision.

A possible prototype pattern is a friendly vehicle or character moving
along a path when the child correctly identifies a picture, number,
letter, sound or object. For younger children: - Use audio and pictures
instead of requiring reading or typing. - Reward understanding and
participation, not raw speed. - Do not punish slower responses. - Allow
replay and gentle hints.

This is a candidate direction, not a final game specification.

## 8. Learning and engagement requirements

Each activity should state: - The intended age band. - One or two
measurable learning objectives. - The skill being practised (for
example, number recognition, matching, vocabulary, shapes or
observation). - The interaction a child performs. - How the app responds
to correct, incorrect and incomplete attempts. - How a parent can
understand what the child practised.

Keep sessions short and naturally finishable. Do not design infinite
feeds or endless reward loops.

## 9. Safety, privacy and parental expectations

KidsNLearn is intended for young children. Treat child safety and
privacy as core product requirements, not optional enhancements.

-   No public profiles, messaging, comments or stranger interaction.
-   No behavioural advertising or sale of personal data.
-   Do not request precise location, contacts, camera, microphone or
    photo access for the MVP.
-   Do not record or retain children's voices.
-   Use a nickname or local demo profile only if needed; avoid real
    names.
-   Store an age band rather than a full date of birth wherever
    feasible.
-   Parent/guardian involvement is required for setup and supervised
    testing.
-   Provide a clear exit and session-end path.
-   Do not embed unrestricted YouTube browsing or autoplay. Future
    videos must be selected and controlled by a parent/guardian.
-   Use secure server-side authorization and database row-level security
    before storing any personal or progress data.
-   Obtain appropriate parental consent and review applicable child
    privacy requirements before any public launch. This PRD is not legal
    advice or a compliance certification.

## 10. Accessibility and usability

-   Large touch targets with generous spacing.
-   Strong text/background contrast and readable type.
-   Instructions available in audio and text.
-   Avoid relying on colour alone to communicate meaning.
-   Avoid flashing effects, harsh sounds and rapid forced motion.
-   Provide mute/volume controls.
-   Support reduced-motion preferences where practical.
-   Keep essential actions understandable without reading.
-   Test with real devices and supervised children; do not assume
    desktop testing proves mobile usability.

## 11. Platform and device priorities

1.  Android phones --- primary.
2.  Tablets --- secondary.
3.  Desktop browsers --- development, parent use and fallback.

The interface must adapt to portrait and landscape layouts. The 3D
experience must have a graceful fallback if WebGL or device performance
is insufficient.

## 12. Success criteria for the pilot

The pilot is successful when: - A child can enter the starter experience
with minimal adult explanation. - A child can understand the core
activity using pictures/audio and touch. - The child can complete or
replay the activity without getting stuck. - A parent can supervise and
exit the experience easily. - The experience remains responsive on the
agreed test Android devices. - No critical privacy, security or
navigation issue is found. - Feedback is collected from
parents/guardians and used to decide the next small improvement.

Do not use time-on-screen or number of clicks as the primary success
measure. Prioritize comprehension, enjoyment, accessibility, safety and
technical reliability.

## 13. MVP acceptance checklist

-   [ ] Opens in a modern Android browser.
-   [ ] Responsive layout works on phone, tablet and desktop.
-   [ ] Starter island loads and can be explored.
-   [ ] Touch controls are usable and forgiving.
-   [ ] One complete learning activity is playable.
-   [ ] Activity supports pre-readers through visual/audio interaction.
-   [ ] Hindi and English can be selected.
-   [ ] Correct/incorrect feedback is gentle and understandable.
-   [ ] Child can replay and exit.
-   [ ] No public social features, ads or unrestricted video feed.
-   [ ] No unnecessary child personal data is collected.
-   [ ] A low-performance fallback is available.
-   [ ] Pilot feedback can be gathered without invasive tracking.

## 14. Product decisions deliberately deferred

The following must be discussed and approved in their own phase: - Final
brand/product name and identity. - Exact mascot and character designs. -
Detailed island map and art direction. - Exact learning subject and
activity rules. - Screen-by-screen UX and parent flow. - Data model and
whether the pilot needs persistent accounts/progress. - Curated video
policy and catalogue. - Public launch and compliance review.

**Change control:** Any expansion beyond the MVP must be justified by a
user need and explicitly approved before implementation.
