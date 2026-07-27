# ADR-004: Performance Budget

**Status**: Proposed  
**Date**: 2026-07-27  
**Author**: SDLC Software Architect  
**Deciders**: Sai Harshith Vanga  

---

## Context

The Solo Leveling redesign adds significant visual complexity: Three.js 3D background, GSAP cinematic sequences, custom cursor with DOM trail, Web Audio API, and new components. Without explicit budgets, the portfolio risks slow load times, janky scroll, and poor Lighthouse scores — undermining the immersive experience it's designed to deliver.

This ADR defines performance budgets and the lazy-loading strategy to meet them.

---

## Decision

### 1. Bundle Size Budgets

| Asset | Target (gzipped) | Max (gzipped) | Measurement |
|---|---|---|---|
| Total JavaScript | <180 KB | <200 KB | `vite build` → dist/assets/*.js |
| Total CSS | <30 KB | <50 KB | `vite build` → dist/assets/*.css |
| Three.js (vendor) | ~45 KB | — | Already in bundle (0.170) |
| GSAP + ScrollTrigger (vendor) | ~30 KB | — | Already in bundle (3.12.5) |
| Motion (vendor) | ~12 KB | — | Already in bundle (12.42.2) |
| App code (components, hooks, utils) | <60 KB | <80 KB | Remaining JS minus vendor |
| Audio assets (lazy, total) | <400 KB | <500 KB | Sum of all MP3 files in public/audio/ |
| Hero image | — | <200 KB | `sai-solo-leveling.jpg` already at 1024×1536 |

**Vite config additions:**

```typescript
// vite.config.ts additions
build: {
  rollupOptions: {
    output: {
      manualChunks: {
        three: ['three'],
        gsap: ['gsap', 'gsap/ScrollTrigger'],
        motion: ['motion/react'],
      },
    },
  },
  // Assert bundle size in CI
  // (can use vite-plugin-bundle-analyzer or custom plugin)
}
```

### 2. Runtime Performance Budgets

| Metric | Target | Max | Measurement |
|---|---|---|---|
| Frame rate during scroll | 60 fps | 55 fps (no frames >18ms) | Chrome DevTools FPS meter |
| Frame rate during portal transition | 60 fps | 50 fps | FPS meter during transition |
| Frame budget per frame | 16.6ms | <10ms (JS), <6ms (GPU) | Performance profiler |
| GSAP simultaneous tweens | ≤6 | ≤8 | Runtime assertion in dev |
| Three.js triangles | 10,400 (steady) | 15,000 (peak) | `renderer.info.render.triangles` |
| Three.js draw calls | 1 (steady) | 2 (peak, portal + burst) | `renderer.info.render.calls` |
| DOM cursor trail particles | 8 (idle) | 12 (hover) | Capped in CustomCursorTrail |
| ScrollTrigger instances | ≤8 | ≤10 | Count active triggers |

### 3. Loading Strategy (Lazy / Deferred / Preload)

```
PRIORITY 0: CRITICAL (block first paint)
──────────────────────────────────────────
  index.html
  main.tsx
  App.tsx
  LoadingScreen.tsx          ← shows immediately
  globals.css                ← critical CSS
  JetBrains Mono + Inter     ← already preloaded via <link> in index.html

PRIORITY 1: ABOVE THE FOLD (load immediately after critical)
──────────────────────────────────────────
  Hero.tsx
  SystemWindow.tsx            ← used by Hero stats
  PurpleBeam.tsx              ← hero CTA
  DungeonScene.tsx            ← background (but canvas is opaque during loading screen)
  useThreeScene.ts
  Navbar.tsx

PRIORITY 2: BELOW THE FOLD (lazy via React.lazy + Suspense)
──────────────────────────────────────────
  React.lazy(() => import('./components/Stats'))
  React.lazy(() => import('./components/Quests'))
  React.lazy(() => import('./components/Rank'))
  React.lazy(() => import('./components/Profile'))
  React.lazy(() => import('./components/Party'))
  React.lazy(() => import('./components/Footer'))

  These sections are not visible until the user scrolls.
  Lazy loading saves ~40KB of initial JS parse time.

PRIORITY 3: DEFERRED (load after idle, or on interaction)
──────────────────────────────────────────
  CustomCursor.tsx            ← load after first mousemove
  useCustomCursor.ts
  AriseOverlay.tsx            ← load after Hero section is rendered
  DungeonGate.tsx             ← load when first portal transition approaches

PRIORITY 4: ON-DEMAND (load only on user action)
──────────────────────────────────────────
  useGameAudio.ts             ← load on first SoundToggle click
  All audio files (.mp3)      ← fetch on first unmute
    tick.mp3       (~3 KB)
    confirm.mp3    (~5 KB)
    portal.mp3     (~20 KB)
    arise.mp3      (~40 KB)
    complete.mp3   (~30 KB)
    dungeon-ambient.mp3 (~300 KB)
```

### 4. Vite Build Optimization

```typescript
// Vite config optimizations
{
  build: {
    target: 'es2020',               // modern browsers only (NFR-B1)
    cssMinify: 'lightningcss',      // faster CSS minification
    minify: 'esbuild',              // fast JS minification
    sourcemap: false,               // no sourcemaps in production
    chunkSizeWarningLimit: 100,     // 100KB warning threshold
  },
  // Preload critical assets
  experimental: {
    renderBuiltUrl(filename) {
      // Add preload hints for critical chunks
    }
  }
}
```

### 5. Image Optimization

| Image | Strategy |
|---|---|
| `sai-solo-leveling.jpg` | Already at 1024×1536. Add `loading="eager"` (above fold). Consider WebP conversion for ~30% size reduction. Add `fetchpriority="high"`. |
| Favicon (`vite.svg`) | Tiny SVG — no action needed. |

### 6. CSS Performance

| Rule | Reason |
|---|---|
| No `@import` in CSS | Blocks parallel download |
| `will-change` only on animating elements | Prevents GPU memory inflation |
| `contain: content` on section wrappers | Isolates layout recalc |
| `content-visibility: auto` on below-fold sections | Defers rendering of off-screen content |
| Animate only `transform` + `opacity` | Compositor-only properties — no layout/paint triggers |

### 7. Memory Management

| Resource | Cleanup Strategy |
|---|---|
| GSAP tweens | `ctx.revert()` in `useEffect` return |
| GSAP ScrollTriggers | Killed via `ctx.revert()` (kills all children) |
| Three.js geometries | `.dispose()` in cleanup |
| Three.js materials | `.dispose()` in cleanup |
| Three.js textures | `.dispose()` in cleanup |
| Three.js renderer | `.dispose()` + remove canvas from DOM |
| Web Audio nodes | `.disconnect()` + null references |
| Audio buffers | Dereference after decode — GC collects |
| Event listeners | Removed in `useEffect` cleanup |
| requestAnimationFrame | `cancelAnimationFrame(id)` in cleanup |
| Custom cursor DOM elements | Removed from DOM on unmount |

### 8. Monitoring Strategy

| Check | Tool | Frequency |
|---|---|---|
| Bundle size | `vite build --mode production` + `ls -lh dist/assets/` | Every PR |
| Lighthouse | Chrome DevTools → Lighthouse → Mobile, 3G throttling | Before release |
| FPS during scroll | Chrome DevTools → Rendering → FPS Meter | During dev |
| Triangle count | Console: `renderer.info.render.triangles` | Dev mode, every 5s |
| Memory leaks | Chrome DevTools → Memory → Allocation timeline | During QA |
| GSAP tween count | `gsap.globalTimeline.getChildren().length` | Dev mode assertion |

---

## Consequences

### What Gets Easier

- **Predictable performance**: The 15K triangle cap, 8-tween cap, and 12-particle cursor cap are hard limits — exceeding any of them triggers a dev-mode console warning
- **Progressive loading**: Users see the LoadingScreen immediately, then the Hero within 2.5s, then below-fold content streams in — no blank white screen
- **Mobile parity**: The mobile budget (900 triangles, simplified animations, no cursor) is a strict subset of the desktop budget — mobile is not an afterthought

### What Gets Harder

- **Lazy-loading coordination**: React.lazy + Suspense boundaries need careful fallback UI (skeleton System Windows while sections load)
- **Audio lazy loading**: Web Audio API decodeAudioData is async — loading 6 audio files on first unmute click may take 1–2 seconds; need a loading indicator on the SoundToggle
- **Content-visibility caveat**: `content-visibility: auto` can cause incorrect scrollHeight calculations — ScrollTrigger markers may be off. Workaround: set explicit heights on section containers.

---

## Alternatives Considered

### A) Bundle everything in one chunk (no lazy loading)

**Rejected**: The initial JS parse time would exceed 500ms on mid-range mobile devices, delaying TTI past the 3s target. Lazy loading below-fold sections is standard practice for content-heavy pages.

### B) Use Three.js via CDN (unpkg/jsdelivr)

**Rejected**: CDN-hosted Three.js adds a DNS lookup + TLS handshake + network fetch to the critical path. Vite's tree-shaking + bundling produces a smaller effective payload (only the modules actually used). The ~45KB of Three.js in the bundle is worth the load-time predictability.

### C) Disable Three.js on mobile entirely

**Rejected**: US-001-10 specifies shadow wisps should remain on mobile (reduced to 30 particles). The 900-triangle mobile budget adds <5KB to the JS bundle (particle logic) and <1ms to frame time — negligible for the atmospheric benefit it provides.

### D) Use WebP for hero image, drop JPEG fallback

**Rejected**: Safari 15 (minimum supported per NFR-B2) supports WebP. But Edge 90 has partial support. Keep the JPEG as primary and add a `<source srcset="...webp">` via a `<picture>` element for browsers that support it — progressive enhancement, not exclusive format.

---

## Implementation Notes

1. **Lazy section boundary**: Use `React.lazy` for the 5 below-fold sections (Stats, Quests, Rank, Profile, Party). Wrap each in `<Suspense fallback={<SectionSkeleton />}>` where `SectionSkeleton` is a 200px-tall animated placeholder matching the section's rough shape.
2. **Custom cursor deferred load**: On first `mousemove` event after mount, dynamic-import `CustomCursor`. Before that, the OS cursor is visible. This avoids ~5KB of JS and 12 DOM nodes on pages where the user never moves the mouse (touch devices, keyboard navigation).
3. **Audio on-demand**: `useGameAudio` creates an `AudioContext` only on first `unmute()` call. Before that, no audio bytes are downloaded. The SoundToggle button shows a loading spinner while audio buffers decode.
4. **`will-change` discipline**: Set `will-change: transform` on elements about to animate (via GSAP `onStart` callback). Remove via `onComplete` callback with a 1s delay (to handle rapid re-trigger). Never leave `will-change` permanently set — it allocates GPU layers that consume VRAM.
5. **CI bundle check**: Add a post-build script: `node scripts/check-bundle-size.js` that asserts each chunk is under its budget. Fail the build if any chunk exceeds its limit.
