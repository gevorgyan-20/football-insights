/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TacticalFormation, PlayerNode, PlayerCategory } from '../types/tactical';
import { BookOpen, Check, AlertTriangle, User, Compass, BarChart3 } from 'lucide-react';

interface EditorialPanelProps {
  formation: TacticalFormation;
  selectedPlayer: PlayerNode | null;
  onClearPlayer: () => void;
}

export default function EditorialPanel({
  formation,
  selectedPlayer,
  onClearPlayer,
}: EditorialPanelProps) {

  const getCategoryColor = (category: PlayerCategory) => {
    switch (category) {
      case 'GK': return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
      case 'DF': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      case 'MF': return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
      case 'FW': return 'text-red-400 bg-red-500/10 border-red-500/20';
    }
  };

  const getStatLabel = (key: string) => {
    switch (key) {
      case 'compactness': return 'Defensive Compactness';
      case 'width': return 'Offensive Width';
      case 'pressingHeight': return 'Pressing Line Height';
      case 'verticality': return 'Verticality & Tempo';
      default: return key;
    }
  };

  const getStatDesc = (key: string, value: number) => {
    if (key === 'compactness') {
      if (value > 80) return 'Ultra-compact block, dense horizontal/vertical lines';
      if (value > 60) return 'Balanced vertical spacing with medium rest defense';
      return 'Stretched rest defense, vulnerable to centrally-focused counters';
    }
    if (key === 'width') {
      if (value > 80) return 'Touchline hugging wingers stretching opposition channels';
      if (value > 60) return 'Narrow attack with high-advancing wing-backs';
      return 'Extreme narrow focus, prioritizing central tiki-taka combinations';
    }
    if (key === 'pressingHeight') {
      if (value > 80) return 'Choking high-press, triggers deep in opponent territory';
      if (value > 50) return 'Mid-block triggers, passive build-up allowance';
      return 'Deep low-block fortress, absolute space denial in penalty area';
    }
    if (key === 'verticality') {
      if (value > 80) return 'Lightning fast, direct vertical routes on recovery';
      if (value > 50) return 'Balanced, dynamic tempo with sudden accelerations';
      return 'Sustained, hyper-patient sideways cycles to tire opponents';
    }
    return '';
  };

  return (
    <div className="w-full flex flex-col space-y-8" id="editorial-panel">
      {/* 1. Header: Journal Style Title with separator line */}
      <div className="border-b border-white/10 pb-6" id="editorial-header">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-10 h-[1px] bg-white/40"></span>
          <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Tactical Analysis • Feature Column</span>
        </div>
        <h2 className="text-4xl lg:text-5xl font-serif font-light leading-[1.05] tracking-tight text-white uppercase mb-3" id="editorial-formation-name">
          The Geometry of <span className="italic font-normal">{formation.name}</span>
        </h2>
        <div className="flex items-center justify-between mt-4 pt-2 border-t border-white/5 text-[10px] uppercase tracking-widest text-white/50 font-mono">
          <span>Words by Julian Ferran</span>
          <span>12.04.2026</span>
        </div>
      </div>

      {/* 2. Primary Analysis Content with elegant dropcap */}
      <div className="text-slate-300 space-y-4 text-sm leading-relaxed" id="editorial-body">
        <p className="font-serif text-lg text-slate-200/90 italic leading-relaxed first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-white first-letter:mr-3 first-letter:float-left first-letter:mt-1">
          {formation.description}
        </p>
      </div>

      {/* 3. Interactive Scout Profile / Player Details (Highlighted on selection) */}
      <div className="relative overflow-hidden transition-all duration-300" id="scout-report-section">
        {selectedPlayer ? (
          <div className="bg-[#0e100e] border border-white/15 p-6 rounded-sm shadow-sm relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-full pointer-events-none" />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-[9px] font-mono tracking-widest text-emerald-400 uppercase block mb-1">
                  Active Player Scout Report
                </span>
                <div className="flex items-center space-x-2">
                  <h3 className="text-xl font-serif italic text-slate-100">{selectedPlayer.name}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-sm bg-white/5 text-slate-300 font-mono">
                    #{selectedPlayer.number}
                  </span>
                </div>
              </div>
              <button
                onClick={onClearPlayer}
                className="text-white/40 hover:text-white text-[10px] font-mono uppercase bg-white/5 hover:bg-white/10 px-2 py-1 rounded-sm border border-white/10 transition-colors"
                id="clear-player-btn"
              >
                Clear selection
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-black/40 p-3 rounded-sm border border-white/10">
                <span className="text-[9px] font-mono uppercase text-white/45 block">Tactical Role</span>
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wide flex items-center space-x-1 mt-0.5">
                  <Compass className="w-3 h-3 text-emerald-400 mr-1" />
                  {selectedPlayer.role}
                </span>
              </div>
              <div className="bg-black/40 p-3 rounded-sm border border-white/10">
                <span className="text-[9px] font-mono uppercase text-white/45 block">Field Zone</span>
                <span className={`text-xs font-bold uppercase tracking-wide inline-flex items-center px-1.5 py-0.5 rounded-sm border mt-1 ${getCategoryColor(selectedPlayer.category)}`}>
                  {selectedPlayer.category === 'GK' ? 'Goalkeeper' : selectedPlayer.category === 'DF' ? 'Defender' : selectedPlayer.category === 'MF' ? 'Midfielder' : 'Forward'}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <span className="text-[9px] font-mono uppercase text-white/45 block mb-1">Scout Analysis</span>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedPlayer.description}</p>
              </div>

              <div>
                <span className="text-[9px] font-mono uppercase text-white/45 block mb-1">Tactical Instructions</span>
                <p className="text-xs text-emerald-400 font-mono italic leading-relaxed border-l border-emerald-500/50 pl-3">
                  "{selectedPlayer.instructions}"
                </p>
              </div>

              <div>
                <span className="text-[9px] font-mono uppercase text-white/45 block mb-1.5">Key Attributes</span>
                <div className="flex flex-wrap gap-1.5">
                  {selectedPlayer.keyAttributes.map((attr, idx) => (
                    <span
                      key={idx}
                      className="text-[9px] font-mono px-2 py-0.5 rounded-sm bg-black/40 border border-white/10 text-slate-300"
                    >
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#0e100e] border border-white/10 p-8 rounded-sm text-center flex flex-col items-center justify-center space-y-3">
            <User className="w-6 h-6 text-white/30 animate-pulse" />
            <div>
              <p className="text-[10px] font-mono text-white/55 uppercase tracking-widest">Interactive Scout Report</p>
              <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
                Click any player node on the tactical pitch to view their specific role profile, attributes, and direct manager instructions.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* 4. Team System Balance Stats */}
      <div className="bg-[#0e100e] border border-white/10 rounded-sm p-6" id="stats-analysis-panel">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 mb-5 flex items-center space-x-2">
          <BarChart3 className="w-4 h-4 text-emerald-400" />
          <span>System Balances & Metrics</span>
        </h3>
        <div className="space-y-5">
          {Object.entries(formation.teamStats).map(([key, value]) => (
            <div key={key} className="space-y-2">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-slate-300 tracking-wide">{getStatLabel(key)}</span>
                <span className="text-emerald-400 font-bold">{value}%</span>
              </div>
              <div className="h-[3px] w-full bg-white/5 rounded-none overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all duration-1000 ease-out"
                  style={{ width: `${value}%` }}
                />
              </div>
              <p className="text-[10px] text-white/50 leading-normal font-sans">
                {getStatDesc(key, value)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. System Pros & Cons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="pros-cons-grid">
        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm">
          <h4 className="text-[10px] font-mono uppercase tracking-[0.15em] text-emerald-400 mb-3 flex items-center space-x-1.5 border-b border-white/5 pb-2">
            <Check className="w-3.5 h-3.5" />
            <span>Structural Pros</span>
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {formation.pros.map((pro, i) => (
              <li key={i} className="flex items-start space-x-2">
                <span className="text-emerald-500 font-bold mt-0.5">•</span>
                <span className="leading-relaxed">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-[#0e100e] border border-white/10 p-5 rounded-sm">
          <h4 className="text-[10px] font-mono uppercase tracking-[0.15em] text-red-400 mb-3 flex items-center space-x-1.5 border-b border-white/5 pb-2">
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>Tactical Risks</span>
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-300">
            {formation.cons.map((con, i) => (
              <li key={i} className="flex items-start space-x-2">
                <span className="text-red-400 font-bold mt-0.5">•</span>
                <span className="leading-relaxed">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 6. Key Conceptual Pillars (01, 02 styling matching feature study) */}
      <div className="space-y-4 pt-2" id="concepts-pillars">
        <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80 border-b border-white/10 pb-3">
          Conceptual Pillars
        </h3>
        <div className="space-y-4">
          {formation.keyConcepts.map((concept, index) => (
            <div key={index} className="flex items-start gap-4 p-4 border border-white/10 rounded-sm bg-[#0e100e]">
              <span className="font-serif italic text-3xl opacity-40 text-emerald-400">0{index + 1}</span>
              <div>
                <h4 className="text-[11px] uppercase font-bold tracking-wider text-slate-100 mb-1">{concept.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{concept.content}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

