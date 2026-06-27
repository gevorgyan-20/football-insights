/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useMemo, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, Shield, AlertTriangle, TrendingUp, HelpCircle, Activity, Play, RefreshCw, BarChart2 } from 'lucide-react';
import { ClubProfile, CLUBS_DATA } from '../data/clubs';
import { SCOUTED_PLAYERS } from '../data/players';

interface ClubSquadAnalyzerDrawerProps {
  isOpen: boolean;
  club: ClubProfile | null;
  onClose: () => void;
}

export default function ClubSquadAnalyzerDrawer({ isOpen, club, onClose }: ClubSquadAnalyzerDrawerProps) {
  const [rivalId, setRivalId] = useState<string>('');
  const [mounted, setMounted] = useState(false);

  // SSR hydration check
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when drawer is open — save/restore scroll position
  useEffect(() => {
    if (isOpen && mounted) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.left = '0';
      document.body.style.right = '0';
      document.body.style.overflow = 'hidden';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    };
  }, [isOpen]);

  const [simResult, setSimResult] = useState<{
    running: boolean;
    homeGoals: number | null;
    awayGoals: number | null;
    homeXG: number | null;
    awayXG: number | null;
    summary: string;
  } | null>(null);

  const squad = useMemo(() => {
    if (!club) return [];
    return SCOUTED_PLAYERS.filter(p => p.club.toLowerCase() === club.name.toLowerCase());
  }, [club]);

  const totalValue = useMemo(() => {
    return squad.reduce((acc, player) => acc + (player.marketValue || 0), 0);
  }, [squad]);

  const averageRating = useMemo(() => {
    if (squad.length === 0) return 0;
    const totalRating = squad.reduce((acc, p) => {
      const avg = Math.round((p.stats.pace + p.stats.dribbling + p.stats.passing + p.stats.shooting + p.stats.defending + p.stats.physical) / 6);
      return acc + avg;
    }, 0);
    return Math.round(totalRating / squad.length);
  }, [squad]);

  if (!club || !mounted) return null;

  const rivals = CLUBS_DATA.filter(c => c.id !== club.id);

  const getPositionColor = (category: string) => {
    switch (category) {
      case 'GK': return 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400';
      case 'DF': return 'bg-blue-500/15 border-blue-500/30 text-blue-400';
      case 'MF': return 'bg-amber-500/15 border-amber-500/30 text-amber-400';
      case 'FW': return 'bg-red-500/15 border-red-500/30 text-red-400';
      default: return 'bg-white/5 border-white/10 text-white/60';
    }
  };

  const getStatusColor = (status: ClubProfile['scoutStatus']) => {
    switch (status) {
      case 'Verified Elite': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25';
      case 'Under Observation': return 'bg-amber-500/10 text-amber-400 border-amber-500/25';
      case 'Needs Rebuild': return 'bg-red-500/10 text-red-400 border-red-500/25';
      case 'Developing': return 'bg-blue-500/10 text-blue-400 border-blue-500/25';
    }
  };

  const handleSimulate = () => {
    if (!rivalId) return;
    const rival = CLUBS_DATA.find(c => c.id === rivalId);
    if (!rival) return;

    setSimResult({
      running: true,
      homeGoals: null,
      awayGoals: null,
      homeXG: null,
      awayXG: null,
      summary: ''
    });

    // Simulate match based on stats
    setTimeout(() => {
      // Home (active club) power index
      const homeAttack = club.tacticalStyle.possession * 0.4 + club.tacticalStyle.counterAttack * 0.6;
      const homeDefense = club.tacticalStyle.defensiveSolidity * 0.7 + club.tacticalStyle.pressing * 0.3;

      // Away (rival) power index
      const awayAttack = rival.tacticalStyle.possession * 0.4 + rival.tacticalStyle.counterAttack * 0.6;
      const awayDefense = rival.tacticalStyle.defensiveSolidity * 0.7 + rival.tacticalStyle.pressing * 0.3;

      // Calculate xG
      const homeXG = parseFloat((Math.max(0.5, (homeAttack / awayDefense) * 1.8 + (Math.random() - 0.5) * 0.8)).toFixed(2));
      const awayXG = parseFloat((Math.max(0.5, (awayAttack / homeDefense) * 1.5 + (Math.random() - 0.5) * 0.8)).toFixed(2));

      // Poisson-like goals mapping
      const homeGoals = Math.max(0, Math.floor(homeXG + (Math.random() - 0.3) * 1.5));
      const awayGoals = Math.max(0, Math.floor(awayXG + (Math.random() - 0.3) * 1.5));

      let summary = '';
      if (homeGoals > awayGoals) {
        summary = `${club.name} dominated transitions and exploited the half-spaces to secure a tactical victory.`;
      } else if (awayGoals > homeGoals) {
        summary = `${rival.name} disrupted build-ups and punished gaps in rest defense via rapid counters.`;
      } else {
        summary = `A highly structured tactical stalemate with both systems cancelling out mid-block progressions.`;
      }

      setSimResult({
        running: false,
        homeGoals,
        awayGoals,
        homeXG,
        awayXG,
        summary
      });
    }, 1500);
  };

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-45"
          />

          {/* Slide-in Drawer Container — fixed height, internal scroll only */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="fixed top-0 bottom-0 right-0 w-full max-w-xl h-[100dvh] max-h-[100dvh] bg-[#070808]/98 border-l border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col font-mono text-xs"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 relative">
              <div 
                className="absolute top-0 left-0 w-full h-[3px]"
                style={{ backgroundColor: club.colors.primary }}
              />
              <div className="flex justify-between items-start">
                <div>
                  <span className={`px-2 py-0.5 border text-[8px] uppercase tracking-widest ${getStatusColor(club.scoutStatus)}`}>
                    {club.scoutStatus} • {club.league}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-serif italic text-white uppercase leading-none mt-2">
                    {club.name}
                  </h2>
                  <p className="text-[10px] text-white/45 mt-1">
                    Squad Intel & Tactical fingerprinting • Manager: <strong className="text-white">{club.manager}</strong>
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 border border-white/10 hover:border-white/20 text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Body — scrollable, fills remaining height */}
            <div className="flex-1 min-h-0 overflow-y-auto p-6 space-y-6">
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/[0.02] border border-white/5 p-3">
                  <span className="text-[8px] text-white/35 uppercase block mb-1">Index Players</span>
                  <span className="text-white font-bold text-base">{squad.length} Scouted</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-3">
                  <span className="text-[8px] text-white/35 uppercase block mb-1">Squad Avg Rating</span>
                  <span className="text-emerald-400 font-bold text-base">{averageRating || 'N/A'} OVR</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-3">
                  <span className="text-[8px] text-white/35 uppercase block mb-1">Index Valuation</span>
                  <span className="text-white font-bold text-base">€{totalValue}M</span>
                </div>
              </div>

              {/* Tactical styles radar/sliders */}
              <div className="space-y-4 bg-white/[0.02] border border-white/5 p-4 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-[2px] h-full" style={{ backgroundColor: club.colors.primary }} />
                <h4 className="text-[9px] text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                  <BarChart2 className="w-3.5 h-3.5" />
                  Tactical Engine Profile
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(club.tacticalStyle).map(([styleName, score]) => (
                    <div key={styleName} className="space-y-1">
                      <div className="flex justify-between text-[9.5px]">
                        <span className="text-white/60 uppercase tracking-wider">{styleName.replace(/([A-Z])/g, ' $1')}</span>
                        <span className="font-bold text-white">{score}%</span>
                      </div>
                      <div className="h-1.5 bg-white/5 w-full relative">
                        <div
                          className="h-full transition-all duration-1000"
                          style={{ width: `${score}%`, backgroundColor: club.colors.primary }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths and Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Strengths */}
                <div className="border border-emerald-500/15 bg-emerald-950/5 p-4 space-y-2.5">
                  <h4 className="text-[9px] text-emerald-400 uppercase tracking-widest flex items-center gap-1 font-bold">
                    <Award className="w-3.5 h-3.5" />
                    Squad Strengths
                  </h4>
                  <ul className="space-y-1.5 text-[9.5px] text-white/70">
                    {club.strengths.map((str, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-emerald-400 font-bold">•</span>
                        <span>{str}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Weaknesses */}
                <div className="border border-red-500/15 bg-red-950/5 p-4 space-y-2.5">
                  <h4 className="text-[9px] text-red-400 uppercase tracking-widest flex items-center gap-1 font-bold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Tactical Weaknesses
                  </h4>
                  <ul className="space-y-1.5 text-[9.5px] text-white/70">
                    {club.weaknesses.map((weak, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-red-400 font-bold">•</span>
                        <span>{weak}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Club Squad Players List */}
              <div className="space-y-3">
                <h4 className="text-[9px] text-white/40 uppercase tracking-widest border-b border-white/5 pb-1">
                  Scouted Squad Outlines ({squad.length})
                </h4>
                {squad.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {squad.map((player) => {
                      const playerAvgRating = Math.round((player.stats.pace + player.stats.dribbling + player.stats.passing + player.stats.shooting + player.stats.defending + player.stats.physical) / 6);
                      return (
                        <div key={player.id} className="bg-white/[0.01] hover:bg-white/[0.03] border border-white/5 p-2.5 flex justify-between items-center transition-colors">
                          <div className="flex items-center space-x-2.5 min-w-0">
                            <span className={`px-1.5 py-0.5 text-[8px] font-bold border tracking-wider shrink-0 ${getPositionColor(player.category)}`}>
                              {player.category}
                            </span>
                            <div className="truncate">
                              <div className="text-[11px] font-serif italic text-white uppercase">{player.name}</div>
                              <div className="text-[8.5px] text-white/35 uppercase truncate">{player.role}</div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4 shrink-0 text-right">
                            <div>
                              <div className="text-[10px] text-white font-bold">{playerAvgRating} OVR</div>
                              <div className="text-[8px] text-emerald-400">€{player.marketValue}M</div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-[9.5px] text-white/30 italic text-center py-4 bg-black/20 border border-white/5">
                    No registry players linked to this squad yet. Keep shortlisting!
                  </p>
                )}
              </div>

              {/* Match-up Simulator Section */}
              <div className="border border-white/10 bg-[#0e100e] p-4 space-y-4">
                <h4 className="text-[9px] text-emerald-400 uppercase tracking-widest flex items-center gap-1.5 font-bold">
                  <Activity className="w-3.5 h-3.5" />
                  Tactical Match-up Simulator
                </h4>

                <div className="flex flex-col sm:flex-row gap-3 items-end">
                  <div className="flex-grow space-y-1.5">
                    <label className="text-[8.5px] text-white/40 uppercase tracking-wider block">Rival Squad</label>
                    <select
                      value={rivalId}
                      onChange={(e) => setRivalId(e.target.value)}
                      className="w-full bg-black border border-white/10 px-3 py-2 text-[10px] text-white/80 focus:outline-none focus:border-emerald-500/50 uppercase tracking-wider cursor-pointer"
                    >
                      <option value="">Select Opposition...</option>
                      {rivals.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>
                  
                  <button
                    onClick={handleSimulate}
                    disabled={!rivalId || (simResult && simResult.running)}
                    className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 disabled:bg-white/5 disabled:text-white/20 text-slate-950 font-bold px-4 py-2 uppercase text-[9.5px] flex items-center justify-center gap-1.5 tracking-wider transition-colors duration-250 cursor-pointer"
                  >
                    {simResult && simResult.running ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Simulating Engine</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Run Simulation</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Simulation Output */}
                {simResult && (
                  <div className="bg-black/60 border border-white/5 p-3.5 rounded-none space-y-2.5 font-mono text-[10px] animate-fade-in-up">
                    {simResult.running ? (
                      <div className="text-center py-4 text-white/35 animate-pulse uppercase tracking-widest text-[9px]">
                        Calculating tactical parameters & possession distributions...
                      </div>
                    ) : (
                      <>
                        <div className="flex justify-between items-center border-b border-white/5 pb-2 text-[11px] font-bold">
                          <span className="text-white">{club.name}</span>
                          <span className="text-emerald-400 bg-emerald-950/20 px-2 py-0.5 border border-emerald-500/10">
                            {simResult.homeGoals} — {simResult.awayGoals}
                          </span>
                          <span className="text-white/70">{CLUBS_DATA.find(c => c.id === rivalId)?.name}</span>
                        </div>
                        <div className="flex justify-between text-[9px] text-white/45">
                          <span>xG: {simResult.homeXG}</span>
                          <span>Predicted Scoreline</span>
                          <span>xG: {simResult.awayXG}</span>
                        </div>
                        <p className="text-[10px] text-white/60 leading-relaxed font-sans border-t border-white/5 pt-2">
                          {simResult.summary}
                        </p>
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Footer actions */}
            <div className="p-6 border-t border-white/10 bg-black/45 flex justify-end">
              <button
                onClick={onClose}
                className="px-5 py-3 border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all text-[10px] uppercase tracking-wider cursor-pointer"
              >
                Close Analysis
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
