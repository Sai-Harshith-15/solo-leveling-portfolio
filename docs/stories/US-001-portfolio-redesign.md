# US-001: Solo Leveling Themed Portfolio Redesign

**Priority**: P0 | **Estimate**: XL (12–16 stories) | **Depends On**: None (greenfield redesign of existing base)
**Status**: Requirements | **Author**: SDLC Requirements Analyst | **Date**: 2026-07-27

---

## Executive Summary

### What makes this portfolio "cool"

This is not a dark-themed portfolio with cyan accents. It's a Solo Leveling RPG system entry. The current site (`#06060b` void, `#00e5ff` cyan, monospace labels) reads as "another developer template." The redesign transforms it into an immersive experience where the visitor feels they've logged into the **Player System** from the manhwa — a menu-driven RPG interface that presents Sai Harshith Vanga as an S-Rank Hunter whose "stats" are his real engineering capabilities.

**The emotional target**: Visitor lands on a loading screen → "Player: Sai Harshith Vanga — Rank: S — Loading..." → They enter a dungeon-like interface where every section is a "gate" they unlock by scrolling → Stats appear in System Windows → Shadow energy particles orbit the user's portrait → A purple divine beam descends on the Resume CTA → The word "Arise" animates as a command prompt → Korean geometric UI borders frame every card → A custom cursor leaves an energy trail → Ambient dungeon sounds hum beneath toggleable audio.

**Differentiation from 10,000 dark portfolios**: System Windows (floating RPG stat overlays), dungeon gate section transitions, the "Arise" command motif, shadow particle VFX, and the purple+cyan dual color palette that directly references Solo Leveling's visual identity (the System's blue UI + the Shadow Monarch's purple aura).

### Current state vs target

| Aspect | Current (v1) | Target (v2) |
|---|---|---|
| Color palette | Void + cyan only | Void + cyan (System) + purple (Shadow Monarch) |
| Hero | Image + text + stats | Image w/ shadow particles, purple beam on CTA, System Window stat overlay |
| Animations | GSAP fade-in | GSAP cinematic sequences (scale, mask, parallax, split-text) |
| 3D | 300 basic particles | Floating runes, shadow wisps, dungeon gate portal mesh |
| Transitions | None (static scroll) | Dungeon gate warp between sections |
| Cursor | OS default | Custom cursor with energy trail |
| Sound | None | Ambient dungeon + UI SFX, toggleable |
| Brand motif | Generic dark | S-Rank Hunter badge, System Windows, Korean geometric UI |
| Loading | None | "Player Loading..." screen with progress bar |
| Resume CTA | Clipped corner button | Purple divine beam from above landing on button |

---

## User Stories

### US-001-01: Loading Screen — Player System Entry

**Priority**: P1 | **Estimate**: M | **Depends On**: None

**As a** first-time visitor, **I want** to see a loading screen that feels like entering an RPG system, **so that** I immediately understand this is not a normal portfolio.

#### Acceptance Criteria
1. **GIVEN** the page first loads **WHEN** assets are being fetched **THEN** a full-screen overlay displays "SYSTEM INITIALIZING..." with a geometric loading bar styled as a System Window (cyan borders, dark translucent background, Korean-inspired corner notches)
2. **GIVEN** the loading screen is visible **WHEN** loading completes **THEN** the overlay fades out with a "crack" effect (glass-shatter dissolve via GSAP, not a plain fade) and reveals the hero section
3. **GIVEN** the loading screen **WHEN** displayed **THEN** it shows "Player: Sai Harshith Vanga | Rank: S | Class: Full Stack AI Developer" in a System Window style (monospace font, cyan glow, geometric border)
4. **GIVEN** the loading screen **WHEN** it finishes **THEN** the total visible time is 1.5–3 seconds (configurable minimum, respects actual asset load time)
5. **GIVEN** a returning visitor (cached assets) **WHEN** the page loads **THEN** the loading screen plays for exactly 1.5 seconds minimum (for brand impact), then dissolves

#### Dependencies
- US-001-12 (Sound — loading chime plays on completion)

---

### US-001-02: Hero Section — Shadow Monarch Awakening

**Priority**: P0 | **Estimate**: L | **Depends On**: US-001-01

**As a** visitor, **I want** the hero section to feel like a character awakening scene from Solo Leveling, **so that** I'm visually stunned within the first 3 seconds.

#### Acceptance Criteria
1. **GIVEN** the hero section is visible **WHEN** it enters viewport **THEN** the user's portrait image (`sai-solo-leveling.jpg`) is surrounded by shadow energy particles (Three.js dark purple/black wisps with additive blending, orbiting the image container asymmetrically)
2. **GIVEN** the "Download Resume" button is visible **WHEN** the section is fully loaded **THEN** a purple divine light beam (CSS gradient + GSAP animated, from top of viewport, narrowing onto the button) pulses gently — not a static glow, a cinematic beam with light rays
3. **GIVEN** the hero section **WHEN** the name "Sai Harshith Vanga" appears **THEN** it animates via split-text GSAP effect (each character emerges from shadow, stacking upward) with a subtle purple-to-cyan gradient on the surname
4. **GIVEN** the hero stats (2+ years, 6+ AI projects, 15+ technologies) **WHEN** displayed **THEN** they render inside a **System Window** component — a floating RPG stat panel with cyan geometric borders, diagonal corner cuts, semi-transparent dark background, and labeled as "PLAYER STATS" with a small system icon
5. **GIVEN** the hero section **WHEN** the user's title "Full Stack AI Developer" renders **THEN** it appears as a "CLASS" designation in monospace, preceded by a blinking cursor effect `>` (like a terminal prompt)
6. **GIVEN** the hero image **WHEN** rendered **THEN** it has a Korean-inspired geometric border frame (angular notches at corners, not a plain rectangle) with a subtle purple inner glow that pulses every 4 seconds

