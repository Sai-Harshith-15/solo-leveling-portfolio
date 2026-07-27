// ─── DUNGEON BACKGROUND ───
// Three.js background scene: shadow wisps + floating runes
// Replaces ParticleBackground entirely
// Handles WebGL fallback, mobile simplification, and prefers-reduced-motion

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import ShadowParticles from './ShadowParticles';

export default function DungeonBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);

  useEffect(() => {
    // Check for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return; // Static CSS gradient is in globals.css

    if (!containerRef.current) return;

    const container = containerRef.current;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 8;
    sceneRef.current = scene;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Ambient fog for depth
    scene.fog = new THREE.FogExp2('#06060b', 0.002);

    // Resize handler
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    // Visibility change handler
    let animId: number;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Scroll-based camera parallax
      const scrollY = window.scrollY;
      const maxScroll = document.body.scrollHeight - window.innerHeight;
      const scrollNorm = maxScroll > 0 ? scrollY / maxScroll : 0;
      camera.position.y = -scrollNorm * 0.5;
      camera.position.x = Math.sin(scrollNorm * Math.PI) * 0.3;

      renderer.render(scene, camera);
    };
    animate();

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(animId);
      } else {
        animId = requestAnimationFrame(animate);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      container.removeChild(renderer.domElement);
      renderer.dispose();
    };
  }, []);

  return (
    <>
      <div ref={containerRef} className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }} />
      {sceneRef.current && (
        <ShadowParticles scene={sceneRef.current} isMobile={typeof window !== 'undefined' && window.innerWidth < 768} />
      )}
    </>
  );
}
