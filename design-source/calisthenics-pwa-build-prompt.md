# Build Prompt: Calisthenics Skill Trainer (PWA)

---

## 1. Objective

Build a mobile-first, offline-capable Progressive Web App that coaches a single user from their current level toward advanced calisthenics skills over roughly six months. The headline goals are the full planche, the L-sit, and the human flag, but the app should treat these as entries in a larger skill library, not special cases.

The value of this app is the progression engine and the training content, not flashy visuals. Prioritise correct, level-based programming and a clean in-session experience.

## 2. Tech stack (use these unless you have a strong reason not to)

- Vite, React, TypeScript
- Tailwind CSS for styling
- Dexie (IndexedDB wrapper) for all persistence
- Zustand for app state
- vite-plugin-pwa for the manifest and service worker (installable, offline)
- lottie-web or the dotlottie player for animations
- A lightweight charting library (for example Recharts) for progress views

No backend. No authentication. No runtime network calls. No analytics or telemetry.

## 3. Core principles

- Offline first. Every feature works with no network connection.
- Local only. All data lives in IndexedDB on the device. Provide JSON export and import so the user can back up and move between devices manually.
- Progression driven. The core of the app is a skill tree of ordered levels. The user advances by meeting explicit, measurable criteria, not by picking a level manually.
- Mobility is built in, not bolted on. Every skill session includes the relevant warm-up and joint prep.
- Mobile first and usable mid-workout: large tap targets, high contrast, minimal reading, one-hand friendly, glanceable timers.

## 4. Data model

Define these entities (TypeScript types plus a Dexie schema):

- **Skill**: id, name, category, description, goal media, list of Level ids in order.
- **Level**: id, skillId, order, name, description, prerequisites, target (hold seconds or reps), form cues, common mistakes, list of Exercise ids, mediaAssetId, unlock criteria.
- **Exercise**: id, name, type (hold, reps, mobility, isometric), default target, cues, mediaAssetId, instructions (a complete written how-to that stands on its own with no media), targetSensation (where the user should and should not feel it), equipment (list, empty if none), equipmentFreeAlternative (a substitute that trains the same muscles with no equipment).
- **MobilityRoutine**: id, name, focus area, list of Exercise ids, recommended placement (warm-up, cooldown, standalone).
- **Session**: id, date, skillIds trained, planned block list, status.
- **SetLog**: id, sessionId, exerciseId, value (seconds or reps), rpe, notes, timestamp.
- **ProgressEntry**: id, skillId, levelId, date, best value, whether the unlock criteria were met.
- **MediaAsset**: id, type (lottie, video, gif, image), source path, fallback text description. The player component reads type and renders accordingly, falling back down the chain (lottie, then video, then image, then annotated text cues) so a missing asset never blocks use. The written instructions are the source of truth; media only illustrates them and never overrides the text. Store each asset's provenance (verified demonstration, licensed clip, or illustrative only) and never present unverified or AI-generated media as an authoritative form reference.

## 5. Seed content

Seed real, ordered progressions. Use the three below as the exact template, then complete the rest following the same schema. Do not invent unsafe shortcuts and do not let a level skip its prerequisites.

**Planche**
1. Planche lean and pseudo planche push-ups (straight arm, full scapular protraction)
2. Tuck planche hold
3. Advanced tuck planche
4. Straddle planche
5. Half lay or single leg
6. Full planche

Limiters to program around: straight-arm scapular strength, wrist load tolerance, protraction strength. Include heavy wrist prep as a prerequisite.

**L-sit**
1. Foundation: seated compression, support hold, knee raises
2. Tuck L-sit (parallettes or floor)
3. One-leg extended L-sit
4. Full L-sit
5. Bridge toward V-sit (later goal)

Limiters: hip flexor compression, hamstring flexibility, scapular depression and triceps strength.

**Human flag**
1. Foundation: support grip, side plank strength, oblique and lat work
2. Vertical flag (body near vertical)
3. Tuck flag
4. Advanced tuck or one-leg flag
5. Straddle flag
6. Full flag

Limiters: lats, obliques, shoulder stability, and the top-arm pull with bottom-arm push mechanic, plus grip.

Then add, using the same structure: front lever, back lever, freestanding handstand, pistol squat, and a pulling track toward the muscle-up. Ask me to confirm these three seed skills before you build out the full library.

**Mobility routines to seed**: wrist conditioning and prep, scapular control (protraction, retraction, depression), thoracic extension, shoulder flexion and extension, and lower-body compression work (hip flexors, hamstrings, pancake and straddle) to support the L-sit and pike positions.

## 6. Features (version 1 scope)

1. Onboarding assessment that sets a starting level for each headline skill based on current hold times and reps.
2. Skill library and a skill detail screen showing the level ladder and the user's current position.
3. Guided session player: runs a bundle of exercises. Every activity has its own timer with +15s, Reset, Skip, and Pause/Resume controls (full layout in the Session Player section below). Audio and haptic cues fire at the start, the final seconds, and the end, with automatic rest timers between sets and support for supersets and circuits.
4. Logging: record hold seconds, reps, and RPE per set. The app evaluates the unlock criteria and advances the level when they are met.
5. Progress tracking: per-skill timeline, personal bests, streaks, simple charts, and a projected date to reach each goal based on recent trend.
6. Mobility: a daily mobility routine plus the warm-up automatically attached to each skill session.
7. Animated instructions through the MediaAsset abstraction. Because the written instructions are authoritative, every exercise is fully followable with no media at all; animations and diagrams only supplement the text.
8. PWA behaviour: installable, offline, home-screen icon, and a splash screen.
9. Data export and import as a single JSON file.
10. A weekly plan that mixes skill work, mobility, and rest, with a deload week built into the cycle.

