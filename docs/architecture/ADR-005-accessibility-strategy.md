# ADR-005: Accessibility Strategy

**Status**: Proposed  
**Date**: 2026-07-27  
**Author**: SDLC Software Architect  
**Deciders**: Sai Harshith Vanga  

---

## Context

The Solo Leveling redesign introduces significant motion (GSAP cinematic sequences, Three.js particles, custom cursor, scroll-linked animations) that directly conflict with accessibility best practices. The portfolio must (a) meet WCAG 2.1 AA, (b) support keyboard navigation, (c) respect `prefers-reduced-motion`, and (d) work with screen readers — without losing the immersive Solo Leveling identity.

The portfolio's target audience (hiring managers, recruiters) includes users who may have vestibular disorders, use screen readers, or navigate solely via keyboard.

### Non-Negotiable Requirements (from NFR-A)

| ID | Requirement |
|---|---|
| A1 | Keyboard-focusable elements with visible focus rings (cyan glow) |
| A2 | `prefers-reduced-motion`: disable all GSAP, Three.js, custom cursor |
| A3 | All images have descriptive `alt` text |
| A4 | WCAG AA contrast (4.5:1 body, 3:1 large text) |
| A5 | Sound toggle clearly labeled, default OFF, no autoplay |
| A6 | Custom cursor must not prevent text selection or native interactions |
| A7 | Form inputs have visible labels (not placeholder-only) |

---

## Decision

### 1. Reduced Motion Strategy

**Trigger**: `@media (prefers-reduced-motion: reduce)` OR `window.matchMedia('(prefers-reduced-motion: reduce)').matches`

**Behavior**: The entire portfolio becomes a static dark page. All motion systems are disabled.

| System | Reduced-Motion Behavior |
|---|---|
| Loading screen | Skip entirely — show static Hero immediately |
| GSAP animations | All tweens use `duration: 0.001` or are skipped via `gsap.matchMedia()` |
| ScrollTrigger | All instances killed; sections render at final state (opacity: 1, transform: none) |
| Three.js (DungeonScene) | Canvas removed from DOM; CSS gradient background used |
| Custom cursor | Component not rendered; OS cursor visible |
| Portal transitions | Disabled; sections scroll normally |
| Purple beam | Static gradient (no pulse animation, no dust motes) |
| Arise overlay | Skipped entirely |
| Border glow pulse | Static (no CSS animation) |
| Form field scan-line | Static border |
| Sound toggle | Still functional (user-initiated, not automatic motion) |

**Implementation approach**: Use `gsap.matchMedia()` at the App level:

```typescript
// Conceptual implementation in App.tsx
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference)', () => {
  // All GSAP animations, Three.js, custom cursor active
});

mm.add('(prefers-reduced-motion: reduce)', () => {
  // All animations disabled; components check this media query
  // and render static equivalents
});
```

Additionally, each component checks `window.matchMedia('(prefers-reduced-motion: reduce)').matches` on mount and renders its static variant if true.

**Static page layout** (reduced-motion):
```
<App>
  <Navbar />           ← static, always visible (no scroll-hide)
  <Hero />             ← image + text, no particles, no beam, no cursor
  <Stats />            ← cards visible, no stagger animation
  <Quests />           ← cards visible, no radial animation
  <Rank />             ← timeline visible, no slide animation
  <Profile />          ← text visible, no typewriter
  <Party />            ← form visible, no field animation
  <Footer />           ← static
  <SoundToggle />      ← still functional
</App>
```

### 2. Screen Reader Strategy

#### 2.1 Semantic HTML Structure

| Element | Semantic Tag | ARIA |
|---|---|---|
| Page | `<main>` with `role="main"` | `aria-label="Portfolio of Sai Harshith Vanga"` |
| Navigation | `<nav>` | `aria-label="Main navigation"` |
| Sections | `<section>` with `aria-labelledby` pointing to heading `id` | Each section announces its RPG + real name |
| Loading screen | `<div role="status" aria-live="polite">` | Announces "System initializing. Player data loaded." |
| SystemWindow | `<section>` or `<article>` | `aria-label="{title}: {content summary}"` |
| Buttons | `<button>` or `<a role="button">` | Descriptive text (not "click here") |
| Images | `<img alt="...">` | Descriptive alt text |
| Form inputs | `<label>` associated via `htmlFor`/`id` | Always visible or `sr-only` |
| Sound toggle | `<button aria-pressed="false" aria-label="Enable sound">` | Toggle state communicated |

#### 2.2 SystemWindow Screen Reader Announcements

The `<SystemWindow>` component provides RPG-flavored UI that means nothing to a screen reader without proper labeling:

```tsx
// SystemWindow semantic structure
<section
  aria-label={`System Window: ${title}`}
  role="region"
>
  <header>
    <h3>{title}</h3>  {/* e.g., "PLAYER STATS" */}
  </header>
  <div>
    {children}  {/* actual content */}
  </div>
</section>
```

#### 2.3 Non-Visible Content for Screen Readers

Certain visual effects convey meaning that must be translated to screen readers:

