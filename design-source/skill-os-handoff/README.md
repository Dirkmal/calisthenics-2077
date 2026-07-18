# Handoff: Skill//OS — Calisthenics Skill Trainer

## Overview
Skill//OS is a **mobile-first, one-handed calisthenics skill-training PWA** for a single advanced user chasing skills like planche, L-sit, and human flag. It is used mid-workout at arm's length, often with sweaty hands, so **legibility and large touch targets outrank decoration**. This bundle delivers a cyberpunk HUD design system (Cyberpunk-2077-inspired: near-black base, electric-yellow accent, restrained neon glow, sparing glitch) plus three applied screens: **Today**, **Session Player**, and **Skill Detail**.

## About the Design Files
The file in this bundle — `Skill OS.dc.html` — is a **design reference created in HTML**. It is a working prototype demonstrating intended look, layout, and behavior. **It is not production code to copy directly.** The task is to **recreate these designs in the target codebase's environment** (React, Vue, SwiftUI, native, etc.) using that project's established patterns, component libraries, and conventions. If no environment exists yet, choose the most appropriate framework for a mobile-first installable PWA and implement the designs there.

`Skill OS.dc.html` is authored as a self-contained streaming component with an embedded logic class; treat its markup and inline styles as the source of truth for structure, tokens, and measurements, and its logic block as the source of truth for interactive behavior.

## Fidelity
**High-fidelity (hifi).** Final colors, typography, spacing, corner treatments, and interactions are specified. Recreate the UI pixel-accurately using the codebase's libraries. All hex values, sizes, and letter-spacing below are authoritative.

---

## Design Tokens

### Color
| Token | Hex | Role |
|---|---|---|
| `base` | `#08080A` | App background (near-black) |
| `surface` | `#121316` | Cards |
| `elevated` | `#1A1B1F` | Raised surfaces / inactive track |
| `border` | `#2A2C33` | Hairline borders |
| `border-dim` | `#23252B` | Softer inner borders |
| `primary` | `#FCEE0A` | Electric yellow — active states, primary CTA, key data, current level |
| `secondary` | `#05D9E8` | Cyan — info, sensation cues |
| `danger` | `#FF2A6D` | Magenta — pain warnings, destructive actions ONLY |
| `success` | `#38F58F` | Neon green — completed / unlocked |
| `text-primary` | `#F5F6F7` | Primary text |
| `text-secondary` | `#9BA0A8` | Secondary text |
| `text-muted` | `#6E727B` | Captions, labels |
| `text-disabled` | `#4A4D55` | Locked / disabled |

Semantic states: **active/timer** = primary + glow; **rest** = secondary; **locked** = surface + border + disabled text; **unlocked/completed** = success; **warning/danger** = magenta. Neon-on-dark combinations were chosen to stay high-contrast for arm's-length reading.

### Typography
- **Chakra Petch** (500/600/700) — **large titles only** (screen headings, skill names, big numerals context). Uppercase with wide letter-spacing.
- **JetBrains Mono** (400/500/700) — all UI, labels, body, and data. Use `font-variant-numeric: tabular-nums` for every timer, count, rep, streak, and stat.
- **Space Mono** (400/700) — optional accent numerals.

Type scale:
| Style | Family / Weight | Size | Notes |
|---|---|---|---|
| Display | Chakra 700 | 46px | uppercase, letter-spacing .03em |
| H1 | Chakra 600 | 30px | uppercase, letter-spacing .02em |
| Screen title | Chakra 600–700 | 24–34px | |
| Label | Mono 500 | 10–13px | UPPERCASE, letter-spacing .16–.26em |
| Body | Mono 400 | 13–14px | **normal case**, line-height 1.5–1.6 |
| Caption | Mono 400 | 10–11px | muted |
| Data / numeric | Mono 700 | 22–52px | tabular-nums, letter-spacing .02em |

Rule: all-caps mono is reserved for **labels, headers, nav, and numbers**. Paragraph/instruction text stays normal case for readability.

### Spacing
4px base grid: `space-1`=4, `space-2`=8, `space-3`=12, `space-4`=16, `space-6`=24, `space-8`=32.

### Radius & Borders
- Default radius **2px**; cards **3–4px** (sharp/angular).
- **Notched corner** (HUD accent) on primary cards: `clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)`.
- **Accent edge**: 2px left border in primary yellow on a card otherwise using 1px `#2A2C33`.
- Favour hairline borders over heavy fills.

### Effects
- **Glow** (active timer, current level): `box-shadow: 0 0 12–26px rgba(252,238,10,.35–.6)` with a soft inner. Animated pulse `2.4–2.6s ease-in-out infinite`. Text glow via `text-shadow: 0 0 18px rgba(252,238,10,.75), 0 0 4px rgba(252,238,10,.9)`.
- **Glitch** (level unlock, new PB, screen transitions ONLY): RGB-split `text-shadow: 2px 0 #FF2A6D, -2px 0 #05D9E8` + a ~0.6s transform/clip-path stutter, fired once on the event.
- **Scanline / grid texture**: `background-image: linear-gradient(rgba(255,255,255,.015–.05) 1px, transparent 1px); background-size: 100% 3–4px`. Kept faint; **never behind text**.
- **Reduced motion (mandatory):** when the OS/user setting is on, glow animations resolve to a static soft shadow and **glitch is disabled entirely**. The prototype exposes a header toggle demonstrating this — production should honor `prefers-reduced-motion` and an in-app setting.

