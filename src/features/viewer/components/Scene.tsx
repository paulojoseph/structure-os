'use client';

import React, { useEffect, Suspense, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stats, Preload } from '@react-three/drei';
import * as THREE from 'three';
import { PointCloud } from './PointCloud';
import { Controls } from './Controls';
import { useLidarLoader } from '../hooks/useLidarLoader';
import { useViewerStore } from '../store/useViewerStore';

interface SceneProps {
  showStats?: boolean;
}

/**
 * Main 3D Scene component
 * Isolated Canvas to prevent UI re-renders from affecting 3D performance
 */
export function Scene({ showStats = false }: SceneProps) {
  const { geometry, loadDemoModel } = useLidarLoader();
  const { selectPoint } = useViewerStore();

  // Load demo model on mount
  useEffect(() => {
    loadDemoModel();
  }, [loadDemoModel]);

  const handlePointClick = useCallback((index: number, position: THREE.Vector3) => {
    selectPoint({ index, position });
  }, [selectPoint]);

  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [5, 5, 5], fov: 50 }}
        gl={{
          antialias: true,
          alpha: false,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 2]}
        performance={{ min: 0.5 }}
      >
        <color attach="background" args={['#1a1a2e']} />

        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />

        <Suspense fallback={null}>
          <PointCloud geometry={geometry} onPointClick={handlePointClick} />
          <Preload all />
        </Suspense>

        <Controls />

        {showStats && <Stats />}
      </Canvas>
    </div>
  );
}

export default Scene;
