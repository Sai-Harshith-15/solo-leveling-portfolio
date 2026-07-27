# ADR-001: Component Architecture

**Status**: Proposed  
**Date**: 2026-07-27  
**Author**: SDLC Software Architect  
**Deciders**: Sai Harshith Vanga  

---

## Context

The Solo Leveling portfolio redesign (US-001) transforms the existing 9-component dark portfolio into an immersive RPG System experience. This ADR defines the component tree, dependency graph, file structure, and the disposition of every existing file (keep/modify/delete/create).

### Current State

| File | Lines | Purpose |
|---|---|---|
| `src/App.tsx` | 27 | Root layout — renders 9 section components + ParticleBackground |
| `src/main.tsx` | 10 | Entry point — mounts App with StrictMode |
| `src/components/Navbar.tsx` | 57 | Fixed navbar with scroll-hide behavior, 4 links + Resume CTA |
| `src/components/Hero.tsx` | 103 | Hero with image, name, stats, GSAP fade-in |
| `src/components/ParticleBackground.tsx` | 81 | 300 cyan/ice floating particle points via Three.js |
| `src/components/SkillsBento.tsx` | 83 | Skill groups (5 categories) with GSAP stagger |
| `src/components/Experience.tsx` | 89 | 2 role entries, left-period / right-description grid |
| `src/components/Projects.tsx` | 101 | 5 project cards in asymmetric bento grid |
| `src/components/About.tsx` | 72 | Split layout: heading left, paragraphs right |
| `src/components/Contact.tsx` | 76 | Simple form with GSAP trigger |
| `src/components/Footer.tsx` | 17 | Minimal footer with SH logo + year |
| `src/data/portfolio.ts` | 86 | skills[], experience[], projects[] — plain arrays |
| `src/styles/globals.css` | 88 | Tailwind directives + utility classes |
| `tailwind.config.ts` | 19 | Custom colors (void, cyan, ice, amber) |

---

## Decision

### 1. Component Tree (Post-Redesign)

```
<App>
  ├── <LoadingScreen />              [NEW] full-screen System UI overlay
  ├── <SoundToggle />                [NEW] fixed bottom-right toggle
  ├── <CustomCursor />               [NEW] follows mouse, energy trail
  ├── <AriseOverlay />               [NEW] full-viewport text animation
  ├── <DungeonScene />               [MODIFIED — replaces ParticleBackground]
  │   ├── ShadowWisps                [NEW sub-component]
  │   ├── FloatingRunes              [NEW sub-component]
  │   └── DungeonGateMesh            [NEW sub-component]
  ├── <Navbar />                     [MODIFIED]
  │   └── <RankBadge />              [NEW] S-Rank diamond/hex icon
  ├── <main>
  │   ├── <Hero />                   [MODIFIED — major rewrite]
  │   │   ├── <SystemWindow />       [NEW] stat overlay (variant="stats")
  │   │   └── <PurpleBeam />         [NEW] divine light on Resume CTA
  │   ├── <Stats />                  [MODIFIED — was SkillsBento]
  │   │   └── <SystemWindow />       [NEW] per-stat-group framing
  │   ├── <Quests />                 [MODIFIED — was Projects]
  │   │   └── <SystemWindow />       [NEW] quest-card framing (variant="quest")
  │   ├── <Rank />                   [MODIFIED — was Experience]
  │   │   └── <SystemWindow />       [NEW] rank-evolution framing
  │   ├── <Profile />                [MODIFIED — was About]
  │   │   └── <SystemWindow />       [NEW] character-lore framing
  │   ├── <Party />                  [MODIFIED — was Contact]
  │   │   └── <SystemWindow />       [NEW] variant="alert" for validation
  │   └── <DungeonGate />            [NEW] portal transition between sections
  └── <Footer />                     [MODIFIED — RPG-themed links]
```

### 2. Dependency Graph

