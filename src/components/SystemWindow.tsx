// ─── SYSTEM WINDOW COMPONENT ───
// Reusable RPG stat panel — the foundational UI primitive for all sections
// Variants: default (cyan), alert (amber), quest (purple)

import { useRef, useEffect, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export type SystemWindowVariant = 'default' | 'alert' | 'quest';

export interface SystemWindowProps {
  title: string;
  children: ReactNode;
  variant?: SystemWindowVariant;
  className?: string;
  /** Screen-reader accessible label */
  ariaLabel?: string;
  /** Disable GSAP deploy animation */
  noAnimation?: boolean;
  /** Element tag override */
  as?: 'section' | 'article' | 'div';
}

const variantStyles: Record<SystemWindowVariant, { border: string; glow: string; text: string; headerBg: string }> = {
  default: {
    border: 'border-cyan/40',
    glow: 'shadow-[0_0_20px_rgba(0,212,255,0.12)]',
    text: 'text-cyan',
    headerBg: 'bg-cyan/5',
  },
  alert: {
    border: 'border-amber/50',
    glow: 'shadow-[0_0_20px_rgba(255,140,66,0.15)]',
    text: 'text-amber',
    headerBg: 'bg-amber/5',
  },
  quest: {
    border: 'border-shadow/50',
    glow: 'shadow-[0_0_20px_rgba(124,58,237,0.15)]',
    text: 'text-shadow-light',
    headerBg: 'bg-shadow/5',
  },
};

export default function SystemWindow({
  title,
  children,
  variant = 'default',
  className = '',
  ariaLabel,
  noAnimation = false,
  as: Tag = 'section',
}: SystemWindowProps) {
  const ref = useRef<HTMLDivElement>(null);
  const styles = variantStyles[variant];

  useEffect(() => {
    if (noAnimation || !ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        scale: 0.85,
        opacity: 0,
        duration: 0.4,
        ease: 'back.out(1.5)',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    }, ref);
    return () => ctx.revert();
  }, [noAnimation]);

  return (
    <Tag
      ref={ref}
      aria-label={ariaLabel || `System Window: ${title}`}
      role="region"
      className={`system-window ${styles.border} ${styles.glow} ${className}`}
    >
      {/* Header bar */}
      <header className={`system-window-header ${styles.headerBg}`}>
        <div className="flex items-center gap-2">
          <span className={`w-1.5 h-1.5 rounded-full ${variant === 'alert' ? 'bg-amber' : variant === 'quest' ? 'bg-shadow-light' : 'bg-cyan'}`} />
          <h3 className={`font-display text-[11px] tracking-[0.15em] uppercase ${styles.text}`}>
            {title}
          </h3>
        </div>
        <span className="font-display text-[10px] text-ice-faint tracking-wider">SYSTEM v2.0</span>
      </header>

      {/* Content area */}
      <div className="system-window-body">
        {children}
      </div>
    </Tag>
  );
}
