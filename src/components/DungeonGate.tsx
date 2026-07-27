// ─── DUNGEON GATE ───
// Portal transition component — Three.js torus expansion between sections
// Desktop only; mobile uses CSS crossfade with purple flash

import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';

interface DungeonGateProps {
  /** Shared Three.js scene */
  scene: THREE.Scene;
  /** Whether a transition is currently active */
  active: boolean;
  /** Called when transition animation completes */
  onTransitionComplete?: () => void;
  /** Is mobile viewport? */
  isMobile?: boolean;
}

export default function DungeonGate({ scene, active, onTransitionComplete, isMobile = false }: DungeonGateProps) {
  const gateRef = useRef<THREE.Mesh | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const animatingRef = useRef(false);

  const createGate = useCallback(() => {
    // Torus gate mesh
    const geometry = new THREE.TorusGeometry(3.0, 0.15, 64, 100);
    const material = new THREE.MeshBasicMaterial({
      color: '#7c3aed',
      transparent: true,
      opacity: 0.12,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const gate = new THREE.Mesh(geometry, material);
    gate.position.y = -2.5;
    gate.visible = !isMobile;
    scene.add(gate);
    gateRef.current = gate;

    // Create portal particles (dormant until transition)
    const pCount = 20;
    const pPositions = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const angle = (i / pCount) * Math.PI * 2;
      pPositions[i * 3] = Math.cos(angle) * 3;
      pPositions[i * 3 + 1] = Math.sin(angle) * 3;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.5;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.15,
      color: '#a855f7',
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0,
    });
    const particles = new THREE.Points(pGeo, pMat);
    particles.position.y = -2.5;
    gate.add(particles);
    particlesRef.current = particles;

    return gate;
  }, [scene, isMobile]);

  useEffect(() => {
    const gate = createGate();

    // Idle animation
    let animId: number;
    let lastTime = performance.now();
    let idlePhase = 0;

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      if (!gateRef.current) return;
      const g = gateRef.current;
      const mat = g.material as THREE.MeshBasicMaterial;

      // Idle rotation + subtle scale pulse
      if (!animatingRef.current) {
        idlePhase += dt * 0.3;
        g.rotation.z += dt * 0.05;
        const pulse = 1 + Math.sin(idlePhase) * 0.02;
        g.scale.setScalar(pulse);

        // Cull if nearly invisible
        g.visible = !isMobile && mat.opacity > 0.03;
      }

      // Orbital particles (during transition)
      if (particlesRef.current && mat.opacity > 0.2) {
        const ptsMat = particlesRef.current.material as THREE.PointsMaterial;
        ptsMat.opacity = mat.opacity * 0.8;
        particlesRef.current.rotation.z += dt * 3;
      }
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      scene.remove(gate);
      gate.geometry.dispose();
      (gate.material as THREE.MeshBasicMaterial).dispose();
      if (particlesRef.current) {
        gate.remove(particlesRef.current);
        particlesRef.current.geometry.dispose();
        (particlesRef.current.material as THREE.PointsMaterial).dispose();
      }
    };
  }, [createGate, scene, isMobile]);

  // Trigger transition when active changes
  useEffect(() => {
    if (!gateRef.current) return;
    const gate = gateRef.current;
    const mat = gate.material as THREE.MeshBasicMaterial;

    if (active && !animatingRef.current) {
      animatingRef.current = true;

      // Expand gate
      const startTime = performance.now();
      const duration = 800; // ms
      const expandTick = () => {
        const elapsed = performance.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Scale 0.1 → 3.0 → 0.1
        let scale: number;
        let opacity: number;
        if (progress < 0.5) {
          // Expand
          const p = progress * 2;
          scale = 0.1 + p * 2.9; // 0.1 → 3.0
          opacity = 0.12 + p * 0.48; // 0.12 → 0.6
        } else {
          // Contract
          const p = (progress - 0.5) * 2;
          scale = 3.0 - p * 2.9;
          opacity = 0.6 - p * 0.48;
        }

        gate.scale.setScalar(scale);
        mat.opacity = opacity;

        if (progress < 1) {
          requestAnimationFrame(expandTick);
        } else {
          gate.scale.setScalar(1);
          mat.opacity = 0.12;
          animatingRef.current = false;
          onTransitionComplete?.();
        }
      };
      requestAnimationFrame(expandTick);
    }
  }, [active, onTransitionComplete]);

  return null; // Rendered via Three.js scene
}
