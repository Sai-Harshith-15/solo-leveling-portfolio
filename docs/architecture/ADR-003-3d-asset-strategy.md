# ADR-003: 3D Asset Strategy

**Status**: Proposed  
**Date**: 2026-07-27  
**Author**: SDLC Software Architect  
**Deciders**: Sai Harshith Vanga  

---

## Context

The Solo Leveling redesign (US-001-10) requires 3D elements: floating runes, shadow wisps, and a dungeon gate portal mesh. These replace the existing 300-particle `ParticleBackground`. The 3D system must (a) feel authentically Solo Leveling, (b) stay within a strict triangle budget, and (c) render at 60fps on mid-range GPUs.

### Hard Constraints from US-001-10 NFRs

| Constraint | Value | Source |
|---|---|---|
| Max total triangles | 15,000 | US-001-10 NFRs |
| Max draw calls | 2 | US-001-10 NFRs |
| Antialiasing | `false` | US-001-10 NFRs |
| Power preference | `high-performance` | US-001-10 NFRs |
| Pixel ratio cap | ≤1.5 | Existing code |
| Renderer | WebGL 1.0 (fallback CSS if unavailable) | NFR-B3 |

---

## Decision

### 1. Custom Procedural Geometries — No GLTF Models

**Decision**: All 3D elements are built from Three.js primitive geometries at runtime. No external 3D model files (`.gltf`, `.glb`, `.obj`) are imported.

**Rationale**:

| Factor | Custom Geometry | GLTF Model |
|---|---|---|
| Bundle size | 0 bytes (geometry generated in JS) | 50–500KB per model (even compressed) |
| Triangle control | Exact — every vertex is deliberate | Approximate — depends on export settings |
| Theming | Fully dynamic (colors, scale, count) | Static — needs shader override for recoloring |
| Load time | Instant (no fetch) | Network fetch + parse time |
| Solo Leveling fit | Abstract geometric glyphs match the System's clean UI aesthetic | High-detail organic models would clash with the geometric Korean UI |
| Maintenance | JS code only — version-controlled, reviewable | Binary assets — harder to diff, review |

### 2. Triangle Budget Allocation

```
Total budget: 15,000 triangles
─────────────────────────────────────────────────────────

Shadow Wisps:          2,400 triangles  (16% of budget)
  └── 80 particles × 30 triangles each (low-poly octahedrons)
      Additive blending, no lighting, MeshBasicMaterial or PointsMaterial
      Mobile: 30 particles × 30 triangles = 900 triangles

Floating Runes:        4,800 triangles  (32% of budget)
  └── 24 glyphs × 200 triangles each (extruded shapes)
      Wireframe render via EdgesGeometry + LineBasicMaterial
      Glyphs are procedurally generated from a set of 6 base shapes
      Mobile: disabled entirely (0 triangles)

Dungeon Gate Mesh:     3,200 triangles  (21% of budget)
  └── TorusGeometry(radius=3, tube=0.15, radialSegments=64, tubularSegments=100)
      ≈ 6,400 faces → 3,200 triangles after optimization
      MeshBasicMaterial, transparent, opacity 0.15 (background) → 0.6 (transition)
      Mobile: disabled entirely (0 triangles)

Portal Particles:      2,000 triangles  (13% of budget)
  └── 20 sprites × 100 triangles (PointsMaterial billboards)
      Active ONLY during portal transitions (0.8s)
      Mobile: disabled

UI Particle Burst:     1,600 triangles  (11% of budget)
  └── 200 temporary particles × 8 triangles each (PointsMaterial)
      Active ONLY during Arise animation (1.2s)
      Mobile: disabled

Buffer/Headroom:       1,000 triangles  (7% of budget)
  └── Reserved for edge cases (browser zoom, double-render during fast scroll)
─────────────────────────────────────────────────────────
DESKTOP TOTAL:        15,000 triangles  (at peak: portal transition + burst)
STEADY STATE:         10,400 triangles  (wisps + runes + gate, no transitions)
MOBILE STEADY STATE:    900 triangles   (wisps only)
```

### 3. Asset Specifications

#### 3.1 Shadow Wisps (`ShadowWisps.tsx`)