---

## Screens / Views

### 1. Today
**Purpose:** Show the planned session and mobility for the day; launch into the Session Player.
**Layout:** Full-height phone column, 18px horizontal padding. Top-to-bottom: header row → skill-focus card → session exercise list → bottom-anchored primary CTA → bottom nav.
**Components:**
- **Header row:** left column = date label (`Sat · 18 Jul`, 10px muted uppercase) over `TODAY` (Chakra 600, 24px). Right = **streak chip** — 1px yellow border, `rgba(252,238,10,.06)` fill, 6px glowing yellow square + `14` (tabular) + `DAY STREAK` label.
- **Skill-focus card:** surface `#121316`, 1px border, **2px yellow left edge**, **notched top-right corner**. Contains `SKILL FOCUS` label + a cyan `PUSH` category chip, then `PLANCHE` (Chakra 600, 22px), then `Lv 3 · Adv. Tuck — 4 exercises · ~18 min` (12px secondary).
- **Session list:** stacked exercise rows (`#101114`, 1px `#23252B`, 3px radius, 12px padding). Each row: 44px striped media thumb (`CLIP` placeholder) + name (14px) + meta (`4 × 20s` in yellow tabular · sensation hint) + a status dot (completed = green ring w/ glow, pending = muted ring).
- **Primary CTA:** bottom-anchored, full-width, 52px tall, solid yellow `#FCEE0A` on `#08080A`, 700/14px/.18em uppercase, **notched two-corner clip-path**. Label `▸ Start Session`. Tapping it navigates to the Session Player.
- **Bottom nav** (see shared component).

### 2. Session Player  *(primary interactive screen — see detailed changes)*
**Purpose:** Guide the current hold/rep with a live pausable timer, a full-size pose animation, technique guidance, and the sensation cue; preview what's next.
**Layout (top-to-bottom):** exercise progress header → exercise title → **Animation/Description toggle** → **exercise stage (hero) with timer HUD overlay** → sensation cue → timer controls → pause/resume → next preview → bottom nav. The stage uses `flex: 1` so it dominates the body. The whole screen body is vertically scrollable if content overflows.
**Components:**
- **Progress header:** `Exercise 1 / 4` (left, muted uppercase) and `Planche · Lv3` (right, cyan). Below: a 3px track with a 34%-filled yellow bar (glowing).
- **Exercise title:** `ADV. TUCK HOLD` (Chakra 600, 26px, centered).
- **Animation / Description toggle:** segmented control in a `#101114` / 1px `#23252B` / 3px container with 4px padding. Two equal buttons, 30px tall, 700/10px/.16em uppercase. Active = solid yellow on `#08080A`; inactive = transparent, muted text. Options: `▶ Animation` and `Description`. Default = Animation.
- **Exercise stage (hero):** `position: relative; flex: 1; min-height: 300px`, 1px `#23252B`, 3px radius, `overflow: hidden`. Content depends on toggle:
  - *Animation mode:* a large looping **pose clip area that supports transparent clips** (alpha `.webm`/`.gif`) composited over the dark HUD. Prototype shows a striped placeholder with `TRANSPARENT POSE CLIP / Drop looping .webm / .gif here`, a `▶ Playing · Adv. Tuck` indicator, a horizontal sweep highlight, and a top-right `Loop` badge. **Production: render the exercise's looping animation here at full stage size.**
  - *Description mode:* a scrollable technique write-up on `#0E0F12`. Heading `HOW TO HOLD IT` (yellow label) + two short normal-case paragraphs of step-by-step form cues. The scroll container **ends above the timer HUD band** (`bottom: 92px`) so text never scrolls under the numerals.
  - **Timer HUD overlay (persistent in both modes):** pinned to the bottom of the stage, `padding: 26px 16px 14px`, background `linear-gradient(180deg, transparent, rgba(8,8,10,.92))`, `pointer-events: none`. Row: **large glowing tabular numerals** `00:SS` (Mono 700, 52px, yellow, timer glow) on the left; right = `Set 2/4` over run-state label (`Hold` / `Paused` / `Complete`), 10px .22em uppercase secondary. Beneath the row: a full-width 4px progress bar — track `rgba(26,27,31,.9)`, fill yellow with `0 0 6px #FCEE0A` glow, `width` = elapsed fraction, `transition: width .3s linear`.
