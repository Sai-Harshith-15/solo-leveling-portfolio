// ─── RANK BADGE ───
// S-Rank Hunter hexagonal/diamond badge with tooltip
// Used in Navbar and Hero sections

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface RankBadgeProps {
  /** Badge size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Show rank text next to badge */
  showLabel?: boolean;
  /** CSS class override */
  className?: string;
}

const sizeMap = {
  sm: { container: 24, text: 'text-[10px]', border: 1.5 },
  md: { container: 36, text: 'text-sm', border: 2 },
  lg: { container: 48, text: 'text-lg', border: 2.5 },
};

export default function RankBadge({ size = 'sm', showLabel = false, className = '' }: RankBadgeProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { container, text: textSize, border } = sizeMap[size];

  return (
    <div className={`relative inline-flex items-center gap-2 ${className}`}>
      {/* Hexagonal rank badge */}
      <motion.div
        className="relative flex items-center justify-center cursor-default hover-target"
        style={{
          width: container,
          height: container,
          clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          background: 'linear-gradient(135deg, #7c3aed, #4c1d95)',
          boxShadow: '0 0 12px rgba(124,58,237,0.4), inset 0 0 6px rgba(168,85,247,0.3)',
          border: `${border}px solid rgba(168,85,247,0.5)`,
        }}
        whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(255,140,66,0.5), 0 0 40px rgba(255,140,66,0.2)' }}
        onHoverStart={() => setShowTooltip(true)}
        onHoverEnd={() => setShowTooltip(false)}
        onFocusCapture={() => setShowTooltip(true)}
        onBlurCapture={() => setShowTooltip(false)}
        role="img"
        aria-label="S-Rank Hunter badge"
        tabIndex={0}
      >
        <span className={`font-display font-bold text-amber ${textSize}`} style={{ textShadow: '0 0 8px rgba(255,140,66,0.6)' }}>
          S
        </span>
      </motion.div>

      {showLabel && (
        <span className="font-display text-xs tracking-[0.15em] uppercase text-shadow-light">S-Rank</span>
      )}

      {/* Tooltip */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 5, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-3 left-1/2 -translate-x-1/2 z-50 w-56"
          >
            <div
              className="p-3 text-xs"
              style={{
                background: 'rgba(6,6,11,0.95)',
                border: '1px solid rgba(168,85,247,0.4)',
                boxShadow: '0 0 20px rgba(124,58,237,0.2)',
                clipPath: 'polygon(3% 0%, 97% 0%, 100% 10%, 100% 97%, 97% 100%, 3% 100%, 0% 97%, 0% 10%)',
              }}
            >
              <p className="font-display text-[10px] tracking-wider uppercase text-amber mb-1">S-Rank Hunter</p>
              <p className="font-body text-ice-muted leading-relaxed">
                Elite class designation. Cleared 6+ high-rank dungeons (production projects).
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