```
Type:          THREE.Points (particle system)
Count:         80 particles (desktop) / 30 (mobile)
Geometry:      BufferGeometry with Float32Array positions
Material:      PointsMaterial
  size:        0.04 – 0.12 (random per particle)
  color:       #7c3aed (shadow purple) to #4c1d95 (shadow-dark)
  blending:    AdditiveBlending
  depthWrite:  false
  transparent: true
  opacity:     0.4 – 0.7 (random per particle)
Movement:      Perlin-noise-based organic curves
  - Each particle has an independent phase offset
  - Speed: 0.2 – 0.5 units/s (random)
  - Amplitude: 0.5 – 2.0 units (random)
  - Cluster density: 2× near hero image (center-right of viewport)
  - Implementation: 3D simplex noise function (~200 lines, or import simplex-noise package, <2KB)
Behavior:      Particles loop within a bounding box (20×20×10 units)
               When a particle exits bounds, it respawns at the opposite edge
Optimization:  Pre-allocate Float32Array, mutate in-place (no GC pressure)
               Use deltaTime for frame-rate-independent speed
```

#### 3.2 Floating Runes (`FloatingRunes.tsx`)

```
Type:          THREE.Mesh array with EdgesGeometry wireframe
Count:         24 glyphs (desktop) / 0 (mobile)
Base Shapes:   6 base geometries, rotated/combined for variety:
  1. OctahedronGeometry(0.3) — 8 faces, diamond-like
  2. IcosahedronGeometry(0.25, 1) — 80 faces, faceted sphere
  3. TorusKnotGeometry(0.2, 0.05, 64, 8, 2, 3) — ~300 faces, complex knot
  4. Extruded hexagon: ShapeGeometry → ExtrudeGeometry(depth=0.08)
  5. Extruded chevron: custom Shape → ExtrudeGeometry(depth=0.06)
  6. DodecahedronGeometry(0.22, 0) — 36 faces

Each glyph = randomly selected base shape + random uniform scale (0.6–1.4)

Material:      MeshBasicMaterial (fill, invisible)
               + LineBasicMaterial on EdgesGeometry
  wire color:  #00d4ff (cyan) with random opacity 0.15–0.35
  linewidth:   1 (WebGL limitation — lineWidth >1 not supported on Windows)
  blending:    NormalBlending
  depthWrite:  false

Animation:     Each glyph:
  - Slow rotation: 0.1–0.3 rad/s on random axis
  - Gentle drift: sine-based XY movement, period 8–15s
  - Float: sine-based Z movement, amplitude 0.3–0.8 units
  - All using deltaTime

Optimization:  EdgesGeometry is computed once on mount (expensive)
               Shared LineBasicMaterial (one material for all glyphs → 1 draw call)
               Glyphs far from camera frustum: skip rotation update
```

#### 3.3 Dungeon Gate Mesh (`DungeonGateMesh.tsx`)

```
Type:          THREE.Mesh (single torus)
Geometry:      TorusGeometry(3.0, 0.15, 64, 100)
  radius:      3.0 (major)
  tube:        0.15 (minor)
  radialSegments: 64
  tubularSegments: 100
  Triangles:   ~3,200

Material:      MeshBasicMaterial
  color:       #7c3aed (shadow purple)
  transparent: true
  opacity:     0.12 (background idle) → 0.6 (portal transition peak)
  depthWrite:  false
  side:        DoubleSide

Position:      Fixed at bottom of viewport (y: -2.5 in world space)
               Camera-relative: always centered horizontally

Animation:     
  Idle:        Slow Z-rotation (0.05 rad/s), subtle scale pulse (1.0→1.03, 6s cycle)
  Portal:      Scale 0.1→3.0 over 0.8s (triggered by DungeonGate component)
               Opacity ramp: 0.12→0.6→0.12 (sawtooth over 0.8s)
  
Integration:   Shared scene with ShadowWisps and FloatingRunes
               Gate mesh is always present (idle opacity = 0.12, nearly invisible)
               During portal transition: gate becomes the transition focal point

Optimization:  Single geometry instance — no disposal during idle
               Opacity <0.03 → skip render (cull gate when nearly invisible)
```

#### 3.4 Portal Particles (part of `DungeonGate.tsx`)

```
Type:          THREE.Points (temporary)
Count:         20 sprites
Geometry:      BufferGeometry, ring-distributed around torus
Material:      PointsMaterial
  size:        0.15
  color:       mix of #7c3aed and #a855f7
  blending:    AdditiveBlending
  depthWrite:  false
  map:         Procedural circle texture (canvas-generated, 32×32, soft radial gradient)

Animation:     Orbital motion around torus major circle
               Speed: 2–5 rad/s (random per particle)
               Active only during portal transition (0.8s window)
               Created on transition start, disposed on transition end

Optimization:  Create/destroy lifecycle: particles exist only during transitions
               Shared PointsMaterial (1 draw call)
```