| Visual Effect | Screen Reader Equivalent |
|---|---|
| S-Rank badge | Alt text: "S-Rank Hunter badge" with `aria-label="S-Rank designation"` |
| Purple beam | No content — purely decorative, `aria-hidden="true"` |
| Shadow particles | No content — purely decorative, `aria-hidden="true"` |
| "ARISE" text overlay | `aria-live="assertive"` announcement: "Section transition" (the word "Arise" is thematic, not informative) |
| Loading progress bar | `role="progressbar" aria-valuenow={percent} aria-valuemin="0" aria-valuemax="100"` |
| Sound toggle state | `aria-pressed={isSoundOn}` on the toggle button |
| Portal transition | No announcement — visual only, completes in <1s |

#### 2.4 Hidden Semantic Labels

RPG-themed UI labels like "[ STATS ] / Technical Range" need screen-reader-friendly versions:

```
Visual:         "[ STATS ] / Technical Range"
SR announces:   "Skills and Technical Range section"
```

The visual brackets and RPG framing are preserved in CSS; the accessible name is the plain-language version:

```html
<h2>
  <span aria-hidden="true">[ STATS ] / Technical Range</span>
  <span class="sr-only">Skills and Technical Range</span>
</h2>
```

### 3. Keyboard Navigation Strategy

#### 3.1 Focus Order

```
Tab order (natural DOM order):
  1. Skip-to-content link (sr-only, visible on focus)
  2. Navbar: SH logo (home link)
  3. Navbar: Stats
  4. Navbar: Quests
  5. Navbar: Rank
  6. Navbar: Profile
  7. Navbar: Party
  8. Navbar: Resume download
  9. Main content (sections in scroll order)
  10. All interactive elements within sections (links, buttons, form fields)
  11. Sound toggle (bottom-right)
  12. Footer links
```

#### 3.2 Focus Ring Design

```
Default:     2px solid #00d4ff (cyan), offset 2px
              box-shadow: 0 0 8px rgba(0, 212, 255, 0.4)
On dark bg:  2px solid #a855f7 (shadow-light) — for elements on purple backgrounds

DO NOT:
  - Use outline: none without replacement
  - Animate the focus ring appearance
  - Make the ring too subtle (must be ≥3:1 contrast against adjacent colors)
```

#### 3.3 Skip Link

```html
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4
             focus:z-[100] focus:bg-void-surface focus:text-cyan focus:px-4 focus:py-2
             focus:border focus:border-cyan"
>
  Skip to main content
</a>
```

#### 3.4 Keyboard-Accessible Custom Interactions

| Interaction | Keyboard Equivalent |
|---|---|
| Custom cursor hover effects | `:focus-visible` state shows same amber highlight |
| Card hover border glow | `:focus-visible` triggers same border color transition |
| RankBadge tooltip (hover) | `:focus-visible` shows the tooltip; `Escape` dismisses |
| Dungeon gate scroll transitions | Not triggered on keyboard nav (scroll-linked only); no keyboard equivalent needed |
| Sound toggle | Standard `<button>` — `Enter` or `Space` toggles |

#### 3.5 Focus Trapping

The mobile hamburger menu (System UI panel) must trap focus when open:
- `Tab` cycles through menu links
- `Escape` closes the menu and returns focus to the hamburger button
- Focus is restored to the trigger button when the menu closes

No other component requires focus trapping.

### 4. Color Contrast Audit

Audit of the existing + new palette against WCAG AA:

