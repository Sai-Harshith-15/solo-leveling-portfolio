// ─── SHADOW PARTICLES ───
// Three.js shadow wisps — purple particles with organic movement via simplex-like noise
// Desktop: 80 particles; Mobile: 30 particles

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ShadowParticlesProps {
  /** Scene to add particles to */
  scene: THREE.Scene;
  /** Is this a mobile viewport? */
  isMobile?: boolean;
}

// Simple 3D noise function (inline — avoids extra dependency)
function noise3D(x: number, y: number, z: number): number {
  const n = Math.sin(x * 12.9898 + y * 78.233 + z * 45.164) * 43758.5453;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number, z: number): number {
  const sx = Math.floor(x);
  const sy = Math.floor(y);
  const sz = Math.floor(z);
  const fx = x - sx;
  const fy = y - sy;
  const fz = z - sz;

  // Smoothstep
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const uz = fz * fz * (3 - 2 * fz);

  const a = noise3D(sx, sy, sz);
  const b = noise3D(sx + 1, sy, sz);
  const c = noise3D(sx, sy + 1, sz);
  const d = noise3D(sx + 1, sy + 1, sz);
  const e = noise3D(sx, sy, sz + 1);
  const f = noise3D(sx + 1, sy, sz + 1);
  const g = noise3D(sx, sy + 1, sz + 1);
  const h = noise3D(sx + 1, sy + 1, sz + 1);

  return (
    (1 - ux) * (1 - uy) * (1 - uz) * a +
    ux * (1 - uy) * (1 - uz) * b +
    (1 - ux) * uy * (1 - uz) * c +
    ux * uy * (1 - uz) * d +
    (1 - ux) * (1 - uy) * uz * e +
    ux * (1 - uy) * uz * f +
    (1 - ux) * uy * uz * g +
    ux * uy * uz * h
  );
}

export default function ShadowParticles({ scene, isMobile = false }: ShadowParticlesProps) {
  const pointsRef = useRef<THREE.Points | null>(null);
  const positionsRef = useRef<Float32Array | null>(null);
  const phasesRef = useRef<Float32Array | null>(null);

  useEffect(() => {
    const count = isMobile ? 30 : 80;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const phases = new Float32Array(count * 3); // individual phase offsets

    const purple = new THREE.Color('#7c3aed');
    const darkPurple = new THREE.Color('#4c1d95');
    const cyan = new THREE.Color('#00d4ff');

    // Bounding box
    const bounds = { x: 20, y: 20, z: 8 };

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * bounds.x;
      positions[i * 3 + 1] = (Math.random() - 0.5) * bounds.y;
      positions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z;

      // Color: mix between purple and dark purple, occasional cyan tint
      const t = Math.random();
      const color = purple.clone().lerp(darkPurple, t);
      if (Math.random() > 0.8) color.lerp(cyan, 0.2);
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;

      // Random phase offsets for noise
      phases[i * 3] = Math.random() * 100;
      phases[i * 3 + 1] = Math.random() * 100;
      phases[i * 3 + 2] = Math.random() * 100;
    }

    positionsRef.current = positions;
    phasesRef.current = phases;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: isMobile ? 0.06 : 0.05,
      vertexColors: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      transparent: true,
      opacity: 0.55,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);
    pointsRef.current = points;

    // Animation
    let animId: number;
    let lastTime = performance.now();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      const now = performance.now();
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (!positionsRef.current || !phasesRef.current) return;
      const pos = positionsRef.current;
      const ph = phasesRef.current;
      const speed = 0.3;
      const amplitude = 0.4;

      for (let i = 0; i < count; i++) {
        const idx = i * 3;
        const time = now * 0.001 * speed;
        const nx = ph[idx] + time;
        const ny = ph[idx + 1] + time;
        const nz = ph[idx + 2] + time;

        // Organic noise-based movement
        pos[idx] += (smoothNoise(nx, ny, nz) - 0.5) * amplitude * dt;
        pos[idx + 1] += (smoothNoise(ny, nz, nx) - 0.5) * amplitude * dt;
        pos[idx + 2] += (smoothNoise(nz, nx, ny) - 0.5) * amplitude * 0.5 * dt;

        // Wrap around bounds
        if (Math.abs(pos[idx]) > bounds.x / 2) pos[idx] *= -0.95;
        if (Math.abs(pos[idx + 1]) > bounds.y / 2) pos[idx + 1] *= -0.95;
        if (Math.abs(pos[idx + 2]) > bounds.z / 2) pos[idx + 2] *= -0.95;
      }

      geometry.attributes.position.needsUpdate = true;
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      scene.remove(points);
      geometry.dispose();
      material.dispose();
    };
  }, [scene, isMobile]);

  return null; // Rendered via Three.js scene; no DOM
}
