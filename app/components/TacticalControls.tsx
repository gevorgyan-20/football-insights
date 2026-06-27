/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TacticalFormation } from '../types/tactical';
import { LayoutGrid, Globe, Compass, RefreshCw, Layers, ShieldCheck, Zap } from 'lucide-react';

interface TacticalControlsProps {
  formations: TacticalFormation[];
  activeFormationId: string;
  onChangeFormation: (id: string) => void;
  sandboxMode: boolean;
  onToggleSandbox: () => void;
  onResetFormation: () => void;
  activeOverlay: 'none' | 'halfspaces' | 'channels' | 'pressing';
  onChangeOverlay: (overlay: 'none' | 'halfspaces' | 'channels' | 'pressing') => void;
  activeScenario: 'standard' | 'buildup' | 'pressing' | 'lowblock';
  onChangeScenario: (scenario: 'standard' | 'buildup' | 'pressing' | 'lowblock') => void;
  onSaveFormation?: () => void;
  onLoadFormation?: () => void;
  hasSavedFormation?: boolean;
}

export default function TacticalControls({
  formations,
  activeFormationId,
  onChangeFormation,
  sandboxMode,
  onToggleSandbox,
  onResetFormation,
  activeOverlay,
  onChangeOverlay,
  activeScenario,
  onChangeScenario,
  onSaveFormation,
  onLoadFormation,
  hasSavedFormation = false,
}: TacticalControlsProps) {
  return (
    <div className="bg-[#0e100e] border border-white/10 rounded-sm p-6 space-y-6" id="tactical-controls-panel">
      {/* 1. Formation Selector */}
      <div className="space-y-3" id="formation-selector-group">
        <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 block">
          Select Tactical System
        </label>
        <div className="grid grid-cols-2 gap-2.5" id="formation-grid-buttons">
          {formations.map((f) => {
            const isActive = f.id === activeFormationId;
            return (
              <button
                key={f.id}
                onClick={() => onChangeFormation(f.id)}
                className={`text-left px-4 py-3 rounded-sm border text-xs font-mono transition-all duration-300 relative overflow-hidden group ${
                  isActive
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/60 hover:text-white hover:border-white/20'
                }`}
                id={`btn-formation-${f.id}`}
              >
                {isActive && (
                  <div className="absolute top-0 right-0 w-8 h-8 bg-emerald-500/10 rounded-bl-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  </div>
                )}
                <span className="block text-[11px] uppercase tracking-wider">{f.name}</span>
                <span className="block text-[8px] text-slate-500 mt-0.5 font-sans group-hover:text-slate-400 truncate">
                  {f.style.split(' (')[0]}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Interactive Overlay Layers */}
      <div className="space-y-3" id="tactical-overlays-group">
        <div className="flex justify-between items-center">
          <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 flex items-center space-x-1.5">
            <Layers className="w-3.5 h-3.5 text-emerald-400" />
            <span>Field Markings Overlay</span>
          </label>
          {activeOverlay !== 'none' && (
            <button
              onClick={() => onChangeOverlay('none')}
              className="text-[9px] font-mono text-white/40 hover:text-white uppercase tracking-wider"
              id="clear-overlay-btn"
            >
              Clear
            </button>
          )}
        </div>
        <div className="grid grid-cols-4 gap-2" id="overlay-grid-buttons">
          {(['none', 'halfspaces', 'channels', 'pressing'] as const).map((overlay) => {
            const isActive = activeOverlay === overlay;
            const labels = {
              none: 'Off',
              halfspaces: 'Half-Sp',
              channels: 'Flanks',
              pressing: 'Press',
            };
            return (
              <button
                key={overlay}
                onClick={() => onChangeOverlay(overlay)}
                className={`py-2 px-1 rounded-sm border text-[10px] font-mono transition-all duration-200 text-center uppercase tracking-wider ${
                  isActive
                    ? 'bg-emerald-950/20 border-emerald-500/50 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/40 hover:bg-white/5 hover:text-white'
                }`}
                id={`btn-overlay-${overlay}`}
              >
                {labels[overlay]}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Match Scenario Simulations */}
      <div className="space-y-3" id="scenarios-group">
        <label className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/50 block">
          In-Game Scenario Simulations
        </label>
        <div className="grid grid-cols-2 gap-2.5" id="scenarios-buttons">
          {[
            { id: 'standard', label: 'In-Possession Base', icon: <Compass className="w-3.5 h-3.5" /> },
            { id: 'buildup', label: 'Phase 1 Build-Up', icon: <RefreshCw className="w-3.5 h-3.5" /> },
            { id: 'pressing', label: 'High Counter-Press', icon: <Zap className="w-3.5 h-3.5" /> },
            { id: 'lowblock', label: 'Defensive lowblock', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
          ].map((scen) => {
            const isActive = activeScenario === scen.id;
            const isDisabled = sandboxMode;
            return (
              <button
                key={scen.id}
                disabled={isDisabled}
                onClick={() => onChangeScenario(scen.id as any)}
                className={`flex items-center space-x-2.5 px-3.5 py-3 rounded-sm border text-[10px] font-mono tracking-wider uppercase transition-all duration-200 text-left ${
                  isDisabled
                    ? 'opacity-30 cursor-not-allowed bg-black/10 border-white/5 text-white/20'
                    : isActive
                    ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/60 hover:bg-white/5 hover:text-white'
                }`}
                title={isDisabled ? 'Disabled in Sandbox Custom mode' : ''}
                id={`btn-scenario-${scen.id}`}
              >
                <span className={isActive ? 'text-emerald-400' : 'text-white/40'}>
                  {scen.icon}
                </span>
                <span>{scen.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Sandbox Customizer Controls */}
      <div className="border-t border-white/10 pt-5 space-y-3" id="sandbox-controls">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.15em] text-white/80 block">
              Tactical Sandbox
            </span>
            <span className="text-[9px] text-white/40 block mt-0.5">
              Manually position players around the field
            </span>
          </div>
          <button
            onClick={onToggleSandbox}
            className={`px-3 py-1.5 rounded-sm text-[10px] font-mono uppercase tracking-widest transition-all duration-300 border ${
              sandboxMode
                ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold'
                : 'bg-black border-white/10 text-white/50 hover:text-white hover:bg-white/5'
            }`}
            id="toggle-sandbox-btn"
          >
            {sandboxMode ? 'ON' : 'OFF'}
          </button>
        </div>

        {sandboxMode ? (
          <div className="space-y-2.5">
            <div className="bg-black/60 border border-white/10 p-3 rounded-sm flex items-center justify-between" id="sandbox-active-badge">
              <span className="text-[10px] font-mono text-emerald-400 uppercase">
                Custom Layout Mode Active
              </span>
              <button
                onClick={onResetFormation}
                className="flex items-center space-x-1.5 px-2.5 py-1 text-[9px] font-mono bg-white/5 text-slate-200 rounded-sm border border-white/10 hover:bg-white/10 hover:text-white transition-colors"
                id="reset-sandbox-btn"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Reset Pos</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={onSaveFormation}
                className="py-1.5 px-2 rounded-sm border border-white/15 bg-emerald-500/10 text-emerald-400 text-[9px] font-mono hover:bg-emerald-500/20 text-center uppercase tracking-wider transition-all duration-200 cursor-pointer"
              >
                Save Layout
              </button>
              <button
                onClick={onLoadFormation}
                disabled={!hasSavedFormation}
                className={`py-1.5 px-2 rounded-sm border text-[9px] font-mono text-center uppercase tracking-wider transition-all duration-200 ${
                  hasSavedFormation
                    ? 'border-white/15 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 cursor-pointer'
                    : 'border-white/5 bg-black/20 text-white/20 cursor-not-allowed'
                }`}
              >
                Load Layout
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-black/20 p-2.5 rounded-sm border border-white/5 text-center animate-pulse" id="sandbox-inactive-message">
            <span className="text-[9px] font-mono text-white/30 uppercase tracking-[0.15em]">
              Standard structured tactical view active
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