```
                    ┌──────────────────────────┐
                    │     @/hooks/useThreeScene │  (Three.js lifecycle)
                    └──────────┬───────────────┘
                               │
            ┌──────────────────┼──────────────────┐
            ▼                  ▼                  ▼
    ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐
    │ DungeonScene │  │ DungeonGate  │  │ ShadowWisps /    │
    │ (background) │  │ (transitions)│  │ FloatingRunes    │
    └──────────────┘  └──────────────┘  └──────────────────┘
            │
            ▼
    ┌──────────────┐
    │  AriseOverlay│  (particle burst via DungeonScene ref)
    └──────────────┘

    ┌──────────────────────────────────────────────────────┐
    │                   @/hooks/useGameAudio               │  (Web Audio API)
    └──────────┬───────────────────────────────────────────┘
               │
    ┌──────────┼──────────┬──────────────┬──────────────┐
    ▼          ▼          ▼              ▼              ▼
 LoadingScreen  SoundToggle  AriseOverlay  DungeonGate  Hero
 (chime)    (click SFX)  (rumble)      (whoosh)     (awakening)

    ┌──────────────────────────────────────────────────────┐
    │                @/hooks/useCustomCursor                │
    └──────────────────────┬───────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │ CustomCursor│
                    └─────────────┘

    ┌──────────────────────────────────────────────────────┐
    │                 @/utils/koreanBorders                 │  (clip-path)
    └──────────┬───────────────────────────────────────────┘
               │
    ┌──────────┼──────────┬──────────────┬──────────────┐
    ▼          ▼          ▼              ▼              ▼
 SystemWindow PurpleBeam  RankBadge     Hero-frame    Card borders
    │
    └──► used by: Stats, Quests, Rank, Profile, Party, Navbar (menu panel)

    ┌──────────────────────────────────────────────────────┐
    │                   @/components/SystemWindow           │  (foundational UI primitive)
    └──────────┬───────────────────────────────────────────┘
               │
    ┌──────────┼──────────┬──────────────┬──────────────┐
    ▼          ▼          ▼              ▼              ▼
   Hero     Stats      Quests         Rank          Profile/Party
 (stats)  (groups)   (quest cards)  (timeline)    (character lore / alerts)
```

### 3. File Plan

#### NEW FILES (16)

| File | Purpose |
|---|---|
| `src/components/LoadingScreen.tsx` | Full-screen System UI overlay with progress bar |
| `src/components/SystemWindow.tsx` | Reusable RPG stat panel (variants: default, alert, quest) |
| `src/components/PurpleBeam.tsx` | CSS gradient beam descending on CTA |
| `src/components/CustomCursor.tsx` | Cyan diamond cursor + purple energy trail |
| `src/components/CustomCursorTrail.tsx` | Trail particle DOM management |
| `src/components/AriseOverlay.tsx` | Full-viewport "ARISE" text animation |
| `src/components/DungeonGate.tsx` | Portal transition between sections (Three.js torus) |
| `src/components/RankBadge.tsx` | S-Rank hex/diamond icon with tooltip |
| `src/components/SoundToggle.tsx` | Fixed bottom-right speaker toggle |
| `src/components/DungeonScene.tsx` | Three.js background: runes + wisps + gate mesh (replaces ParticleBackground) |
| `src/components/ShadowWisps.tsx` | Three.js sub-component: purple particle wisps |
| `src/components/FloatingRunes.tsx` | Three.js sub-component: geometric glyphs |
| `src/components/DungeonGateMesh.tsx` | Three.js sub-component: persistent background gate |
| `src/hooks/useThreeScene.ts` | Three.js lifecycle hook (scene, camera, renderer, cleanup) |
| `src/hooks/useGameAudio.ts` | Web Audio API manager: load, play, mute, volume, localStorage |
| `src/hooks/useCustomCursor.ts` | Cursor state: position, hover, trail management |
| `src/hooks/useLoadingScreen.ts` | Loading state: asset tracking, minimum display time |
| `src/utils/koreanBorders.ts` | CSS clip-path generator: 8-notch, 4-notch, 12-point button |
| `src/data/rpg-data.ts` | RPG-themed data: hunterProfile, rankHistory, questLog |

#### MODIFIED FILES (10)

| File | Changes |
|---|---|
| `src/App.tsx` | New component tree, section order, LoadingScreen wrapper, SoundToggle, CustomCursor, AriseOverlay, DungeonScene |
| `src/main.tsx` | Add sound unlock gesture handler (first-click Web Audio unlock) |
| `src/components/Navbar.tsx` | RPG labels (Stats/Quests/Rank/Profile/Party), RankBadge, mobile hamburger → System UI panel |
| `src/components/Hero.tsx` | Split-text animation, SystemWindow stats, PurpleBeam integration, shadow particles coordination with DungeonScene, Korean-geometric image frame |
| `src/components/SkillsBento.tsx` → `Stats.tsx` | Rename + SystemWindow framing per group, "ground pound" stagger animation (elastic bounce), RPG stat proficiency bars |
| `src/components/Projects.tsx` → `Quests.tsx` | Rename + SystemWindow(variant="quest") per card, radial stagger, 3D rotation snap, dungeon-clear framing |
| `src/components/Experience.tsx` → `Rank.tsx` | Rename + SystemWindow framing, alternating side-slide with lock-on snap, cyan timeline line draw |
| `src/components/About.tsx` → `Profile.tsx` | Rename + SystemWindow framing, split-text × word stagger, typewriter heading, character lore framing |
| `src/components/Contact.tsx` → `Party.tsx` | Rename + SystemWindow(variant="alert") for validation, scan-line border glow on fields, "quest complete" on submit |
| `src/components/Footer.tsx` | RPG-themed links, S-Rank badge echo in footer |
| `src/styles/globals.css` | Add system UI classes (`.system-window`, `.system-border`, `.system-glow`), purple token usage, Korean border utility references |
| `tailwind.config.ts` | Add shadow spectrum (shadow, shadow-light, shadow-dark, shadow-glow, shadow-beam), system UI colors |

