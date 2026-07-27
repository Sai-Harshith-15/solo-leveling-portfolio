# ADR-002: Animation Strategy

**Status**: Proposed  
**Date**: 2026-07-27  
**Author**: SDLC Software Architect  
**Deciders**: Sai Harshith Vanga  

---

## Context

The Solo Leveling redesign requires cinematic animation sequences that transform scrolling into a directed RPG experience. This is not a "fade-in on scroll" site — it is a timed narrative with 7 distinct animation phases. The animation system must deliver (a) the immersive Solo Leveling feel, (b) 60fps sustained, (c) proper cleanup, and (d) graceful degradation on mobile and `prefers-reduced-motion`.

### Technology Stack (Locked)

| Tool | Version | Role |
|---|---|---|
| GSAP | 3.12.5 | ScrollTrigger, timeline orchestration, split-text, elastic easing |
| ScrollTrigger | (GSAP plugin) | Scroll-linked animations, pinning, scrubbing |
| Motion (framer-motion) | 12.42.2 | UI micro-interactions only (hover, focus, layout transitions) |
| Three.js | 0.170 | 3D particle effects, portal mesh |
| CSS animations | Native | Purple beam pulse, border glow, cursor trail fade |

### Golden Rule

> GSAP + Motion must NEVER animate the same DOM element. GSAP owns scroll-linked animations and timeline sequences. Motion owns UI state transitions (hover, focus, layout reorder). They operate on disjoint DOM subtrees.

---

## Decision

### 1. Animation Timeline

