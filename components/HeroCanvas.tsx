'use client';

import { Center } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';

function readDark() {
  return document.documentElement.getAttribute('data-theme') === 'dark';
}

function Mark() {
  const group = useRef<THREE.Group>(null);
  const target = useRef({ x: 0.42, y: -0.62 });
  const theme = useRef<string | null>(null);
  const [meshes, setMeshes] = useState<THREE.BufferGeometry[]>([]);
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    let cancelled = false;
    const loader = new SVGLoader();
    loader.load('/logo.svg', (data) => {
      if (cancelled) return;
      const geometries: THREE.BufferGeometry[] = [];
      for (const path of data.paths) {
        const shapes = SVGLoader.createShapes(path);
        for (const shape of shapes) {
          const geometry = new THREE.ExtrudeGeometry(shape, {
            depth: 200,
            bevelEnabled: true,
            bevelThickness: 12,
            bevelSize: 8,
            bevelSegments: 1,
            curveSegments: 1,
          });
          geometry.computeBoundingBox();
          geometries.push(geometry);
        }
      }
      const box = new THREE.Box3();
      for (const geometry of geometries) {
        if (geometry.boundingBox) box.union(geometry.boundingBox);
      }
      const center = box.getCenter(new THREE.Vector3());
      for (const geometry of geometries) {
        geometry.translate(-center.x, -center.y, -center.z);
      }
      setMeshes(geometries);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    theme.current = null;
    invalidate();
    return () => {
      meshes.forEach((geometry) => geometry.dispose());
    };
  }, [meshes, invalidate]);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      if (window.matchMedia('(pointer: coarse)').matches) return;
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      target.current = { x: 0.38 + ny * 0.55, y: -0.58 + nx * 0.7 };
    };
    const onMoveInvalidate = (event: PointerEvent) => {
      onMove(event);
      invalidate();
    };
    window.addEventListener('pointermove', onMoveInvalidate, { passive: true });
    const idle = window.setInterval(() => {
      if (window.matchMedia('(pointer: coarse)').matches) invalidate();
    }, 80);
    const themeWatch = new MutationObserver(() => invalidate());
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    return () => {
      window.removeEventListener('pointermove', onMoveInvalidate);
      window.clearInterval(idle);
      themeWatch.disconnect();
    };
  }, [invalidate]);

  useFrame((state) => {
    if (!group.current) return;
    if (window.matchMedia('(pointer: coarse)').matches) {
      target.current.y = -0.55 + Math.sin(state.clock.elapsedTime * 0.35) * 0.22;
      target.current.x = 0.4;
    }
    group.current.rotation.x += (target.current.x - group.current.rotation.x) * 0.06;
    group.current.rotation.y += (target.current.y - group.current.rotation.y) * 0.06;
    const nextTheme = readDark() ? 'dark' : 'light';
    if (theme.current !== nextTheme) {
      theme.current = nextTheme;
      const next = nextTheme === 'dark' ? '#f3f1ec' : '#161513';
      group.current.traverse((child) => {
        if (child instanceof THREE.Mesh && child.material instanceof THREE.MeshStandardMaterial) {
          child.material.color.set(next);
        }
      });
    }
    const dx = Math.abs(target.current.x - group.current.rotation.x);
    const dy = Math.abs(target.current.y - group.current.rotation.y);
    if (dx > 0.002 || dy > 0.002 || window.matchMedia('(pointer: coarse)').matches) {
      invalidate();
    }
  });

  const scale = useMemo(() => 0.00155, []);

  return (
    <group ref={group} scale={[scale, -scale, scale]}>
      <Center>
        {meshes.map((geometry, index) => (
          <mesh key={index} geometry={geometry}>
            <meshStandardMaterial color="#161513" roughness={0.42} metalness={0.08} />
          </mesh>
        ))}
      </Center>
    </group>
  );
}

export default function HeroCanvas({ onReady }: { onReady: () => void }) {
  return (
    <Canvas
      dpr={1}
      frameloop="demand"
      camera={{ position: [0, 0, 7.2], fov: 32 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
      onCreated={({ invalidate }) => {
        onReady();
        invalidate();
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <ambientLight intensity={0.85} />
      <directionalLight position={[3.5, 5, 4]} intensity={1.15} />
      <Mark />
    </Canvas>
  );
}
