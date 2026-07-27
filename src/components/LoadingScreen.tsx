// ─── LOADING SCREEN ───
// Full-screen System UI overlay: "Player: Sai Harshith Vanga | Rank: S"
// Dissolves with glass-shatter effect to reveal Hero

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { hunterProfile } from '../data/rpg-data';
import { systemWindowClip } from '../utils/koreanBorders';

export interface LoadingScreenProps {
  /** Called when loading is complete and dissolve animation finishes */
  onComplete: () => void;
  /** Minimum display time in ms */
  minDisplayMs?: number;
}

export default function LoadingScreen({ onComplete, minDisplayMs = 1500 }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusLine, setStatusLine] = useState('INITIALIZING...');
  const overlayRef = useRef<HTMLDivElement>(null);
  const hasCompletedRef = useRef(false);

  useEffect(() => {
    const startTime = Date.now();

    const statuses = [
      { at: 10, text: 'SCANNING PLAYER DATA...' },
      { at: 30, text: 'CALIBRATING MANA CIRCUITS...' },
      { at: 55, text: 'LOADING DUNGEON ARCHIVES...' },
      { at: 75, text: 'SYNCHRONIZING SHADOW ARMY...' },
      { at: 90, text: 'AWAITING PLAYER COMMAND...' },
    ];

    let currentProgress = 0;
    let animId: number;

    // Simulate loading progress
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const baseProgress = Math.min((elapsed / minDisplayMs) * 100, 95);
      currentProgress = Math.max(currentProgress, baseProgress);
      setProgress(Math.round(currentProgress));

      // Update status line
      const matched = [...statuses].reverse().find(s => currentProgress >= s.at);
      if (matched) setStatusLine(matched.text);

      if (elapsed < minDisplayMs || currentProgress < 100) {
        animId = requestAnimationFrame(tick);
      }
    };

    // Quick initial tick for instant feedback
    setProgress(5);
    animId = requestAnimationFrame(() => {
      animId = requestAnimationFrame(tick);
    });

    // Complete after minimum time
    const completeTimer = setTimeout(() => {
      if (hasCompletedRef.current) return;
      hasCompletedRef.current = true;
      setProgress(100);
      setStatusLine('PLAYER DATA LOADED.');
      cancelAnimationFrame(animId);

      // Play dissolve animation
      setTimeout(() => {
        if (!overlayRef.current) return;
        const ctx = gsap.context(() => {
          gsap.to(overlayRef.current, {
            opacity: 0,
            scale: 1.1,
            duration: 0.6,
            ease: 'power3.in',
            onComplete: () => {
              onComplete();
            },
          });
        });
        return () => ctx.revert();
      }, 300);
    }, minDisplayMs);

    return () => {
      clearTimeout(completeTimer);
      cancelAnimationFrame(animId);
    };
  }, [minDisplayMs, onComplete]);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{
        background: 'radial-gradient(ellipse at center, rgba(6,6,11,1) 0%, rgba(2,2,5,1) 100%)',
      }}
      role="status"
      aria-live="polite"
      aria-label="System initializing. Player data loaded."
    >
      <div className="w-full max-w-lg mx-auto px-6">
        {/* System Window framing */}
        <div
          className="relative p-8 md:p-10"
          style={{
            clipPath: systemWindowClip(),
            background: 'rgba(6,6,11,0.9)',
            border: '1.5px solid rgba(0,212,255,0.3)',
            boxShadow: '0 0 40px rgba(0,212,255,0.1), inset 0 0 40px rgba(0,212,255,0.03)',
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-cyan/20">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-cyan animate-pulse" />
              <span className="font-display text-[10px] tracking-[0.2em] uppercase text-cyan">
                SYSTEM INITIALIZING...
              </span>
            </div>
            <span className="font-display text-[9px] text-ice-faint">v2.0.0</span>
          </div>

          {/* Player Info */}
          <div className="space-y-3 mb-8">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[9px] tracking-[0.15em] uppercase text-ice-faint">Player:</span>
              <span className="font-display text-lg text-ice tracking-tight">{hunterProfile.playerName}</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[9px] tracking-[0.15em] uppercase text-ice-faint">Rank:</span>
              <span className="font-display text-amber text-lg font-bold">S</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[9px] tracking-[0.15em] uppercase text-ice-faint">Class:</span>
              <span className="font-display text-sm text-ice">{hunterProfile.class}</span>
            </div>
            <div className="flex items-baseline gap-3">
              <span className="font-display text-[9px] tracking-[0.15em] uppercase text-ice-faint">ID:</span>
              <span className="font-display text-xs text-ice-muted">{hunterProfile.hunterId}</span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-[9px] font-display">
              <span className="text-ice-muted">{statusLine}</span>
              <span className="text-cyan">{progress}%</span>
            </div>
            <div
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              className="h-1.5 w-full bg-void-card overflow-hidden"
              style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 4px 100%, 0 calc(100% - 4px))' }}
            >
              <div
                className="h-full transition-all duration-300 ease-out"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #4c1d95, #7c3aed, #00d4ff)',
                  boxShadow: '0 0 8px rgba(124,58,237,0.4)',
                }}
              />
            </div>
          </div>

          {/* Footer status */}
          <div className="mt-6 pt-4 border-t border-cyan/10">
            <p className="font-display text-[8px] tracking-[0.2em] uppercase text-ice-faint text-center">
              {progress < 100 ? 'LOADING DUNGEON DATA...' : 'READY — PRESS ANY KEY'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