```
┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 0: PAGE LOAD (t=0 → t=1.5-3.0s)                              │
│                                                                     │
│ LoadingScreen appears immediately.                                  │
│ ┌──────────────────────────────────────────────────────┐            │
│ │ "SYSTEM INITIALIZING..."                              │            │
│ │ Player: Sai Harshith Vanga | Rank: S                 │            │
│ │ Class: Full Stack AI Developer                        │            │
│ │ [████████████████░░░░] 78%                            │            │
│ └──────────────────────────────────────────────────────┘            │
│                                                                     │
│ GSAP Timeline (on mount):                                           │
│   t=0.0s   Overlay opacity 0→1 (0.3s ease)                         │
│   t=0.3s   Title text y:20→0, opacity 0→1 (0.5s)                  │
│   t=0.5s   Player info stagger (0.15s per line)                    │
│   t=0.8s   Progress bar width 0→100% over remaining load time      │
│                                                                     │
│ Completion trigger: MIN(1.5s elapsed, actual_assets_loaded)         │
│                                                                     │
│ Phase 0→1 TRANSITION: "crack" dissolve                              │
│   t=exit   Overlay shatters via GSAP clip-path mask → 12 shards    │
│            Each shard: scale 1→1.2, opacity 1→0, rotate ±15deg     │
│            Duration: 0.6s, ease: power3.in                           │
│            Sound: loading chime (if audio enabled)                  │
│            → DungeonScene fades in beneath (opacity 0→1, 0.8s)      │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 1: HERO AWAKENING (viewport entry, t≈1.5s+)                  │
│                                                                     │
│ Trigger: Hero section in viewport (immediate after loading).        │
│                                                                     │
│ GSAP Timeline (staggered, total ~2.5s):                             │
│   t=0.0s   DungeonScene shadow wisps intensify near hero image      │
│            (Three.js: particle density +30%, speed ×1.5)            │
│   t=0.2s   Hero name split-text: each character                      │
│            emerge from shadow (y:15→0, opacity 0→1,                  │
│            stagger 0.04s per char, duration 0.5s/char,               │
│            ease: power4.out)                                         │
│   t=0.6s   "> Full Stack AI Developer" typewriter:                   │
│            characters appear one at a time at 50ms/char               │
│            with blinking cursor `_` that disappears on complete      │
│   t=1.0s   SystemWindow (stats) deploy animation:                    │
│            scale 0.8→1.0, opacity 0→1, duration 0.4s,               │
│            ease: back.out(1.5) — the "bounce deploy"                 │
│   t=1.3s   Hero image frame: purple inner glow pulse begins          │
│            (CSS animation, 4s cycle, opacity 0.3↔0.6)               │
│   t=1.5s   PurpleBeam descends on Resume CTA:                       │
│            beam gradient scales from top (scaleY 0→1, 0.8s),         │
│            dust motes fade in (stagger 0.1s each),                    │
│            then idle pulse begins (4s cycle)                         │
│   t=2.0s   Scroll hint: opacity 0→0.3, pulse animation starts       │
│                                                                     │
│ Sound (if enabled): "awakening" SFX on name split-text start.       │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 2: ARISE — HERO → STATS TRANSITION                             │
│                                                                     │
│ Trigger: ScrollTrigger — when Hero bottom reaches 60% viewport.     │
│                                                                     │
│ GSAP Timeline (overlay, non-blocking):                              │
│   t=0.0s   "ARISE" text: fixed overlay, centered                     │
│            scale 0.3→1.2, opacity 0→1→0                              │
│            font: display serif (Noto Serif KR), purple glow          │
│            Duration: 1.2s total, ease: power3.inOut                  │
│   t=0.1s   Purple particle burst via DungeonScene:                   │
│            200 temporary particles, radial explosion from center,    │
│            fade over 0.8s                                            │
│   t=0.3s   "일어나라" Korean subtitle (if config enabled):           │
│            opacity 0→0.6, scale 0.5→0.8, duration 0.6s               │
│   t=1.0s   Stats section begins cinematic entrance (Phase 3)         │
│                                                                     │
│ Constraints:                                                         │
│   - position: fixed overlay (no layout shift)                       │
│   - pointer-events: none                                            │
│   - ScrollTrigger once: true (never replays)                        │
│   - Korean config flag from env or data/config                      │
│                                                                     │
│ Sound (if enabled): dramatic rumble + chime (1.2s)                   │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 3: STATS SECTION — GROUND POUND                                 │
│                                                                     │
│ Trigger: ScrollTrigger — Stats section enters at start: 'top 70%'.  │
│                                                                     │
│ GSAP (per stat-group card):                                         │
│   y: 80→0, opacity 0→1, duration 0.7s/card                          │
│   ease: elastic.out(1, 0.5) — the "ground pound" impact             │
│   stagger: 0.12s per card                                           │
│   scrollTrigger: { trigger: section, start: 'top 70%',              │
│                    toggleActions: 'play none none reverse' }         │
│                                                                     │
│ Proficiency bars (RPG-style stat meters):                           │
│   Inside each SystemWindow, a horizontal bar fills left→right       │
│   width 0→X% over 0.8s, ease: power3.out                             │
│   delayed by 0.3s after card lands                                  │
│                                                                     │
│ Mobile simplification:                                               │
│   ease: power2.out (no elastic — jarring on small screens)          │
│   stagger: 0.08s                                                    │
│   no particle bursts                                                 │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 4: QUESTS SECTION — RADIAL SNAP                                 │
│                                                                     │
│ Trigger: ScrollTrigger — Quests section enters at start: 'top 75%'. │
│                                                                     │
│ GSAP (per quest card):                                              │
│   Position: cards start at center, expand outward                    │
│   scale: 0.5→1, opacity 0→1, rotationY: 15→0                       │
│   stagger: based on distance from center (radial stagger)           │
│   duration: 0.9s/card, ease: power4.out                             │
│   scrollTrigger: { trigger: section, start: 'top 75%',             │
│                    toggleActions: 'play none none reverse' }         │
│                                                                     │
│ DungeonGate transition BEFORE this section:                         │
│   Trigger: when previous section bottom crosses 40% viewport        │
│   Portal: Three.js torus expands 0.1→3.0 over 0.8s                  │
│   Content: old section dissolves into geometric shards              │
│   Scroll: locked for 0.5s during transition                         │
│                                                                     │
│ Mobile simplification:                                               │
│   No 3D rotation                                                    │
│   Simple crossfade + purple border flash for transition             │
│   stagger: halved                                                   │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 5: RANK SECTION — ALTERNATING SLIDE + LOCK-ON                   │
│                                                                     │
│ Trigger: ScrollTrigger — Rank section enters at start: 'top 70%'.   │
│                                                                     │
│ GSAP (per timeline item):                                           │
│   Odd items: x: -60→0, opacity 0→1, duration 0.8s                   │
│   Even items: x: 60→0, opacity 0→1, duration 0.8s                  │
│   ease: power4.out (the "lock-on snap")                             │
│   stagger: 0.2s between items                                       │
│   scrollTrigger: { trigger: section, start: 'top 70%',             │
│                    toggleActions: 'play none none reverse' }         │
│                                                                     │
│ Timeline line draw:                                                 │
│   A vertical cyan line on the left side draws top→bottom            │
│   via GSAP DrawSVG or height animation                              │
│   scrub: true (linked to scroll)                                    │
│   pin the line container                                            │
│                                                                     │
│ Mobile simplification:                                               │
│   All items slide from bottom (no alternating sides)                │
│   ease: power2.out                                                  │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 6: PROFILE + PARTY + ARISE ECHO                                 │
│                                                                     │
│ PROFILE (About replacement):                                        │
│   Trigger: ScrollTrigger — Profile section at start: 'top 75%'.     │
│   Text blocks: split-text by word                                   │
│     each word fades up (y: 10→0, opacity 0→1)                       │
│     stagger: 0.03s per word, duration 0.5s/word                     │
│   Heading: typewriter effect (50ms/char)                            │
│   scrollTrigger: { once: true }                                     │
│                                                                     │
│ PARTY (Contact replacement):                                        │
│   Trigger: ScrollTrigger — Party section at start: 'top 80%'.       │
│   Form fields: y: 30→0, opacity 0→1, stagger 0.15s                  │
│   Each field: cyan border glow scans left→right after appearing     │
│     (CSS animation: background-position shift on gradient border)   │
│   Submit success: "QUEST COMPLETE" SystemWindow(alert) with         │
│     green-amber border pulse                                        │
│   Sound (if enabled): "quest complete" fanfare (1s)                 │
│                                                                     │
│ ARISE ECHO (bottom of page):                                        │
│   Trigger: Party section enters viewport bottom.                    │
│   "ARISE" at 30% opacity, scale 0.5→0.8, duration 0.8s              │
│   No particle burst — subtle bookend                                │
│   ScrollTrigger: once: true                                         │
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│ PHASE 7: SECTION TRANSITIONS (DUNGEON GATE PORTALS)                   │
│                                                                     │
│ These run BETWEEN phases 2-6, at each major section boundary.       │
│                                                                     │
│ Trigger threshold: outgoing section bottom crosses 40% viewport.    │
│                                                                     │
│ GSAP + Three.js coordination:                                       │
│   1. Scroll lock for 0.5s (body overflow: hidden)                   │
│   2. Outgoing section: dissolve into ~20 geometric shards           │
│      - Each shard: a small polygon (CSS clip-path)                  │
│      - Animates: scale 1→0.5, opacity 1→0, rotate ±20deg           │
│      - duration: 0.5s, stagger: 0.02s                               │
│   3. Portal mesh (Three.js DungeonGate):                            │
│      - Torus geometry expands: scale 0.1→3.0                       │
│      - Opacity: 0→0.6→0                                             │
│      - 20 orbital particle sprites animate                          │
│      - Duration: 0.8s total                                         │
│   4. Incoming section: fades in (opacity 0→1) beneath portal        │
│   5. Custom cursor: hidden during transition                        │
│   6. Scroll: unlocked                                                 │
│                                                                     │
│ Mobile: Simple crossfade (opacity, 0.4s) + purple border flash     │
│   (a 2px purple line flashes at viewport edges, 0.3s)              │
│                                                                     │
│ Nav click trigger: smooth-scroll to section, then portal plays       │
│   at the target boundary.                                           │
│                                                                     │
│ Sound (if enabled): "whoosh" portal sound (0.8s)                    │
└─────────────────────────────────────────────────────────────────────┘
```