- **Sensation cue:** separate line below the stage — `rgba(5,217,232,.05)` fill, `rgba(5,217,232,.28)` border, 3px radius. `FEEL IT →` (cyan label) + `Deep in the front delts and mid-abs. Protract hard, push the floor away.` Shows in both toggle modes and is **distinct from** the technique description.
- **Timer controls:** row of three equal outline buttons, 48px tall (`transparent` bg, 1px `#2A2C33`, 3px radius, 12px/.1em uppercase): `+15s`, `↺ Reset`, `Skip ▸`. All within thumb reach near the bottom.
- **Pause/Resume:** full-width, 52px. Running state → solid yellow, label `❚❚ Pause`. Paused state → transparent w/ 1px yellow border, label `▶ Resume`.
- **Next preview:** bottom strip above nav — `NEXT` label + `Pseudo Planche Push-up · 3×8`.

### 3. Skill Detail
**Purpose:** Show where the user stands on a skill's progression ladder plus their stats.
**Layout:** scrollable column, 18px padding. Category chips → skill title → stat readouts → progression ladder → bottom nav.
**Components:**
- **Category chips:** cyan `PUSH` (outlined) + `STRAIGHT-ARM` (muted outline).
- **Skill title:** `PLANCHE` (Chakra 700, 34px) + `Level 3 of 6 · Adv. Tuck` (12px secondary).
- **Stat readouts:** two cards side by side (`#121316`, 1px `#2A2C33`, 3px). `PB HOLD` = `24s` (yellow, Mono 700, 22px); `SESSIONS` = `37` (primary text).
- **Progression ladder:** vertical list of 6 steps, each = a status dot/marker in a 24px rail + a card. States:
  - *Completed* — green `#38F58F` marker with `✓`, connector line green, `DONE` tag. Step 1 (`Tuck Planche`).
  - *Current* — solid yellow marker (glowing), card with 1px yellow border + 2px left edge + glow (animated pulse unless reduced-motion), `CURRENT` tag, plus a sub-line `Hold 15s clean to unlock the next step.` Step 2 (`Adv. Tuck Planche`).
  - *Locked* — surface marker w/ muted border, muted name, `LOCKED` tag, connector `#1F2126`. Steps 3–6 (`Straddle Planche`, `Half-Lay Planche`, `Full Planche`, `Planche Push-up`).

### Shared: Bottom Navigation
Fixed footer, 1px top border `#1A1B1F`, `rgba(8,8,10,.9)` + `backdrop-filter: blur(6px)`, `padding: 8px 6px 22px` (safe-area). Four tabs, each = glyph over 9px .12em uppercase label: **Today** (`◱`), **Train** (`▸`), **Skills** (`◈`), **You** (`◐`). Active tab = yellow `#FCEE0A` + `text-shadow: 0 0 8px rgba(252,238,10,.6)`; inactive = `#4A4D55`. Min 44px hit target.

---

## Interactions & Behavior
- **Tab switching:** tapping Today / Train / Skills in the bottom nav navigates to the corresponding screen. (In the prototype each of the three phones holds its own screen state so all three are visible at once; in production this is a single-screen router.)
- **Live timer:** counts down 1s/tick while running. `Pause/Resume` toggles running; `+15s` adds 15 seconds (and extends total so the progress fraction stays valid); `Reset` and `Skip` return to the full duration and resume. Numerals + progress bar update every tick; both carry glow while running.
- **Start Session:** Today's CTA routes into the Session Player.
- **Animation/Description toggle:** swaps the stage body; timer HUD persists in both.
- **Glitch moments:** fire the ~0.6s glitch once on level unlock, new PB, and screen transitions — disabled under reduced motion.
- **Reduced motion:** glow calms to static, glitch off, timer still counts. Honor `prefers-reduced-motion` and an in-app setting.

## State Management
- `activeScreen` — current route (today | session | skill).
- Timer: `timerLeft` (s), `timerTotal` (s), `running` (bool). Derived: `progressFraction = timerLeft / timerTotal`, `timerText = 00:SS`, `stateLabel` (Hold/Paused/Complete).
- `poseMode` — `anim | text` (Session Player stage toggle).
- `reducedMotion` — bool (from OS setting + in-app override).
- `glitchActive` — transient bool driving the one-shot glitch on qualifying events.
- Data: session plan (exercises, sets/holds, sensation + technique copy, media clip refs), skill ladder (steps + states), stats (PB hold, sessions, streak). Fetch from the app's data layer.

## Assets
- **Fonts:** Chakra Petch, JetBrains Mono, Space Mono (Google Fonts).
- **Exercise media:** looping **pose clips, ideally with transparent backgrounds** (alpha `.webm` / animated `.gif` / Lottie), one per exercise level. The prototype uses striped placeholders labeled `CLIP` / `TRANSPARENT POSE CLIP` — supply real clips.
- **Icons:** nav glyphs are Unicode placeholders (`◱ ▸ ◈ ◐`); swap for the codebase's icon set (line/HUD style).
- No raster brand assets are included.

## Files
- `Skill OS.dc.html` — the full high-fidelity prototype: design-system reference (color, type, spacing, radius, effects, components) plus the three applied screens with the live timer, tab switching, pose toggle, and reduced-motion/glitch demos. Markup + inline styles = visual source of truth; the embedded logic class = behavior source of truth.
