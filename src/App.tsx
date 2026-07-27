// ─── APP ROOT ───
// Solo Leveling RPG System — full component tree
// LoadingScreen → Hero → Stats → Quests → Rank → Profile → Party

import { useState, useRef, Suspense } from 'react';
import LoadingScreen from './components/LoadingScreen';
import RPGCursor from './components/RPGCursor';
import AriseOverlay from './components/AriseOverlay';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Quests from './components/Quests';
import Rank from './components/Rank';
import Profile from './components/Profile';
import Party from './components/Party';
import Footer from './components/Footer';
import SoundToggle from './components/SoundToggle';

// Simple Three.js background (replaces ParticleBackground)
import DungeonBackground from './components/DungeonBackground';

export default function App() {
  const [loadingDone, setLoadingDone] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  return (
    <>
      {/* Loading Screen */}
      {!loadingDone && (
        <LoadingScreen onComplete={() => setLoadingDone(true)} minDisplayMs={1800} />
      )}

      {/* Three.js dungeon background */}
      {loadingDone && <DungeonBackground />}

      {/* Custom RPG cursor (desktop only) */}
      {loadingDone && <RPGCursor />}

      {/* ARISE overlay — triggers at Hero→Stats boundary */}
      {loadingDone && <AriseOverlay triggerRef={heroRef} />}

      {/* Skip to content (sr-only) */}
      {loadingDone && (
        <>
          <Navbar />
          <main id="main-content" role="main" aria-label="Portfolio of Sai Harshith Vanga">
            <Hero ref={heroRef} />
            <Suspense fallback={<SectionSkeleton />}>
              <Stats />
            </Suspense>
            <Suspense fallback={<SectionSkeleton />}>
              <Quests />
            </Suspense>
            <Suspense fallback={<SectionSkeleton />}>
              <Rank />
            </Suspense>
            <Suspense fallback={<SectionSkeleton />}>
              <Profile />
            </Suspense>
            <Suspense fallback={<SectionSkeleton />}>
              <Party />
            </Suspense>
          </main>
          <Footer />
          <SoundToggle />
        </>
      )}
    </>
  );
}

/** Skeleton placeholder while sections lazy-load */
function SectionSkeleton() {
  return (
    <div className="section animate-pulse">
      <div className="h-4 w-32 bg-void-card rounded mb-4" />
      <div className="h-8 w-64 bg-void-card rounded mb-8" />
      <div className="h-48 bg-void-card rounded" />
    </div>
  );
}