## Content standards (apply to every exercise and activity)

- **Standalone written instructions.** Every exercise, warm-up, and mobility drill carries a complete, plain-language how-to: starting position, the movement or hold, breathing, and what a good rep or hold looks like. A user with no image or video must be able to perform it correctly from the text alone. Media is an aid, never a requirement.
- **Sensation-based validation.** Each item states where the user should feel the work, and where useful where they should not. For example, a planche lean should be felt in the front of the shoulders and the serratus around the ribs; if it is felt mainly in the lower back, the hips have sagged. These cues let the user self-check form without a coach.
- **Equipment-free alternatives.** For any exercise that needs equipment, provide a substitute that needs none and trains the same muscles. Parallettes become the floor or two low, stable books. Dip bars become two sturdy chairs or a countertop corner. A pull-up bar becomes a doorway pull or an under-a-table row. Where a skill genuinely needs an anchor, such as the flag needing a vertical pole, keep the anchored hold as the equipment version but make every strength builder for it equipment free, so progress never stalls for lack of a bar.
- **Per-activity pausable timer.** Handled in the session player: each timed hold and each rest runs its own timer the user can pause, resume, extend, restart, or skip.

## Session Player layout (from design review)

The session player is built around a large media stage, not a thumbnail. Top to bottom:

- **Animation / Description toggle**: a segmented control pinned directly above the stage. It swaps what the stage shows. The timer HUD persists across both modes.
- **Stage (the hero)**: fills the main body of the screen, min-height about 300px.
  - *Animation mode*: the looping pose clip plays full size. The stage supports transparent looping clips (.webm or .gif with alpha) composited over the dark HUD background, so the figure sits directly on the app background with no letterbox.
  - *Description mode*: a scrollable "How to hold it" technique write-up (the step-by-step form cues) occupies the stage. The text scrolls in its own band that ends above the timer HUD, so the timer never overlaps the copy.
- **Timer HUD** (overlaid on the stage, pinned to the bottom, persistent in both modes):
  - Large tabular-mono numerals, glowing, on the left.
  - Set counter and run-state label (for example "Set 2 of 3" with "Holding", "Resting", or "Paused") on the right.
  - A full-width horizontal progress bar beneath. This linear bar replaces any circular progress ring.
- **Feel it cue**: the "Feel it →" sensation line sits as a separate line below the stage, distinct from the technique description, and shows in both modes.
- **Controls**: +15s, Reset, Skip, and Pause/Resume sit below the stage within thumb reach.

The technique cues shown in Description mode are the same authoritative instructions defined on the Exercise, so this mode doubles as the media-free fallback, surfaced in session.

## 7. Progression and programming logic

- Advancement is criteria based. Example unlock rule: hit the level target hold or reps across a set number of qualifying sessions before the next level opens.
- Autoregulate with RPE. If logged RPE runs high across a week, the plan reduces volume before it adds any.
- Enforce a deload week on a regular cycle and never allow skipping a level.
- Structure the six months as phases: foundation and mobility, then base strength and early holds, then intermediate progressions, then peaking on the target holds, with a deload closing each block.

## 8. Screens

Today (the planned session and mobility for the day), Skills, Skill detail, Session player, Log, Progress, Mobility, and Settings (export, import, units, sound and haptics, reduced motion).

## 9. Safety content to surface in the app

Warm-up is required before every session. Wrist prep is a hard prerequisite before any planche or flag work. Progress on clean form rather than ego. Straight-arm skills load tendons heavily, so respect the deloads and stop on sharp or joint pain rather than pushing through. Include a short, plain disclaimer that the app is training guidance and not medical advice.

## 10. Non-functional requirements

- Keep the production bundle small and the app responsive on a mid-range phone.
- Accessibility: labelled controls, sufficient contrast, and full support for the reduced-motion preference (pause or simplify animations).
- No external network requests at runtime, no third-party trackers.

## 11. Build plan (proceed in this order)

- **Phase 1**: scaffold the project, wire up the PWA (manifest, service worker, installability, offline shell), and stand up the Dexie data layer and types with the seed schema.
- **Phase 2**: build the skill library and skill detail screens, then seed the three template skills. Pause here and confirm the seed content with me.
- **Phase 3**: build the session player with the interval and hold timer, cues, and rest handling.
- **Phase 4**: build logging and the progression engine that evaluates unlock criteria and advances levels.
- **Phase 5**: build the progress views and charts.
- **Phase 6**: build mobility routines, the weekly scheduler and deload logic, export and import, and one or two CSS or SVG animated demos to prove the MediaAsset fallback pattern.

## 12. Deliverables

- A running, installable PWA with the seeded content.
- A README covering how to run, install to a phone home screen, and deploy to a static host (for example Netlify, Vercel, or GitHub Pages).
- A short note on how to add real Lottie or video assets into the MediaAsset slots later.