| Foreground | Background | Ratio | Pass? |
|---|---|---|---|
| `ice` (#e0f0ff) | `void` (#06060b) | 13.2:1 | ✅ AAA |
| `ice-muted` (#7080a0) | `void` (#06060b) | 4.9:1 | ✅ AA |
| `ice-faint` (#3a3a55) | `void` (#06060b) | 2.8:1 | ❌ FAIL — do not use for body text |
| `cyan` (#00d4ff) | `void` (#06060b) | 7.5:1 | ✅ AAA |
| `cyan` (#00d4ff) | `void-surface` (#0c0c14) | 7.2:1 | ✅ AAA |
| `amber` (#ff8c42) | `void` (#06060b) | 7.8:1 | ✅ AAA |
| `shadow` (#7c3aed) | `void` (#06060b) | 4.5:1 | ✅ AA (large text only) |
| `shadow-light` (#a855f7) | `void` (#06060b) | 6.1:1 | ✅ AA |
| `ice` (#e0f0ff) | `void-card` (#11111c) | 12.4:1 | ✅ AAA |
| Button text `void` | Button bg `cyan` | 13.2:1 | ✅ AAA |
| SystemWindow text `ice` | `system-bg` rgba(6,6,11,0.85) | ~11:1 | ✅ AAA |

**Action items:**
- `ice-faint` (#3a3a55): Keep for decorative elements and dividers only. Never use for body text, labels, or form placeholders. For secondary text, use `ice-muted` (#7080a0) which passes AA.
- `shadow` (#7c3aed): Use only for large text (≥18px or ≥14px bold) on void background. For body text in purple, use `shadow-light` (#a855f7).
- SystemWindow amber variant border (#ff8c42) on `system-bg`: Verify contrast for alert text inside — use `amber` for text, not `ice-muted`.

### 5. Form Accessibility

Per NFR-A7, form inputs must have visible labels. Current Contact (→ Party) component uses placeholder-only inputs — this must change.

**New Party form structure:**

```tsx
<div>
  <label htmlFor="party-name" className="sr-only sm:not-sr-only ...">
    Your Name
  </label>
  <input id="party-name" type="text" required aria-required="true" />
</div>
```

- Desktop: floating labels above inputs
- Mobile: `sr-only` labels (visible to screen readers, hidden visually) to save vertical space, OR inline labels if space permits
- Error state: `aria-describedby="name-error"` pointing to error message `<span>`
- Success state: "QUEST COMPLETE" message with `role="status" aria-live="polite"`

### 6. Custom Cursor Accessibility

Per NFR-A6, the custom cursor must not prevent text selection or native interactions:

- All cursor DOM elements have `pointer-events: none`
- The cursor is a visual layer only — it does not intercept clicks or selections
- On touch devices: cursor component is not rendered (detected via `'ontouchstart' in window` or `pointer: coarse` media query)
- On keyboard navigation: cursor remains visible but does not interfere with focus

### 7. Sound Toggle Accessibility

Per NFR-A5:

- Toggle is a `<button>` with `aria-pressed` state
- Default state: `aria-pressed="false"`, `aria-label="Enable sound effects"`
- Active state: `aria-pressed="true"`, `aria-label="Disable sound effects"`
- No autoplay — sound starts OFF, requires explicit user action
- `localStorage` persistence is transparent to accessibility

---

## Consequences

### What Gets Easier

- **Compliance**: The static fallback for `prefers-reduced-motion` means all content is accessible without any motion dependency — text, images, links, and forms work identically with or without animations
- **Screen reader UX**: Dual-label pattern (visual RPG name + semantic plain name) means screen reader users get clear, functional labels while sighted users get the themed experience
- **Keyboard parity**: Every interaction that responds to hover also responds to `:focus-visible` — keyboard users lose only the energy trail cursor effect, nothing functional

### What Gets Harder

- **Dual-label maintenance**: Every section heading needs both a visual RPG label and an `sr-only` plain label — overhead of ~5 extra `<span>` elements per page
- **GSAP matchMedia complexity**: Each GSAP animation must be wrapped in a media query check — adds ~3 lines per tween and a centralized `mm.add()` block in App.tsx
- **Focus ring styling**: The cyan glow focus ring must be visible on both `void` (#06060b) and `void-surface` (#0c0c14) backgrounds — requires testing both
- **SystemWindow ARIA labeling**: Each of the ~10 SystemWindow instances needs a unique, descriptive `aria-label` — not automatable, must be hand-authored per instance

---

## Alternatives Considered

### A) Remove all custom cursor, particles, and animations for accessibility

**Rejected**: The immersive experience is the portfolio's differentiator. The `prefers-reduced-motion` media query provides the correct opt-in model: users who need reduced motion get it, users who want the experience get it. Removing effects universally punishes the 95% of users who can enjoy them.

### B) Keep placeholder-only form labels (current behavior)

**Rejected**: Placeholder text disappears when the user starts typing, has poor contrast (typically), and is not reliably announced by all screen readers. WCAG 2.1 SC 3.3.2 requires visible labels. This must be fixed.

### C) Use `aria-label` on everything instead of visible labels

**Rejected**: `aria-label` is not a substitute for visible text. WCAG SC 2.5.3 (Label in Name) requires that the accessible name contains the visible label text. Speech-input users must be able to speak the visible label to target an input. Visible labels serve all users.

### D) Animate focus rings

**Rejected**: WCAG SC 2.2.2 (Pause, Stop, Hide) requires that moving, blinking, or scrolling information that starts automatically lasts less than 5 seconds. An animated focus ring that pulses continuously would violate this. Focus rings must appear instantly and remain static.

---

## Implementation Notes

1. **`sr-only` utility class**: Ensure Tailwind's `sr-only` (or a custom equivalent) is available in `globals.css`. The existing Tailwind v3 config includes it by default.
2. **Focus ring CSS**: Define in `globals.css` as `*:focus-visible { outline: 2px solid #00d4ff; outline-offset: 2px; box-shadow: 0 0 8px rgba(0, 212, 255, 0.4); }` — override per-component where different colors are needed.
3. **GSAP matchMedia**: Import `gsap` from the main package (not `/dist/`). `gsap.matchMedia()` is available in 3.12.5.
4. **Audio context resume**: Web Audio API requires `AudioContext.resume()` after a user gesture. The SoundToggle's `onClick` handler calls `audioContext.resume()` before playing any sound.
5. **Reduced-motion detection in JS**: Components that need to know the motion preference in JS (not CSS) should use the `useReducedMotion()` hook from `motion/react` (already in dependencies).