#### Dependencies
- US-001-03 (System Window component)
- US-001-10 (Three.js shadow particle system)
- US-001-12 (Sound — awakening SFX on hero entrance)

---

### US-001-03: System Window Component (RPG Stat Overlay)

**Priority**: P0 | **Estimate**: M | **Depends On**: None

**As a** developer, **I want** a reusable `<SystemWindow>` component for displaying RPG-style information panels, **so that** the portfolio consistently feels like interacting with the Solo Leveling System.

#### Acceptance Criteria
1. **GIVEN** a `<SystemWindow>` with `title="PLAYER STATS"` and children content **WHEN** rendered **THEN** it displays a floating panel with: cyan (#00d4ff) geometric borders using CSS `clip-path` with corner notches (8-corner Korean UI style), dark translucent background (`rgba(6,6,11,0.85)`), a header bar with title in monospace font, and an animated border glow that pulses every 3 seconds
2. **GIVEN** a `<SystemWindow>` **WHEN** it enters the viewport **THEN** it animates in with a "deploy" effect — quick scale from 0.8→1.0 with a slight bounce, opacity from 0, using GSAP, triggered by ScrollTrigger
3. **GIVEN** a `<SystemWindow variant="alert">` **WHEN** rendered **THEN** it uses an amber/orange border (#ff8c42) instead of cyan, for warning/critical system messages (e.g., contact form validation)
4. **GIVEN** a `<SystemWindow variant="quest">` **WHEN** rendered **THEN** it uses a purple border (#7c3aed) for quest/mission-style prompts
5. **GIVEN** a `<SystemWindow>` **WHEN** on mobile (<768px) **THEN** inner padding reduces, border corners simplify to 4-corner notches instead of 8, clip-path adjusts for performance

#### Dependencies
- Tailwind config must include purple (#7c3aed, #a855f7) as `shadow` and `shadow-glow` colors

---

### US-001-04: S-Rank Hunter Badge + Rank Display

**Priority**: P0 | **Estimate**: S | **Depends On**: US-001-03

**As a** visitor, **I want** to see an S-Rank Hunter designation on the portfolio, **so that** the Solo Leveling theme is reinforced and Sai's expertise is framed as elite-tier.

#### Acceptance Criteria
1. **GIVEN** the Navbar or Hero **WHEN** rendered **THEN** an S-Rank badge is visible — a hexagonal or diamond-shaped icon with "S" in bold, gold/amber glow, styled as an RPG rank emblem
2. **GIVEN** the S-Rank badge **WHEN** hovered **THEN** it pulses with a gold glow animation (GSAP scale 1.0→1.05, box-shadow expand)
3. **GIVEN** the badge renders **WHEN** on the Navbar **THEN** it appears next to the "SH" logo as a small 24×24 icon; on Hero it appears as a 48×48 badge near the name
4. **GIVEN** the badge **WHEN** clicked/tapped **THEN** a tooltip or small System Window expands showing "S-Rank Hunter — Elite class. Cleared 6+ high-rank dungeons (production projects)."

#### Dependencies
- US-001-03 (System Window for the tooltip)

---

### US-001-05: "Arise" Command Text Animation

**Priority**: P0 | **Estimate**: M | **Depends On**: None

**As a** visitor scrolling through the portfolio, **I want** to see the iconic "Arise" (일어나라) command from Solo Leveling appear at key moments, **so that** the narrative of "awakening power" is woven through the experience.

#### Acceptance Criteria
1. **GIVEN** the visitor scrolls past the Hero into the Skills section **WHEN** the transition triggers **THEN** the word "ARISE" (all caps, large serif/display font, purple glow) animates across the screen as a full-viewport overlay text — GSAP scale from 0.3→1.2, opacity 0→1→0, total duration 1.2 seconds, with a purple particle burst (Three.js effect)
2. **GIVEN** the "ARISE" animation triggers **WHEN** it plays **THEN** it does NOT block scroll interaction — the underlying content scrolls normally, the overlay is visual-only
3. **GIVEN** the "ARISE" animation **WHEN** finished **THEN** it does not replay on scroll-back (uses ScrollTrigger `once: true`)
4. **GIVEN** the Korean subtitle option is enabled (config flag) **WHEN** "ARISE" appears **THEN** "일어나라" renders below it in smaller text with the same purple glow
5. **GIVEN** the visitor reaches the bottom of the page (Contact section) **WHEN** they scroll into it **THEN** a second, subtle "ARISE" echo animation plays at 30% opacity, smaller scale, as a bookend

#### NFRs
- Must not cause layout shift (use `position: fixed` overlay)
- GSAP animation must run at 60fps; disable particles on low-power devices

---

### US-001-06: Dungeon Gate / Portal Section Transitions

**Priority**: P1 | **Estimate**: L | **Depends On**: US-001-10 (Three.js runes)

**As a** visitor, **I want** section transitions to feel like passing through dungeon gates, **so that** navigating the portfolio feels like progressing through an RPG dungeon.

#### Acceptance Criteria
1. **GIVEN** the visitor scrolls from one section to the next **WHEN** a threshold is crossed (configurable, default 60% of viewport) **THEN** a portal transition effect plays — a Three.js rendered purple/blue vortex ring expands from center, revealing the next section beneath, duration 0.8 seconds
2. **GIVEN** the portal transition **WHEN** it triggers **THEN** the outgoing section content fades with a "shatter" or "dissolve into particles" effect (small geometric shards fly outward, referencing shadow extraction), not a plain crossfade
3. **GIVEN** the portal transition **WHEN** on mobile **THEN** it degrades gracefully to a simple crossfade with a purple border flash (no Three.js vortex — too expensive for mobile GPU)
4. **GIVEN** the Navbar **WHEN** a nav link is clicked **THEN** the page scrolls to the target section AND triggers the portal transition at the target section boundary
5. **GIVEN** a portal transition **WHEN** playing **THEN** scroll is temporarily locked (max 0.5s) to prevent jank; after transition, scroll resumes normally

#### Dependencies
- US-001-10 (Three.js infrastructure for portal mesh)
- US-001-08 (Custom cursor should be hidden during transition)

#### NFRs
- Portal mesh must not exceed 5K triangles (performance budget)
- Transition must complete in <1s on desktop, <1.5s on mobile
- Must work with ScrollTrigger `scrub` values — not tied to exact pixel positions

---

### US-001-07: Korean-Inspired Geometric UI Borders

**Priority**: P0 | **Estimate**: M | **Depends On**: Tailwind config update

**As a** designer, **I want** all card and section borders to use Korean-inspired geometric patterns (angular notches, diagonal cuts, double-lines), **so that** the UI feels authentically Solo Leveling rather than generic sci-fi.

#### Acceptance Criteria
1. **GIVEN** any `.surface`, `.card`, or section container **WHEN** rendered **THEN** it uses a CSS `clip-path` or border-image that produces the "System UI border" pattern: main rectangle with 8 angular notches (one at each corner + one mid-edge on top/bottom), inspired by Korean palace architecture angles and Solo Leveling's System Window frames
2. **GIVEN** the geometric border **WHEN** on cards that hover **THEN** the border color transitions from `void-border` (#1c1c2e) to `cyan` (#00e5ff) on hover with a 0.3s ease
3. **GIVEN** the geometric border **WHEN** on the primary CTA buttons **THEN** the current `clip-path: polygon(...)` is extended to a more complex 12-point polygon with inner corner cuts
4. **GIVEN** section dividers (currently `.divider` gradient line) **WHEN** rendered **THEN** they are replaced with a Korean geometric divider: a thin line with a diamond or hexagonal center ornament, cyan-to-transparent gradient
5. **GIVEN** the geometric borders **WHEN** on mobile **THEN** corners simplify to 4-notch (not 8) for cleaner rendering at small sizes

#### Dependencies
- Tailwind config: add `clip-path` utilities or use inline styles / CSS custom properties
- Create a `koreanBorders.ts` utility for generating clip-path strings from parameters (width, height, notchDepth)

#### NFRs
- All borders must use CSS `clip-path` (not SVG or canvas) for GPU-accelerated rendering
- Must not cause repaint on hover — use `will-change: clip-path` or `transform` for transitions

---

### US-001-08: Custom Cursor with Energy Trail

**Priority**: P1 | **Estimate**: M | **Depends On**: None

**As a** visitor, **I want** a custom cursor that leaves a purple energy trail, **so that** every mouse movement feels like wielding shadow energy.

#### Acceptance Criteria
1. **GIVEN** the page is loaded **WHEN** the mouse moves **THEN** the default OS cursor is hidden (after a 0.5s delay of no-movement) and replaced with a custom cursor: a small cyan diamond/crosshair (16×16px) rendered via a positioned `<div>` following `mousemove`
2. **GIVEN** the custom cursor moves **WHEN** in motion **THEN** it leaves a trail of 8–12 small purple particles (positioned `<div>` elements with CSS animation) that fade out over 0.6 seconds, creating an "energy trail" effect
3. **GIVEN** the custom cursor hovers over an interactive element (link, button, card) **WHEN** detected via `:hover` or `pointer-events` **THEN** the cursor expands to 28×28px, changes color to gold/amber (#ff8c42), and the trail particles increase to 16
4. **GIVEN** the custom cursor **WHEN** on mobile/touch devices **THEN** it is completely disabled (no cursor rendering, no trail) — touch has no cursor concept
5. **GIVEN** the custom cursor **WHEN** leaving the browser viewport **THEN** it fades out; re-entering fades it back in (GSAP opacity tween, 0.3s)

#### NFRs
- Cursor must use `requestAnimationFrame` only, throttled to 60fps
- Trail particles must be capped at 12 to avoid DOM bloat
- Must not interfere with text selection or clicking — use `pointer-events: none` on cursor elements

---

### US-001-09: GSAP Scroll-Triggered Cinematic Sequences

**Priority**: P0 | **Estimate**: L | **Depends On**: US-001-06

**As a** visitor scrolling, **I want** each section to animate in with cinematic flair (not just fade-in), **so that** the portfolio feels like a directed sequence, not a document.

#### Acceptance Criteria
1. **GIVEN** each section (Skills, Experience, Projects, About, Contact) **WHEN** it enters the viewport **THEN** content animates with distinct cinematic effects based on section type:
   - **Skills**: Cards stagger-fly in from bottom with a "ground pound" impact (GSAP y:80→0 with elastic easing, bounce on landing), each card trailing a brief purple particle burst
   - **Experience**: Timeline items slide in from alternating sides (left item from left, right item from right) with a "lock-on" snap effect (GSAP ease: `power4.out`), accompanied by a thin cyan vertical timeline line that draws itself
   - **Projects**: Bento grid cards scale in from center outward (radial stagger based on distance from center) with a slight 3D rotation (GSAP `rotationY: 15→0`) as they "snap into place"
   - **About**: Text blocks animate via split-text (each word fades up sequentially, 0.03s stagger) while the heading does a typewriter effect (one character at a time)
   - **Contact**: Form fields rise from below with a "system input" effect — each field gets a cyan border glow that scans from left to right after appearing
2. **GIVEN** content is animated **WHEN** scrolling back up **THEN** animations reverse (not just disappear), using ScrollTrigger `toggleActions: 'play reverse play reverse'` where appropriate
3. **GIVEN** a section animation **WHEN** the user scrolls quickly past it **THEN** the animation completes instantly (no waiting for stagger delays) — use `ScrollTrigger` with `fastScrollEnd: true` or equivalent
4. **GIVEN** the animation system **WHEN** on mobile **THEN** all effects reduce complexity: stagger delays halve, no 3D rotations, particle bursts disabled, easing simplified to `power2.out`

#### Dependencies
- US-001-10 (Three.js for particle bursts during animations)
- GSAP ScrollTrigger already registered (existing codebase)

#### NFRs
- All ScrollTrigger instances must be properly killed in cleanup (`ctx.revert()` or `kill()`)
- No more than 8 simultaneous GSAP tweens at any time
- `will-change` must be set/cleared appropriately to avoid memory leaks

---

### US-001-10: Three.js 3D Elements — Floating Runes & Shadow Particles

**Priority**: P1 | **Estimate**: L | **Depends On**: None (enhances existing ParticleBackground)

**As a** visitor, **I want** to see 3D elements that reinforce the Solo Leveling aesthetic (floating runes, shadow wisps, dungeon gate meshes), **so that** the background feels alive and magical, not static.

#### Acceptance Criteria
1. **GIVEN** the page background **WHEN** rendered **THEN** the existing `ParticleBackground` is replaced/enhanced with:
   - **Floating runes**: 20–30 3D geometric glyphs (extruded Korean-inspired symbols or abstract angular shapes rendered as `THREE.Mesh` with `EdgesGeometry` + `LineBasicMaterial` for wireframe look) slowly rotating and drifting across the background
   - **Shadow wisps**: 50–80 small purple/dark particles with additive blending that move in organic curves (Perlin noise or sine-based paths), clustering more densely around the hero image
   - **Dungeon gate mesh**: A single large, semi-transparent geometric ring/portal mesh (low opacity) that sits at the bottom of the viewport, slowly rotating, as a persistent background element
2. **GIVEN** the Three.js scene **WHEN** the user scrolls **THEN** the camera subtly shifts (parallax: camera.position.y tied to scroll position, clamped ±0.5 units) creating depth
3. **GIVEN** the dungeon gate mesh **WHEN** a section transition triggers (US-001-06) **THEN** the gate mesh expands, glows brighter, and becomes the transition portal, then returns to background state
4. **GIVEN** the Three.js scene **WHEN** on mobile **THEN** only the shadow wisps render (no runes, no gate mesh), particle count reduced to 30, no post-processing
5. **GIVEN** the scene **WHEN** the browser tab is hidden (`visibilitychange`) **THEN** the render loop pauses to save resources

#### Dependencies
- Three.js 0.170 already in dependencies
- `@types/three` already in devDependencies

#### NFRs
- Total Three.js scene budget: 15K triangles max, 2 draw calls max
- Must use `requestAnimationFrame` with delta-time for frame-rate independent animation
- Renderer must use `powerPreference: 'high-performance'` with `antialias: false` (performance)
- Memory: dispose all geometries, materials, textures on unmount (already done in current code)

---

### US-001-11: Sound Design Toggle — Ambient + UI SFX

**Priority**: P2 | **Estimate**: M | **Depends On**: None (standalone)

**As a** visitor, **I want** optional immersive sound design (ambient dungeon hum, UI click SFX), **so that** the atmosphere is complete for those who want it, but never forced.

#### Acceptance Criteria
1. **GIVEN** the page loads **WHEN** initially rendered **THEN** sound is OFF by default (no autoplay — respect browser autoplay policies). A small speaker/mute icon appears in the bottom-right corner (fixed position) styled as a System UI button
2. **GIVEN** the sound toggle is OFF **WHEN** clicked **THEN** it turns ON: icon changes to speaker-with-waves, a subtle "system enabled" chime plays (0.3s, rising tone), and ambient audio begins at 20% volume
3. **GIVEN** sound is ON **WHEN** the user interacts **THEN** the following SFX play:
   - Button hover: subtle "tick" (like a system menu navigation sound, 0.1s)
   - Button click: "confirm" sound (deeper click, 0.15s)
   - Section transition (dungeon gate): "whoosh" portal sound (0.8s)
   - "Arise" animation trigger: dramatic low rumble + chime (1.2s)
   - Form submission: "quest complete" fanfare (1s)
4. **GIVEN** ambient sound is ON **WHEN** running **THEN** it loops a low dungeon ambiance track (deep bass hum, occasional distant echo) at 15-20% volume — must be an original or royalty-free track
5. **GIVEN** sound state **WHEN** changed **THEN** it persists in `localStorage` so returning visitors keep their preference
6. **GIVEN** the sound toggle **WHEN** on mobile **THEN** it uses the Web Audio API with proper unlocking (must wait for first user gesture before playing any sound)

#### Dependencies
- Audio assets must be sourced/created (royalty-free or original)
- Web Audio API or Howler.js for audio management
- SFX files: `tick.mp3`, `confirm.mp3`, `portal.mp3`, `arise.mp3`, `complete.mp3`
- Ambient loop: `dungeon-ambient.mp3` (30-60s seamless loop)

#### NFRs
- Total audio payload must be <500KB (use low-bitrate MP3, 64kbps mono)
- Audio must lazy-load (fetch on first toggle ON, not on page load)
- Must not block main thread — decode audio in Web Worker or off-main-thread

---

### US-001-12: Purple Light Beam Component

**Priority**: P0 | **Estimate**: S | **Depends On**: None

**As a** visitor, **I want** to see a dramatic purple light beam descending onto the primary CTA (Download Resume), **so that** the button feels divinely important — like a quest item.

#### Acceptance Criteria
1. **GIVEN** the "Download Resume" button is visible **WHEN** the hero section is loaded **THEN** a purple light beam renders above it — a CSS conical/linear gradient mimicking a spotlight beam from top of viewport narrowing to the button, with animated "dust motes" (small CSS dots floating in the beam)
2. **GIVEN** the purple beam **WHEN** animated **THEN** it pulses in intensity (opacity 0.3↔0.6) on a 4-second cycle, with the bright phase corresponding to a subtle scale-up of the button (GSAP scale 1.0→1.03)
3. **GIVEN** the purple beam **WHEN** the user hovers over the button **THEN** the beam intensifies (opacity 0.8) and the dust motes accelerate upward (like energy converging)
4. **GIVEN** the beam component **WHEN** not hovering **THEN** it returns to idle pulse animation
5. **GIVEN** the beam **WHEN** on mobile **THEN** it renders as a simpler gradient glow behind the button (no dust motes, no animated pulse — static glow for performance)

#### NFRs
- Beam must use CSS only (gradients + transforms) — no canvas/WebGL for this element
- Animation must use `transform` and `opacity` only (compositor-only properties, no layout triggers)

---

### US-001-13: Physical Layout / Section Order Rethink

**Priority**: P1 | **Estimate**: S | **Depends On**: None

**As a** visitor, **I want** the section order to feel like RPG progression (character → stats → quests → backstory → party-up), **so that** the portfolio tells a narrative arc, not just lists information.

#### Acceptance Criteria
1. **GIVEN** the page structure **WHEN** rendered **THEN** section order follows the "Hunter's Journey" narrative:
   1. **Hero** (Character Awakening — who you are)
   2. **System Window / Stats** (Skills — your power level, framed as RPG stats with proficiency bars)
   3. **Dungeon Clears** (Projects — quests you've completed, framed as dungeon raids)
   4. **Hunter Rank History** (Experience — your career progression, framed as rank advancement)
   5. **Hunter Profile** (About — personal backstory, framed as character lore)
   6. **Party Invite** (Contact — call to action, framed as "join the party")
2. **GIVEN** the Navbar link labels **WHEN** rendered **THEN** they use RPG terminology: "Stats" instead of "Skills", "Quests" instead of "Projects", "Rank" instead of "Experience", "Profile" instead of "About", "Party" instead of "Contact"
3. **GIVEN** each section **WHEN** it has a heading **THEN** the heading includes both the RPG name and the real name: e.g., `[ STATS ] / Technical Range`, `[ QUESTS ] / Selected Work`, creating a dual-read system

#### Dependencies
- All other stories — this is a restructuring decision that affects every component

---

### US-001-14: Mobile Responsive + Progressive Enhancement

**Priority**: P0 | **Estimate**: M | **Depends On**: All (affects every story)

**As a** mobile visitor, **I want** the Solo Leveling experience to adapt gracefully to my device, **so that** I still get the vibe without performance or layout issues.

#### Acceptance Criteria
1. **GIVEN** the viewport is <768px **WHEN** any page section renders **THEN**: Three.js reduces to shadow wisps only (per US-001-10), cursor disabled (per US-001-08), portal transitions become crossfades (per US-001-06), animations simplify (per US-001-09), geometric borders simplify to 4-notch (per US-001-07)
2. **GIVEN** the viewport is <768px **WHEN** the Hero renders **THEN** the image moves above the text (single column), shadow particles reduce to 20, purple beam becomes static glow, System Window stats stack vertically
3. **GIVEN** the viewport is <768px **WHEN** the Projects bento grid renders **THEN** all cards become single-column, equal height, no size variants
4. **GIVEN** the viewport is <768px **WHEN** the Navbar renders **THEN** links collapse into a hamburger menu styled as a System UI menu panel (dark overlay with cyan borders)
5. **GIVEN** any device **WHEN** JavaScript is disabled **THEN** the page renders as a static dark portfolio with all content visible (no blank screen) — progressive enhancement baseline

#### NFRs
- First Contentful Paint (FCP) < 1.5s on 3G
- Largest Contentful Paint (LCP) < 2.5s on 3G
- No layout shift (CLS = 0)
- Touch targets minimum 44×44px

---

## Non-Functional Requirements

### Performance (NFR-P)

| ID | Requirement | Target | Measurement |
|---|---|---|---|
| P1 | Frame rate during scroll/animations | 60fps sustained | Chrome DevTools FPS meter; no frames >16.6ms |
| P2 | First Contentful Paint | <1.5s (3G) | Lighthouse mobile audit |
| P3 | Largest Contentful Paint | <2.5s (3G) | Lighthouse mobile audit |
| P4 | Cumulative Layout Shift | 0 | Lighthouse |
| P5 | Total bundle size (gzipped) | <200KB JS, <50KB CSS | Vite build output |
| P6 | Three.js scene triangle budget | <15K triangles | Renderer.info.render.triangles |
| P7 | Simultaneous GSAP tweens | ≤8 at any time | Runtime assertion in dev mode |
| P8 | Audio payload (lazy-loaded) | <500KB total | File size check |
| P9 | Time to Interactive | <3s (3G) | Lighthouse |

### Accessibility (NFR-A)

| ID | Requirement |
|---|---|
| A1 | All interactive elements must be keyboard-focusable with visible focus rings (not removed — styled as cyan glow) |
| A2 | `prefers-reduced-motion`: disable all GSAP animations, Three.js particles, and custom cursor. Page becomes static dark portfolio |
| A3 | All images must have descriptive `alt` text |
| A4 | Color contrast: text must meet WCAG AA (4.5:1 for body, 3:1 for large text) — current ice-on-void (#e0f0ff on #06060b) passes; ice-muted (#7080a0) may not — verify |
| A5 | Sound toggle must be clearly labeled, default OFF, no autoplay |
| A6 | Custom cursor must not prevent text selection or native browser interactions |
| A7 | Form inputs must have visible labels (not placeholder-only) — use floating labels or sr-only labels |

### Browser Support (NFR-B)

| ID | Requirement |
|---|---|
| B1 | Chrome 90+, Firefox 90+, Safari 15+, Edge 90+ |
| B2 | Mobile Safari iOS 15+, Chrome Android 90+ |
| B3 | WebGL 1.0 required for Three.js; fallback to CSS-only background if unavailable |

### Code Quality (NFR-C)

| ID | Requirement |
|---|---|
| C1 | TypeScript strict mode — no `any` without explicit justification comment |
| C2 | All components must have cleanup in `useEffect` returns (no memory leaks from GSAP/Three.js) |
| C3 | No inline styles exceeding 3 properties — use Tailwind classes or extracted CSS |
| C4 | Three.js scene initialization must be wrapped in a custom hook `useThreeScene()` for reusability |
| C5 | Audio management must be wrapped in a custom hook `useGameAudio()` with mute/unmute/play |

---

## Visual Design System Specification

### Color Palette (Extended)

```
/* Existing (keep) */
void:       #06060b  (deepest background)
void-surface: #0c0c14 (card backgrounds)
void-card:  #11111c  (elevated cards)
void-border: #1c1c2e (borders, dividers)
cyan:       #00d4ff  (System UI — primary accent)
cyan-dim:   #0088aa  (muted cyan)
ice:        #e0f0ff  (primary text)
ice-muted:  #7080a0  (secondary text)
ice-faint:  #3a3a55  (tertiary text)
amber:      #ff8c42  (warnings, S-Rank gold)

/* NEW — Solo Leveling purple spectrum */
shadow:        #7c3aed  (Shadow Monarch purple — primary purple)
shadow-light:  #a855f7  (light purple — glows, highlights)
shadow-dark:   #4c1d95  (dark purple — deep shadows)
shadow-glow:   rgba(124,58,237,0.3)  (purple glow utility)
shadow-beam:   rgba(124,58,237,0.15) (purple beam transparency)

/* NEW — System UI colors */
system-bg:     rgba(6,6,11,0.85)  (translucent panel background)
system-border: #00d4ff           (panel borders)
system-text:   #00d4ff           (system messages)
alert-border:  #ff8c42           (warning system panels)
```

### Typography

```
Display (headings, system UI): 'JetBrains Mono', monospace — existing
Body (paragraphs): 'Inter', sans-serif — existing
NEW — Korean subtitle font: 'Noto Serif KR' or system serif fallback (for "일어나라" only)
NEW — System command font: 'JetBrains Mono' at 600 weight for > PROMPT text
```

### Key Component Specs

#### SystemWindow
- Background: `system-bg` with `backdrop-filter: blur(12px)`
- Border: 1.5px solid `cyan` with notch clip-path
- Corner notches: 8px insets at each corner, 4px at mid-edge
- Header: monospace 11px, tracking 0.15em, cyan, uppercase
- Glow: `box-shadow: 0 0 20px rgba(0,212,255,0.15)` pulsing
- Animation: enter = scale(0.85,0.85) → scale(1,1), 0.4s, ease `back.out(1.5)`

#### Dungeon Gate Transition
- Three.js torus geometry, major radius 3, minor radius 0.15
- Material: `MeshBasicMaterial` with purple (#7c3aed), transparent, opacity 0.6
- Scale animation: 0.1 → 3.0 over 0.8s, then reverse
- Additional: 20 small particle sprites orbiting the torus during transition

#### Purple Light Beam
- CSS: `background: linear-gradient(180deg, transparent 0%, rgba(124,58,237,0.4) 40%, rgba(124,58,237,0.7) 70%, rgba(124,58,237,0.2) 100%)`
- Shape: narrow at bottom (button width), wide at top (viewport width × 0.3)
- Animated: opacity pulse via CSS animation, `@keyframes beamPulse`

---

## Outstanding Questions

These require user clarification before architecture/implementation can proceed.

### Q1: Content Authenticity vs. Theatrics
The current copy ("2+ years building", "6+ AI projects shipped") is authentic and grounded. The RPG framing could oversell. **Should the RPG stats map 1:1 to real stats, or can they be gamified**? Example: "STR: Backend (FastAPI, Django) | AGI: AI Agents (CrewAI, LangChain) | DEX: Frontend (React, Flutter)"

### Q2: Sound Design Depth
The spec proposes ambient + UI SFX. **How important is sound?** Options:
- **A)** Full: Ambient loop + 5 SFX types + volume control (as spec'd)
- **B)** Minimal: UI SFX only (click, transition), no ambient
- **C)** Skip: No sound design (removes dependency, faster delivery)

### Q3: "Arise" Korean Text
Should "일어나라" appear alongside "ARISE"? **Is the user comfortable with Korean text on their portfolio given the target audience** (likely English-speaking recruiters/hiring managers)?

### Q4: Mobile Experience Priority
The spec degrades effects on mobile. **How important is the mobile experience vs. desktop showcase?** Most portfolio viewers are on desktop, but some recruiters browse on mobile. Should we: (A) Optimize equally, (B) Desktop-first with acceptable mobile fallback, (C) Desktop-only with a mobile "lite" version?

### Q5: Resume Download
Current resume is at `/resume.pdf`. **Is this file ready and up-to-date?** The purple beam effect centers on it — we should verify the file exists and has current content.

### Q6: Portfolio Image
The current image `sai-solo-leveling.jpg` at 1024×1536 is used with `contrast(1.1) brightness(0.9)`. **Should the image be pre-processed with shadow effects baked in, or should all effects be runtime CSS/Three.js?** Baked effects are more reliable; runtime effects are more dynamic.

### Q7: Loading Screen Skip
After first visit, the loading screen plays for 1.5s minimum. **Should there be a "Skip" button for returning visitors**, or is the short 1.5s acceptable as brand reinforcement every time?

### Q8: Existing GSAP Animations
The current code uses GSAP ScrollTrigger with `toggleActions: 'play none none reverse'` on most sections. **Should existing animations be completely replaced or enhanced in-place?** Full replacement allows cleaner cinematic sequences; enhancement preserves work already done.

### Q9: Browser History / Deep Linking
Section transitions are portal-based. **Should each "dungeon gate" be reflected in the URL hash** (e.g., `#stats`, `#quests`) for deep linking, or is this purely a visual/scroll effect?

---

## Scope

### In Scope
- All 12 cool elements listed in the task brief
- 13 user stories (US-001-01 through US-001-13) plus mobile (US-001-14) and the SystemWindow component (US-001-03)
- New Tailwind color tokens (purple spectrum)
- Reusable components: `SystemWindow`, `PurpleBeam`, `CustomCursor`, `DungeonGate`, `AriseOverlay`, `RankBadge`
- Custom React hooks: `useThreeScene`, `useGameAudio`, `useCustomCursor`, `useLoadingScreen`
- Korean geometric border CSS utility
- Loading screen with System UI aesthetic
- Sound toggle with localStorage persistence
- `prefers-reduced-motion` media query support
- Progressive enhancement: works without JavaScript

### Out of Scope
- Backend/API changes (static portfolio site)
- Database or CMS integration
- Blog or dynamic content sections
- i18n/l10n beyond the Korean "Arise" subtitle
- Analytics integration
- SEO meta tags overhaul (existing meta is acceptable)
- Actual resume content update (file exists at `/resume.pdf`, content is user's responsibility)
- Automated testing suite (E2E, unit tests) — but manual QA checklist will be produced
- CI/CD pipeline changes (existing Vite build works)
- Dark/light mode toggle (portfolio is inherently dark-themed)

---

## Assumptions

| ID | Assumption |
|---|---|
| ASM-001 | User's image (`sai-solo-leveling.jpg`) is a high-quality portrait suitable for the shadow particle treatment. No reshoot needed. |
| ASM-002 | `resume.pdf` exists at `/public/resume.pdf` and is up-to-date. |
| ASM-003 | Target audience views primarily on desktop (Chrome/Edge/Firefox) with WebGL support. |
| ASM-004 | Sound assets will be sourced from royalty-free libraries (e.g., Pixabay, Freesound) — no custom audio production budget. |
| ASM-005 | The existing Tailwind v3 + Vite + React 19 toolchain is locked. No migration to Tailwind v4 or other major upgrades. |
| ASM-006 | Three.js 0.170 and GSAP 3.12.5 versions are fixed. No breaking changes expected within these versions. |
| ASM-007 | The `ParticleBackground` component can be completely rewritten — no need to preserve current implementation. |
| ASM-008 | GSAP ScrollTrigger plugin is already registered in the codebase and works correctly (verified by existing Skills/Experience/Projects components). |
| ASM-009 | Custom cursor and Three.js effects may be skipped by users with `prefers-reduced-motion: reduce` — this is acceptable and intentional. |
| ASM-010 | User does NOT want a music player or playlist — sound is ambient + SFX only, toggleable on/off. |

---

## Dependency Graph

```
US-001-03 (SystemWindow) ─────────────────────┐
                                               ├── US-001-02 (Hero)
US-001-10 (Three.js 3D) ──────────────────────┤
                                               │
US-001-03 (SystemWindow) ─── US-001-04 (Rank Badge)
                                               │
US-001-10 (Three.js 3D) ─── US-001-06 (Portal Transitions)
                                               │
US-001-12 (Purple Beam) ─── US-001-02 (Hero) ──┤
                                               │
US-001-01 (Loading Screen) ─────────────────────┤
                                               │
US-001-07 (Korean Borders) ────────────────────┤
                                               ├── US-001-13 (Section Order)
US-001-05 (Arise Animation) ───────────────────┤
                                               │
US-001-08 (Custom Cursor) ─────────────────────┤
                                               │
US-001-09 (Cinematic GSAP) ────────────────────┤
                                               │
US-001-11 (Sound Design) ──────────────────────┘
                                               │
US-001-14 (Mobile/PE) ─── applies to ALL ──────┘
```

**Build order recommendation** (by the Architect):
1. US-001-03 (SystemWindow component) — foundational UI primitive
2. US-001-07 (Korean borders) — design system foundation
3. US-001-10 (Three.js 3D) — background infrastructure
4. US-001-12 (Purple Beam) — standalone, simple
5. US-001-01 (Loading Screen) — entry experience
6. US-001-02 (Hero) — depends on 03, 10, 12
7. US-001-04 (Rank Badge) — depends on 03
8. US-001-05 (Arise Animation) — depends on 10
9. US-001-09 (Cinematic GSAP) — section-level animations
10. US-001-06 (Portal Transitions) — depends on 10
11. US-001-08 (Custom Cursor) — standalone
12. US-001-11 (Sound Design) — standalone
13. US-001-13 (Section Order) — restructuring
14. US-001-14 (Mobile) — cross-cutting polish

---

## Acceptance Criteria (Portfolio-Level)

These are the go/no-go criteria for the entire redesign:

- [ ] **AC-1**: First-time visitor sees loading screen with "Player: Sai Harshith Vanga | Rank: S" → dissolves into Hero
- [ ] **AC-2**: Hero section has: shadow particles around image, purple beam on Resume button, name with split-text animation, stats in System Window
- [ ] **AC-3**: "ARISE" text animation plays at Hero→Skills transition
- [ ] **AC-4**: Every section has a cinematic entrance animation (not just opacity fade)
- [ ] **AC-5**: Section transitions between major sections show dungeon gate portal effect (desktop)
- [ ] **AC-6**: S-Rank badge visible in Navbar and Hero
- [ ] **AC-7**: All cards/sections use Korean geometric borders
- [ ] **AC-8**: Custom cursor with energy trail works on desktop, disabled on mobile
- [ ] **AC-9**: Three.js scene shows floating runes + shadow wisps in background
- [ ] **AC-10**: Sound toggle in bottom-right corner; default OFF; all SFX play when ON
- [ ] **AC-11**: Navbar uses RPG labels: Stats, Quests, Rank, Profile, Party
- [ ] **AC-12**: Mobile: all effects degrade gracefully, no layout issues, touch-friendly
- [ ] **AC-13**: `prefers-reduced-motion`: all animations disabled, page is static but styled
- [ ] **AC-14**: 60fps sustained during scroll; no jank
- [ ] **AC-15**: No console errors; no memory leaks (GSAP/Three.js cleanup verified)
- [ ] **AC-16**: All text meets WCAG AA contrast; keyboard navigation works

---

*Document version: 1.0 | Ready for Architecture handoff → next: `sdlc-software-architect`*