### 4. Scene Setup (via `useThreeScene` hook)

```typescript
// Hook signature (conceptual)
function useThreeScene(options: {
  pixelRatio: number;        // Math.min(devicePixelRatio, 1.5)
  antialias: boolean;        // false
  alpha: boolean;            // true
  powerPreference: string;   // 'high-performance'
}): {
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  renderer: THREE.WebGLRenderer;
  canvasRef: React.RefObject<HTMLDivElement>;
}
```

- Single renderer, single scene — all 3D objects added as children
- Camera: PerspectiveCamera(60, aspect, 0.1, 100), position.z = 8
- Camera parallax: `camera.position.y` tied to normalized scroll position, clamped ±0.5
- Render loop: `requestAnimationFrame` with deltaTime
- Pause on `visibilitychange` (tab hidden → `cancelAnimationFrame`)
- Resize handler: debounced 150ms
- Cleanup: dispose all geometries, materials, textures; `renderer.dispose()`

### 5. Fallback Strategy

| Condition | Fallback |
|---|---|
| WebGL unavailable | CSS-only background: fixed radial gradient (void → shadow-glow) with CSS-animated pseudo-elements for ambient movement |
| Mobile (<768px) | Shadow wisps only (30 particles, 900 triangles). No runes, no gate mesh, no post-processing |
| `prefers-reduced-motion` | All Three.js disabled. Static CSS gradient background. |
| Low-power GPU (heuristic: <30fps sustained) | Reduce particles by 50%, disable runes, keep gate at idle only |

---

## Consequences

### What Gets Easier

- **Bundle size**: Zero 3D asset bytes. All geometry is code — tree-shakeable, minifiable.
- **Iteration speed**: Change a color, particle count, or shape in TypeScript — no re-export from Blender.
- **Triangle precision**: The 15K budget is exact — no hidden geometry from model exports.
- **Theming**: Shadow wisps can shift from purple to cyan based on section context (e.g., near Skills section, wisps tint cyan).

### What Gets Harder

- **Artistic complexity**: Procedural geometry is inherently abstract. Detailed character models, environments, or organic shapes are not feasible within the 15K triangle budget.
- **Initial implementation**: Building Perlin noise movement, glyph generation, and gate animation from scratch takes more engineering time than dropping in a model.
- **Visual fidelity ceiling**: Wireframe runes and faceted particles have a distinct "tech" look — they won't match the detailed art of the manhwa/anime. This is by design (the System UI is geometric, not organic) but worth noting.

---

## Alternatives Considered

### A) GLTF models for runes and gate

**Rejected**: A single detailed rune model at 2K triangles × 24 runes = 48K triangles (3× over budget). The gate model alone could be 10K+ triangles. GLTF also adds 100–300KB to the bundle and network fetch latency. The Solo Leveling System aesthetic is deliberately geometric and clean — custom primitives match it better than high-detail organic models.

### B) Three.js post-processing (bloom, glow)

**Rejected**: Post-processing adds a second render pass (doubles draw calls, violates the 2-draw-call limit). Glow effects are achieved through additive blending on the materials themselves, which is free at the GPU level.

### C) GPU particle system (THREE.GPUParticles or custom shader)

**Rejected**: Overengineering for 80 particles. CPU-side position updates (Float32Array in JS) are fast enough for this particle count. GPU compute would add shader complexity with no measurable benefit at 80 particles.

### D) CSS-only particles (no Three.js at all)

**Rejected**: 80 DOM elements animated via CSS would cause layout/recalc on every frame. Three.js canvas rendering is GPU-accelerated and does not touch the DOM. For particle counts above 20, canvas/WebGL is the correct approach.

---

## Implementation Notes

1. **Simplex noise**: Use a minimal implementation (~1.5KB gzipped). Options: `simplex-noise` npm package (3.2KB) or inline a compact 2D/3D noise function.
2. **Procedural circle texture**: Create a 32×32 offscreen canvas, draw a radial gradient, use as `PointsMaterial.map`. Generated once on mount. <1KB.
3. **Glyph shapes**: Define 6 shape functions in `src/data/rune-shapes.ts`. Each returns a `THREE.BufferGeometry`. Shapes are selected randomly but deterministically seeded so the arrangement is consistent across page loads.
4. **Performance monitoring**: In dev mode, log `renderer.info.render.triangles` and `renderer.info.render.calls` to console every 5 seconds. Assert triangles < 15,000 and calls ≤ 2.
