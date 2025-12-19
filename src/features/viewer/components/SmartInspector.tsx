'use client';

import React from 'react';
import { Card } from '../../ui/components/Card';
import { useViewerStore } from '../store/useViewerStore';

/**
 * Mock AI data for the Smart Inspector
 * In production, this would come from an ML service
 */
const MOCK_AI_DATA = {
  classification: 'Ground',
  confidence: 94,
  material: 'Concrete',
  nearestSurface: 'Wall_A',
  distanceToSurface: 0.02,
};

/**
 * Smart Inspector component
 * Displays AI-powered analysis of selected points
 * Follows BDD Scenario 3 specifications
 */
export function SmartInspector() {
  const { selectedPoint, isInspectorOpen, closeInspector } = useViewerStore();

  if (!isInspectorOpen || !selectedPoint) return null;

  const { position, index } = selectedPoint;

  return (
    <div
      className="absolute top-4 right-4 z-50 animate-in fade-in slide-in-from-right-2 duration-200"
      role="dialog"
      aria-label="Smart Inspector"
    >
      <Card variant="glass" className="w-72">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-white flex items-center gap-2">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Smart Inspector
          </h3>
          <button
            onClick={closeInspector}
            className="text-slate-400 hover:text-white transition-colors"
            aria-label="Close inspector"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Point Data */}
        <div className="space-y-3 text-sm">
          <div className="p-3 bg-slate-900/50 rounded-lg">
            <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Coordinates</p>
            <p className="text-slate-100 font-mono">
              X: {position.x.toFixed(3)}, Y: {position.y.toFixed(3)}, Z: {position.z.toFixed(3)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Classification</p>
              <p className="text-slate-100">{MOCK_AI_DATA.classification}</p>
              <p className="text-green-400 text-xs">AI: {MOCK_AI_DATA.confidence}%</p>
            </div>

            <div className="p-3 bg-slate-900/50 rounded-lg">
              <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Material</p>
              <p className="text-slate-100">{MOCK_AI_DATA.material}</p>
            </div>
          </div>

          <div className="p-3 bg-slate-900/50 rounded-lg">
            <p className="text-slate-400 text-xs uppercase tracking-wide mb-1">Nearest Surface</p>
            <p className="text-slate-100">
              {MOCK_AI_DATA.distanceToSurface}m to {MOCK_AI_DATA.nearestSurface}
            </p>
          </div>

          <div className="pt-2 border-t border-slate-700">
            <p className="text-slate-500 text-xs">
              Point Index: {index} • Press ESC to close
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}

export default SmartInspector;
