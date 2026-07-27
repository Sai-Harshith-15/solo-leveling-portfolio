// ─── SOUND TOGGLE ───
// Bottom-right corner toggle for ambient + UI SFX
// Uses Web Audio API, lazy-loads on first interaction

import { useState, useEffect, useRef } from 'react';
import { SpeakerHigh, SpeakerX } from '@phosphor-icons/react';

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const audioCtx = useRef<AudioContext | null>(null);
  const ambientNode = useRef<OscillatorNode | null>(null);

  const initAudio = () => {
    if (audioCtx.current) return;
    audioCtx.current = new AudioContext();
    
    // Subtle ambient drone — very quiet
    const osc = audioCtx.current.createOscillator();
    const gain = audioCtx.current.createGain();
    osc.type = 'sine';
    osc.frequency.value = 80;
    gain.gain.value = 0;
    osc.connect(gain);
    gain.connect(audioCtx.current.destination);
    osc.start();
    ambientNode.current = osc;
    
    setLoaded(true);
  };

  const toggle = () => {
    if (!audioCtx.current) initAudio();
    const next = !enabled;
    setEnabled(next);
    
    if (ambientNode.current && audioCtx.current) {
      if (next) {
        ambientNode.current.frequency.linearRampToValueAtTime(80, audioCtx.current.currentTime + 0.5);
      }
    }
    
    // Click SFX
    if (audioCtx.current && next) {
      const click = audioCtx.current.createOscillator();
      const clickGain = audioCtx.current.createGain();
      click.type = 'sine';
      click.frequency.value = 1200;
      clickGain.gain.setValueAtTime(0.08, audioCtx.current.currentTime);
      clickGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.current.currentTime + 0.1);
      click.connect(clickGain);
      clickGain.connect(audioCtx.current.destination);
      click.start();
      click.stop(audioCtx.current.currentTime + 0.1);
    }
  };

  // Init on first user interaction
  useEffect(() => {
    const handler = () => {
      if (!loaded && !audioCtx.current) initAudio();
    };
    window.addEventListener('click', handler, { once: true });
    return () => window.removeEventListener('click', handler);
  }, []);

  return (
    <button
      onClick={toggle}
      className="fixed bottom-6 right-6 z-50 p-2.5 surface hover:border-cyan transition-colors"
      aria-label={enabled ? 'Mute sound' : 'Enable sound'}
      title={enabled ? 'Sound ON — click to mute' : 'Sound OFF — click to enable'}
      style={{ clipPath: 'polygon(0 4px, 4px 0, 100% 0, 100% calc(100% - 4px), calc(100% - 4px) 100%, 0 100%)' }}
    >
      {enabled ? (
        <SpeakerHigh size={18} weight="fill" className="text-cyan" />
      ) : (
        <SpeakerX size={18} className="text-ice-faint" />
      )}
    </button>
  );
}
