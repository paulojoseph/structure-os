'use client';

import { useCallback, useState } from 'react';
import * as THREE from 'three';
import { useViewerStore } from '../store/useViewerStore';

interface PointCloudData {
  positions: Float32Array;
  colors: Float32Array | null;
  pointCount: number;
}

/**
 * Hook for loading LiDAR point cloud files (.ply, .laz)
 * Uses Web Worker pattern for non-blocking parsing
 */
export function useLidarLoader() {
  const { setLoading, setPointCloud } = useViewerStore();
  const [geometry, setGeometry] = useState<THREE.BufferGeometry | null>(null);
  const [error, setError] = useState<string | null>(null);

  const loadDemoModel = useCallback(async () => {
    setLoading(true, 0);
    setError(null);
    
    try {
      // Simulate loading a demo PLY file
      // In production, use PLYLoader from three/examples
      const demoGeometry = createDemoGeometry();
      setGeometry(demoGeometry);
      setPointCloud(null, demoGeometry.attributes.position.count, true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load demo');
      setLoading(false);
    }
  }, [setLoading, setPointCloud]);

  const loadFile = useCallback(async (file: File) => {
    setLoading(true, 0);
    setError(null);
    
    const extension = file.name.split('.').pop()?.toLowerCase();
    
    if (!['ply', 'laz', 'las'].includes(extension || '')) {
      setError('Formato não suportado. Use .ply, .laz ou .las');
      setLoading(false);
      return;
    }

    try {
      // Simulate progress (in production, use actual loader progress)
      setLoading(true, 25);
      
      // TODO: Implement actual PLY/LAZ parsing in Web Worker
      // For now, create placeholder geometry
      await new Promise(resolve => setTimeout(resolve, 500));
      setLoading(true, 75);
      
      const loadedGeometry = createDemoGeometry();
      setGeometry(loadedGeometry);
      setPointCloud(file.name, loadedGeometry.attributes.position.count, false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load file');
      setLoading(false);
    }
  }, [setLoading, setPointCloud]);

  return {
    geometry,
    error,
    loadDemoModel,
    loadFile,
  };
}

/**
 * Creates a demo point cloud geometry (spinning cube of points)
 */
function createDemoGeometry(): THREE.BufferGeometry {
  const pointCount = 50000;
  const positions = new Float32Array(pointCount * 3);
  const colors = new Float32Array(pointCount * 3);
  
  for (let i = 0; i < pointCount; i++) {
    const i3 = i * 3;
    
    // Create a sphere distribution
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2 + Math.random() * 0.5;
    
    positions[i3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
    positions[i3 + 2] = r * Math.cos(phi);
    
    // Color based on height (Y axis)
    const height = (positions[i3 + 1] + 2.5) / 5;
    colors[i3] = height;
    colors[i3 + 1] = 0.5;
    colors[i3 + 2] = 1 - height;
  }
  
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geometry.computeBoundingSphere();
  
  return geometry;
}

export default useLidarLoader;
