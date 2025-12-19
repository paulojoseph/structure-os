import { create } from 'zustand';
import * as THREE from 'three';

interface SelectedPoint {
  index: number;
  position: THREE.Vector3;
  color?: THREE.Color;
}

interface ViewerState {
  // Loading state
  isLoading: boolean;
  loadingProgress: number;
  
  // Point cloud data
  fileName: string | null;
  pointCount: number;
  isDemoMode: boolean;
  
  // Camera state
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  
  // Selection state
  selectedPoint: SelectedPoint | null;
  isInspectorOpen: boolean;
  
  // Actions
  setLoading: (loading: boolean, progress?: number) => void;
  setPointCloud: (fileName: string | null, pointCount: number, isDemo?: boolean) => void;
  setCameraPosition: (position: [number, number, number], target?: [number, number, number]) => void;
  selectPoint: (point: SelectedPoint | null) => void;
  openInspector: () => void;
  closeInspector: () => void;
  reset: () => void;
}

export const useViewerStore = create<ViewerState>((set) => ({
  // Initial state
  isLoading: true,
  loadingProgress: 0,
  fileName: null,
  pointCount: 0,
  isDemoMode: true,
  cameraPosition: [5, 5, 5],
  cameraTarget: [0, 0, 0],
  selectedPoint: null,
  isInspectorOpen: false,
  
  // Actions
  setLoading: (loading, progress = 0) => set({ 
    isLoading: loading, 
    loadingProgress: progress 
  }),
  
  setPointCloud: (fileName, pointCount, isDemo = false) => set({ 
    fileName, 
    pointCount,
    isDemoMode: isDemo,
    isLoading: false,
    loadingProgress: 100,
  }),
  
  setCameraPosition: (position, target) => set((state) => ({ 
    cameraPosition: position,
    cameraTarget: target ?? state.cameraTarget,
  })),
  
  selectPoint: (point) => set({ 
    selectedPoint: point,
    isInspectorOpen: point !== null,
  }),
  
  openInspector: () => set({ isInspectorOpen: true }),
  
  closeInspector: () => set({ 
    isInspectorOpen: false,
    selectedPoint: null,
  }),
  
  reset: () => set({
    isLoading: true,
    loadingProgress: 0,
    fileName: null,
    pointCount: 0,
    isDemoMode: true,
    selectedPoint: null,
    isInspectorOpen: false,
  }),
}));
