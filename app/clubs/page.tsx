/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useMemo } from 'react';
import { TrendingUp, RefreshCw, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import AppShell from '../components/AppShell';
import ClubCard from '../components/ClubCard';
import ClubSquadAnalyzerDrawer from '../components/ClubSquadAnalyzerDrawer';
import { CLUBS_DATA, ClubProfile } from '../data/clubs';
import { INITIAL_TRANSFERS } from '../data/transfers';

export default function ClubProfiles() {
  const [activeClubId, setActiveClubId] = useState<string>(CLUBS_DATA[0].id);

  // Analyzer drawer state
  const [analyzerClub, setAnalyzerClub] = useState<ClubProfile | null>(null);
  const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);

  // Selected club object (right panel preview)
  const activeClub = useMemo(() => {
    return CLUBS_DATA.find(c => c.id === activeClubId) || CLUBS_DATA[0];
  }, [activeClubId]);

  // Transfers related to the active club
  const clubTransfers = useMemo(() => {
    return INITIAL_TRANSFERS.filter(t =>
      t.newClub.toLowerCase() === activeClub.name.toLowerCase() ||
      t.previousClub.toLowerCase() === activeClub.name.toLowerCase()
    );
  }, [activeClub.name]);

  // Open the analyzer drawer for a given club
  const handleAnalyze = (club: ClubProfile) => {
    setAnalyzerClub(club);
    setIsAnalyzerOpen(true);
  };

  // Status badge styles helper (reused in right panel)
  const statusStyle = (status: ClubProfile['scoutStatus']) => {
    switch (status) {
      case 'Verified Elite':    return 'text-emerald-400 border-emerald-500/25 bg-emerald-950/10';
      case 'Under Observation': return 'text-amber-400 border-amber-500/25 bg-amber-950/10';
      case 'Needs Rebuild':     return 'text-red-400 border-red-500/25 bg-red-950/10';
      case 'Developing':        return 'text-blue-400 border-blue-500/25 bg-blue-950/10';
    }
  };

  return (
    <AppShell>
      <div className="space-y-8">

        {/* ── Page Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-[1px] bg-white/40" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Intelligence Hub</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
              European <span className="italic font-normal text-emerald-400">Club</span> Fingerprints
            </h2>
            <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest">
              Indexed Profiles: <strong className="text-white">{CLUBS_DATA.length} Powerhouses</strong>
              <span className="text-white/20 mx-3">•</span>
              Click a card to preview · Hit <strong className="text-emerald-400">Analyze Squad</strong> for deep intel
            </p>
          </div>
        </div>

        {/* ── Dashboard Grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">

          {/* Left: Club Cards */}
          <div className="lg:col-span-7 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-stagger">
              {CLUBS_DATA.map((club) => (
                <ClubCard
                  key={club.id}
                  club={club}
                  onClick={() => setActiveClubId(club.id)}
                  onAnalyze={() => handleAnalyze(club)}
                  isActive={activeClubId === club.id}
                />
              ))}
            </div>
          </div>

          {/* Right: Active Club Detail Panel */}
          <div className="lg:col-span-5 border-l border-white/10 lg:pl-10 space-y-8" id="club-analyzer-panel">

            {/* Analyzer Card */}
            <div className="bg-[#0e100e] border border-white/10 p-6 space-y-6 relative overflow-hidden animate-border-glow">
              {/* Club colour stripe */}
              <div
                className="absolute top-0 left-0 w-full h-[3px] transition-colors duration-500"
                style={{ backgroundColor: activeClub.colors.primary }}
              />

              {/* Club Header */}
              <div className="flex justify-between items-start">
                <div>
                  <span className={`px-2 py-0.5 border text-[8px] font-mono uppercase tracking-widest ${statusStyle(activeClub.scoutStatus)}`}>
                    {activeClub.scoutStatus}
                  </span>
                  <h3 className="text-2xl font-serif italic text-white uppercase leading-tight mt-1.5">
                    {activeClub.name}
                  </h3>
                  <p className="text-[9.5px] font-mono text-white/40 uppercase mt-1">
                    Manager: <strong className="text-white font-bold">{activeClub.manager}</strong>
                  </p>
                </div>
                <div
                  className="px-2.5 py-1 text-[9px] font-mono border text-white/90 font-bold uppercase tracking-wider"
                  style={{ borderColor: activeClub.colors.primary, backgroundColor: `${activeClub.colors.primary}15` }}
                >
                  {activeClub.primaryFormation}
                </div>
              </div>

              {/* Bio */}
              <p className="text-[10px] font-mono text-white/60 leading-relaxed font-sans font-light">
                {activeClub.bio}
              </p>

              {/* Tactical Style Bars */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-[9.5px] font-mono text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  Tactical Engine Profile
                </h4>
                <div className="grid grid-cols-1 gap-2.5">
                  {Object.entries(activeClub.tacticalStyle).map(([key, val]) => (
                    <div key={key} className="space-y-1 font-mono">
                      <div className="flex justify-between text-[9px]">
                        <span className="text-white/55 uppercase tracking-wider">{key.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="font-bold text-white">{val}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 border border-white/5 w-full">
                        <div
                          className="h-full transition-all duration-700"
                          style={{ width: `${val}%`, backgroundColor: activeClub.colors.primary }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths / Weaknesses row */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5 font-mono text-[9px]">
                <div className="space-y-1.5">
                  <h4 className="text-emerald-400 uppercase tracking-widest font-bold">Strengths</h4>
                  <ul className="space-y-1 text-white/60">
                    {activeClub.strengths.map((s, i) => (
                      <li key={i} className="flex gap-1 items-start">
                        <span className="text-emerald-400 shrink-0">+</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-red-400 uppercase tracking-widest font-bold">Weaknesses</h4>
                  <ul className="space-y-1 text-white/60">
                    {activeClub.weaknesses.map((w, i) => (
                      <li key={i} className="flex gap-1 items-start">
                        <span className="text-red-400 shrink-0">−</span> {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Squad Depth Chart */}
              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-[9.5px] font-mono text-emerald-400 uppercase tracking-widest">
                  Squad Depth Sector Ratings
                </h4>
                <div className="space-y-2.5">
                  {activeClub.squadDepth.map((depth) => (
                    <div key={depth.position} className="space-y-1 font-mono">
                      <div className="flex justify-between text-[9px]">
                        <span className="text-white/60 uppercase tracking-wider">{depth.position}</span>
                        <span className="font-bold text-white">{depth.rating} / 100</span>
                      </div>
                      <div className="h-1.5 bg-white/5 border border-white/10 w-full">
                        <div
                          className="h-full transition-all duration-700"
                          style={{ width: `${depth.rating}%`, backgroundColor: activeClub.colors.primary }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summer Transfer Movements */}
              <div className="space-y-3 pt-4 border-t border-white/5 font-mono text-[10px]">
                <h4 className="text-[9.5px] text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Summer Transfer Movements
                </h4>
                {clubTransfers.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {clubTransfers.map((trans) => {
                      const isIncoming = trans.newClub.toLowerCase() === activeClub.name.toLowerCase();
                      return (
                        <div key={trans.id} className="bg-black/40 border border-white/5 px-3 py-2 flex justify-between items-center">
                          <div className="flex items-center space-x-2">
                            {isIncoming ? (
                              <div className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 p-0.5">
                                <ArrowDownRight className="w-3.5 h-3.5" />
                              </div>
                            ) : (
                              <div className="bg-red-500/10 text-red-400 border border-red-500/20 p-0.5">
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </div>
                            )}
                            <div>
                              <div className="font-bold text-white">{trans.name}</div>
                              <div className="text-[8.5px] text-white/40 uppercase">
                                {isIncoming ? `From ${trans.previousClub}` : `To ${trans.newClub}`}
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-white">€{trans.fee}M</div>
                            <span className="text-[7.5px] uppercase px-1 bg-white/5 border border-white/5 text-white/45">{trans.status}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[9.5px] text-white/30 italic text-center py-4 bg-black/20 border border-white/5">
                    No summer transfer dealings recorded for this club.
                  </p>
                )}
              </div>

              {/* CTA — open full analyzer */}
              <button
                onClick={() => handleAnalyze(activeClub)}
                className="w-full mt-2 py-2.5 flex items-center justify-center gap-2 bg-emerald-950/30 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border border-emerald-500/25 font-mono text-[10px] uppercase tracking-widest font-bold transition-all duration-200 cursor-pointer"
              >
                Open Full Squad Analyzer
                <span className="text-[12px] leading-none">→</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ── Squad Analyzer Drawer ── */}
      <ClubSquadAnalyzerDrawer
        isOpen={isAnalyzerOpen}
        club={analyzerClub}
        onClose={() => setIsAnalyzerOpen(false)}
      />
    </AppShell>
  );
}