#### DELETED FILES (1)

| File | Reason |
|---|---|
| `src/components/ParticleBackground.tsx` | Replaced entirely by `DungeonScene.tsx` (assumption ASM-007) |

#### UNCHANGED FILES (4)

| File | Reason |
|---|---|
| `src/vite-env.d.ts` | Vite type shim — no changes needed |
| `vite.config.ts` | Build config unchanged |
| `postcss.config.js` | PostCSS config unchanged |
| `index.html` | HTML shell unchanged (fonts, meta already correct) |

### 4. Data Flow

```
portfolio.ts (legacy — kept for reference)
       │
       ▼
rpg-data.ts (new — canonical data source)
       │
       ├── hunterProfile ──────► Hero, Profile, RankBadge
       ├── statCategories ─────► Stats
       ├── questLog ───────────► Quests
       ├── rankHistory ────────► Rank
       └── contactInfo ────────► Party
```

### 5. Hook Ownership

| Hook | Owned By | Children |
|---|---|---|
| `useThreeScene` | `App` | DungeonScene, DungeonGate, AriseOverlay (scene ref) |
| `useGameAudio` | `App` (provider via context) | LoadingScreen, SoundToggle, AriseOverlay, DungeonGate, Hero |
| `useCustomCursor` | `App` | CustomCursor |
| `useLoadingScreen` | `App` | LoadingScreen |

---

## Consequences

### What Gets Easier

- **Consistency**: `<SystemWindow>` is the single UI primitive for all RPG panels — 1 component with 3 variants covers 8 use sites
- **Reusability**: `useThreeScene` hook centralizes Three.js lifecycle; all 3D components share one renderer
- **Maintainability**: `koreanBorders.ts` utility generates all clip-paths from parameters — change the algorithm in one place, all borders update
- **Testability**: Each new component is independently mountable with mock data

### What Gets Harder

- **Coordination complexity**: DungeonScene, DungeonGate, and AriseOverlay share one Three.js scene — they must coordinate via refs or a scene context, increasing coupling
- **Animation orchestration**: 8+ GSAP ScrollTrigger instances across sections must be properly killed on unmount — memory leak risk if cleanup isn't strict
- **Sound state management**: Audio must respect browser autoplay policy (first gesture required), localStorage persistence, and toggle state across components — `useGameAudio` context must handle edge cases

---

## Alternatives Considered

### A) Keep ParticleBackground, layer new Three.js on top

**Rejected**: Two Three.js renderers fight for GPU. Single-scene approach (assumption ASM-007) is cleaner and within the <15K triangle budget.

### B) Use react-three-fiber instead of vanilla Three.js

**Rejected**: Adds 45KB to bundle. Existing codebase uses vanilla Three.js; no react-three-fiber dependency. The custom `useThreeScene` hook provides equivalent lifecycle management at 0 extra KB. Assumption ASM-005 locks the toolchain.

### C) Flat component file structure (no sub-components for Three.js)

**Rejected**: ShadowWisps, FloatingRunes, and DungeonGateMesh are independently configurable (particle count, glyph shapes, gate radius). Separate files enable targeted performance tuning per US-001-10 NFRs.

### D) Keep existing section component names (SkillsBento, Projects, Experience, About, Contact)

**Rejected**: US-001-13 explicitly requires RPG terminology (Stats, Quests, Rank, Profile, Party). Renaming files enforces the narrative at the code level and prevents drift back to generic labels.

---

## Implementation Notes

1. **`useThreeScene` renders a single `<canvas>`** positioned `fixed inset-0 z-0`. All 3D sub-components add objects to the shared scene.
2. **Sound assets are lazy-loaded** — no audio bytes are fetched until the user toggles sound ON. `useGameAudio` fetches on first `unmute()` call.
3. **CustomCursor uses DOM `<div>` elements** (not canvas) — 12 trail particles capped, all with `pointer-events: none`. Rendered via `requestAnimationFrame`.
4. **LoadingScreen minimum display time** is 1.5s (configurable). Actual asset load time is tracked via `useLoadingScreen`; the screen closes when both conditions are met (min time elapsed AND assets loaded).
5. **The `rpg-data.ts` file is additive** — existing `portfolio.ts` is preserved for reference but not imported. New components import from `rpg-data.ts`.
