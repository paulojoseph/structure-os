'use client';

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useViewerStore } from '../store/useViewerStore';

interface PointCloudProps {
  geometry: THREE.BufferGeometry | null;
  onPointClick?: (index: number, position: THREE.Vector3) => void;
}

/**
 * PointCloud component with optimized rendering
 * Uses useMemo to prevent geometry re-computation
 */
export function PointCloud({ geometry, onPointClick }: PointCloudProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const { isDemoMode, selectPoint } = useViewerStore();

  // Memoize material to prevent re-creation
  const material = useMemo(() => {
    return new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      sizeAttenuation: true,
    });
  }, []);

  // Auto-rotate in demo mode
  useFrame((_, delta) => {
    if (pointsRef.current && isDemoMode) {
      pointsRef.current.rotation.y += delta * 0.2;
    }
  });

  // Handle point selection via raycasting
  const handleClick = (event: THREE.Event) => {
    if (!geometry || !onPointClick) return;

    const intersect = (event as any).intersections?.[0];
    if (intersect) {
      const index = intersect.index;
      const position = new THREE.Vector3().fromBufferAttribute(
        geometry.attributes.position as THREE.BufferAttribute,
        index
      );

      selectPoint({ index, position });
      onPointClick(index, position);
    }
  };

  if (!geometry) return null;

  return (
    <points
      ref={pointsRef}
      geometry={geometry}
      material={material}
      onClick={handleClick}
    />
  );
}

export default PointCloud;
