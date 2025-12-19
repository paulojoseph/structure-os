'use client';

import React from 'react';
import { OrbitControls as DreiOrbitControls } from '@react-three/drei';
import { useViewerStore } from '../store/useViewerStore';

/**
 * Camera controls component
 * Wraps Drei's OrbitControls with store integration
 */
export function Controls() {
  const { cameraTarget } = useViewerStore();

  return (
    <DreiOrbitControls
      target={cameraTarget}
      enableDamping
      dampingFactor={0.05}
      minDistance={1}
      maxDistance={50}
      makeDefault
    />
  );
}

export default Controls;
