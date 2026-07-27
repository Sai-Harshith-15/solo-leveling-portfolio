// ─── KOREAN GEOMETRIC BORDER UTILITY ───
// Generates CSS clip-path polygons for System Window notched borders
// Inspired by Solo Leveling's System UI frames & Korean palace architecture

export interface BorderParams {
  /** Total width in px (or percentage string) */
  width: number;
  /** Total height in px */
  height: number;
  /** Notch depth at corners (px) */
  notchDepth?: number;
  /** Notch depth at mid-edge (px) — 0 disables mid-edge notches */
  midNotchDepth?: number;
  /** Simplify to 4-corner notches only (mobile) */
  simplified?: boolean;
}

/**
 * Generate an 8-notch Korean geometric border clip-path.
 * Notches at: all 4 corners + mid-top + mid-bottom.
 */
export function koreanClipPath(params: BorderParams): string {
  const {
    width,
    height,
    notchDepth = 10,
    midNotchDepth = simplifiedDefault(params),
    simplified = false,
  } = params;

  const w = width;
  const h = height;
  const n = notchDepth;
  const m = simplified ? 0 : midNotchDepth;
  const hw = Math.floor(w / 2);

  if (simplified || m === 0) {
    // 4-corner notches only
    return polygon([
      [n, 0],           // top edge after left notch
      [w - n, 0],       // top edge before right notch
      [w, n],           // right notch inner
      [w, h - n],       // right edge before bottom notch
      [w - n, h],       // bottom notch inner
      [n, h],           // bottom edge after left notch
      [0, h - n],       // left notch inner
      [0, n],           // left edge after top notch
    ]);
  }

  // 8-notch: corners + mid-top + mid-bottom
  return polygon([
    [n, 0],             // top-left corner: horizontal entry
    [hw - m, 0],        // before mid-top notch
    [hw, m],            // mid-top notch vertex (downward)
    [hw + m, 0],        // after mid-top notch
    [w - n, 0],         // before top-right corner
    [w, n],             // top-right notch
    [w, h - n],         // right edge before bottom-right
    [w - n, h],         // bottom-right notch
    [hw + m, h],        // before mid-bottom notch
    [hw, h - m],        // mid-bottom notch vertex (upward)
    [hw - m, h],        // after mid-bottom notch
    [n, h],             // bottom-left corner: horizontal exit
    [0, h - n],         // left edge after bottom-left
    [0, n],             // left edge before top-left
  ]);
}

/**
 * 12-point button clip-path — extended CTA button shape
 */
export function buttonClipPath(): string {
  return polygon([
    [0, 0],
    [100, 0],
    [100, 92],
    [92, 100],
    [8, 100],
    [0, 92],
  ]);
}

// Helper

function polygon(points: number[][]): string {
  return (
    'polygon(' +
    points.map(([x, y]) => `${x}px ${y}px`).join(', ') +
    ')'
  );
}

function simplifiedDefault(p: BorderParams): number {
  // Default mid-notch depth; 0 when simplified
  return p.simplified ? 0 : 8;
}

/**
 * CSS inset clip-path generator (simpler, for inline styles)
 * Returns a polygon string usable directly in style={{ clipPath: ... }}
 */
export function systemWindowClip(simplified = false): string {
  // percentage-based clip for flexible SystemWindows
  if (simplified) {
    return 'polygon(3% 0%, 97% 0%, 100% 3%, 100% 97%, 97% 100%, 3% 100%, 0% 97%, 0% 3%)';
  }
  return 'polygon(3% 0%, 45% 0%, 50% 2%, 55% 0%, 97% 0%, 100% 3%, 100% 97%, 97% 100%, 55% 100%, 50% 98%, 45% 100%, 3% 100%, 0% 97%, 0% 3%)';
}