### 2. ScrollTrigger Configuration Map

| Section | Start | ToggleActions | Notes |
|---|---|---|---|
| Hero awakening | immediate (on mount) | N/A (timeline, not ScrollTrigger) | GSAP timeline, no scroll dependency |
| Arise overlay | Hero bottom 60% viewport | `play none none none` | `once: true`, does not reverse |
| Stats | `top 70%` | `play none none reverse` | Reverse on scroll-back |
| Quests | `top 75%` | `play none none reverse` | Radial stagger |
| Rank | `top 70%` | `play none none reverse` | Alternating slide + timeline line |
| Profile | `top 75%` | `play none none none` | `once: true` for typewriter |
| Party | `top 80%` | `play none none reverse` | Form field stagger |
| Arise echo | Party bottom 30% viewport | `play none none none` | `once: true`, subtle bookend |
| Portal transitions | Outgoing bottom 40% | `play none none none` | Between sections; `once: true` |
| Dungeon gate mesh | Entire scroll range | N/A (scrub) | Camera Y parallax tied to scroll position |

### 3. Fast-Scroll Handling

Per US-001-09 AC 3 — when the user scrolls quickly past a section, animations complete instantly rather than waiting for stagger delays:

- Each GSAP tween uses `fastScrollEnd: true` (or equivalent: check scroll velocity on trigger, if >threshold, set `duration: 0.001` on all tweens in that trigger group)
- Scroll velocity threshold: >2000px/s triggers instant completion

### 4. State Coordination

```
┌────────────┐     ┌───────────────┐     ┌──────────────┐
│ Scroll     │────►│ ScrollTrigger │────►│ GSAP Tween   │
│ Position   │     │ (threshold)   │     │ (animation)  │
└────────────┘     └───────┬───────┘     └──────┬───────┘
                           │                    │
                           │         ┌──────────▼──────────┐
                           │         │  DungeonScene ref    │
                           └────────►│  (particle burst,    │
                                     │   portal mesh)       │
                                     └─────────────────────┘

┌────────────┐     ┌───────────────┐
│ Sound      │◄────│ GSAP onStart  │
│ Toggle     │     │ callback      │
└────────────┘     └───────────────┘
                    (only fires if useGameAudio.isMuted === false)
```

---

## Consequences

### What Gets Easier

- **Narrative coherence**: The 7-phase timeline maps directly to the "Hunter's Journey" from US-001-13
- **Debugging**: Each phase is a named GSAP timeline — Chrome DevTools GSAP panel can scrub individual timelines
- **Performance**: ScrollTrigger instances are isolated per section; `ctx.revert()` in `useEffect` cleanup kills all tweens for that section on unmount

### What Gets Harder

- **Portal transition timing**: Coordinating GSAP DOM animations with Three.js portal mesh requires a shared state ref between DungeonGate and the triggering ScrollTrigger — tight coupling
- **Scroll lock during transitions**: Temporarily preventing scroll (0.5s) can feel jarring if the user is scrolling rapidly — needs careful UX testing
- **Reverse animations on scroll-back**: `toggleActions: 'play none none reverse'` means all animations must be designed to reverse cleanly — text split effects don't reverse naturally

---

## Alternatives Considered

### A) All animations via CSS `animation-timeline: view()`

**Rejected**: Browser support for scroll-driven animations is still limited (Chrome 115+, no Firefox/Safari support as of 2026). GSAP ScrollTrigger has universal support and the existing codebase already uses it.

### B) All animations via Motion (framer-motion) `whileInView`

**Rejected**: Motion's `whileInView` is excellent for simple enter animations but cannot handle (a) elastic easing, (b) split-text character-level animation, (c) scrub-linked animations (timeline line draw, portal expansion), or (d) scroll-pinning. GSAP is the right tool for cinematic scroll-telling.

### C) Portal transitions on every scroll (not just section boundaries)

**Rejected**: US-001-06 specifies section-level transitions. Continuous portal rendering on every scroll pixel would violate the 5K triangle budget and cause GPU overdraw.

### D) All animations play only once (no reverse on scroll-back)

**Rejected**: US-001-09 AC 2 explicitly requires reverse animations. While more complex to implement, reverse playback creates a polished "real system" feel — as if the System UI is responding to scroll direction.

---

## Implementation Notes

1. **GSAP Context**: Every component with ScrollTrigger must wrap in `gsap.context(() => {...}, ref)` and return `() => ctx.revert()` in the `useEffect` cleanup.
2. **SplitText**: GSAP SplitText is a Club GreenSock plugin. Verify license or use a manual split-text approach (split string into `<span>` elements per character).
3. **Scrub values**: Portal transitions use `scrub: 0.5` (smooth follow, not 1:1 pixel lock). Entrances use no scrub (direct trigger).
4. **Mobile detection**: Use `window.matchMedia('(max-width: 767px)')` listener, not a one-time check, to handle orientation changes and responsive devtools.
5. **No GSAP/Motion overlap**: Audit every component before merging — if a DOM node has both a GSAP tween and a Motion `animate` prop, refactor one out.
