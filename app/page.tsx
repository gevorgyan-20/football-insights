/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FORMATIONS } from './data/formations';
import { PlayerNode, TacticalFormation } from './types/tactical';
import FootballPitch from './components/FootballPitch';
import TacticalControls from './components/TacticalControls';
import EditorialPanel from './components/EditorialPanel';
import TransferTracker from './components/TransferTracker';
import MatchTimeline from './components/MatchTimeline';
import { CHAMPIONS_LEAGUE_EVENTS } from './data/matchEvents';
import { INITIAL_TRANSFERS } from './data/transfers';
import { Newspaper, Clock, TrendingUp, RefreshCw, Flame, Award, ChevronRight, Share2, Compass } from 'lucide-react';
import AppShell from './components/AppShell';
import StatsBanner from './components/StatsBanner';
import LiveMatchPulse from './components/LiveMatchPulse';

export default function Page() {
  // 1. Core State
  const [activeView, setActiveView] = useState<'pitch' | 'transfers' | 'timeline'>('pitch');
  const [activeFormationId, setActiveFormationId] = useState<string>(FORMATIONS[0].id);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);
  const [sandboxMode, setSandboxMode] = useState<boolean>(false);
  
  // Track player coordinates locally. This allows real-time sandbox dragging and resets.
  const [currentPlayers, setCurrentPlayers] = useState<PlayerNode[]>(
    FORMATIONS[0].players
  );

  // Active overlays and match scenario states
  const [activeOverlay, setActiveOverlay] = useState<'none' | 'halfspaces' | 'channels' | 'pressing'>('none');
  const [activeScenario, setActiveScenario] = useState<'standard' | 'buildup' | 'pressing' | 'lowblock'>('standard');

  const activeFormation = FORMATIONS.find((f) => f.id === activeFormationId) || FORMATIONS[0];

  // 2. Synchronize players when changing formation
  useEffect(() => {
    const formation = FORMATIONS.find((f) => f.id === activeFormationId) || FORMATIONS[0];
    setCurrentPlayers(JSON.parse(JSON.stringify(formation.players)));
    setSelectedPlayerId(null);
    setActiveScenario('standard');
  }, [activeFormationId]);

  // 3. Reset Sandbox / Coordinates to default
  const handleResetFormation = () => {
    const formation = FORMATIONS.find((f) => f.id === activeFormationId) || FORMATIONS[0];
    setCurrentPlayers(JSON.parse(JSON.stringify(formation.players)));
    setActiveScenario('standard');
    setSelectedPlayerId(null);
  };

  // 4. Handle manual player dragging in sandbox mode
  const handlePlayerMove = (id: string, newX: number, newY: number) => {
    setCurrentPlayers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, x: newX, y: newY } : p))
    );
  };

  // 4.1. Handle match timeline event focus sync
  const handleEventFocus = (tacticalStateId: string) => {
    if (['standard', 'buildup', 'pressing', 'lowblock'].includes(tacticalStateId)) {
      setActiveScenario(tacticalStateId as any);
      
      // Sync beautiful overlays dynamically
      if (tacticalStateId === 'buildup') {
        setActiveOverlay('channels');
      } else if (tacticalStateId === 'pressing') {
        setActiveOverlay('pressing');
      } else if (tacticalStateId === 'lowblock') {
        setActiveOverlay('halfspaces');
      } else {
        setActiveOverlay('none');
      }
    }
  };

  // 5. Calculate real-time dynamic stats based on actual player node coordinates (Sandbox Mode)
  const calculateDynamicStats = (players: PlayerNode[]) => {
    if (players.length === 0) return activeFormation.teamStats;

    // Filter out goalkeeper for tactical line calculations
    const outfieldPlayers = players.filter(p => p.category !== 'GK');
    if (outfieldPlayers.length === 0) return activeFormation.teamStats;

    const xs = outfieldPlayers.map(p => p.x);
    const ys = outfieldPlayers.map(p => p.y);

    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    // Compactness: inversely proportional to standard deviation or range of Y (vertical line depth)
    // Squeezed central block translates to higher compactness
    const yRange = maxY - minY;
    let dynamicCompactness = Math.round(105 - yRange * 1.1);
    dynamicCompactness = Math.max(15, Math.min(99, dynamicCompactness));

    // Width: proportional to range of X coordinates (outer flank distance)
    const xRange = maxX - minX;
    let dynamicWidth = Math.round(xRange * 1.15);
    dynamicWidth = Math.max(20, Math.min(99, dynamicWidth));

    // Pressing Height: proportional to average Y position of midfield and forward players
    const averageY = outfieldPlayers.reduce((acc, curr) => acc + curr.y, 0) / outfieldPlayers.length;
    let dynamicPressingHeight = Math.round(averageY);
    dynamicPressingHeight = Math.max(10, Math.min(99, dynamicPressingHeight));

    // Verticality: changes slightly based on forward striker height
    const forwards = outfieldPlayers.filter(p => p.category === 'FW');
    const avgForwardY = forwards.length > 0 
      ? forwards.reduce((acc, curr) => acc + curr.y, 0) / forwards.length 
      : 50;
    let dynamicVerticality = Math.round(activeFormation.teamStats.verticality + (avgForwardY - 70) * 0.5);
    dynamicVerticality = Math.max(25, Math.min(95, dynamicVerticality));

    return {
      compactness: dynamicCompactness,
      width: dynamicWidth,
      pressingHeight: dynamicPressingHeight,
      verticality: dynamicVerticality,
    };
  };

  // 6. Dynamic Scenario positions calculator
  const getModifiedPlayers = (players: PlayerNode[], scenario: string): PlayerNode[] => {
    if (scenario === 'standard') return players;

    return players.map((p) => {
      let { x, y } = p;

      if (scenario === 'buildup') {
        // Phase 1 Build-up
        if (p.category === 'GK') {
          y = 15; // Goalkeeper moves up to receive
        } else if (p.category === 'DF') {
          if (p.role.includes('Center') || p.role.includes('Stopper') || p.role.includes('Cover') || p.role.includes('Sweeper')) {
            // Split centerbacks wide
            if (x < 50) x = Math.max(22, x - 15);
            else if (x > 50) x = Math.min(78, x + 15);
            y = Math.max(14, y - 4);
          } else {
            // Fullbacks push high and wide
            if (x < 50) x = 12;
            else x = 88;
            y = Math.min(62, y + 20);
          }
        } else if (p.category === 'MF') {
          if (p.role.includes('Deep') || p.role.includes('Anchor') || p.role.includes('Regista') || p.role.includes('Pivot')) {
            // Deep pivots drop level with defensive splits
            y = 30;
            x = 50;
          } else {
            y = Math.min(74, y + 12);
          }
        } else if (p.category === 'FW') {
          y = Math.min(96, y + 8);
        }
      } else if (scenario === 'pressing') {
        // High pressing / block pushes up aggressively
        if (p.category === 'GK') {
          y = 18;
        } else if (p.category === 'DF') {
          y = Math.min(58, y + 26);
          if (x < 50) x += 4;
          else if (x > 50) x -= 4;
        } else if (p.category === 'MF') {
          y = Math.min(78, y + 22);
        } else if (p.category === 'FW') {
          y = Math.min(97, y + 10);
        }
      } else if (scenario === 'lowblock') {
        // Defensive low block (everyone drops deep and compresses narrow)
        if (p.category === 'GK') {
          y = 7;
        } else if (p.category === 'DF') {
          y = Math.max(15, y - 10);
          if (x < 45) x += 8;
          else if (x > 55) x -= 8;
        } else if (p.category === 'MF') {
          y = Math.max(26, y - 16);
          if (x < 45) x += 10;
          else if (x > 55) x -= 10;
        } else if (p.category === 'FW') {
          y = Math.max(48, y - 24);
          if (x < 45) x += 8;
          else if (x > 55) x -= 8;
        }
      }

      return { ...p, x, y };
    });
  };

  const activePlayers = sandboxMode 
    ? currentPlayers 
    : getModifiedPlayers(currentPlayers, activeScenario);

  const activeTeamStats = sandboxMode 
    ? calculateDynamicStats(currentPlayers) 
    : activeFormation.teamStats;

  const selectedPlayer = activePlayers.find(p => p.id === selectedPlayerId) || null;

  // 7. Save / Load custom formation to localStorage
  const [hasSavedFormation, setHasSavedFormation] = useState(false);

  const checkSavedFormation = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`saved_formation_${activeFormationId}`);
      setHasSavedFormation(!!saved);
    }
  };

  useEffect(() => {
    checkSavedFormation();
  }, [activeFormationId]);

  const handleSaveFormation = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(`saved_formation_${activeFormationId}`, JSON.stringify(currentPlayers));
      setHasSavedFormation(true);
      
      const event = new CustomEvent('show-scouting-toast', {
        detail: {
          title: 'Layout Saved',
          message: `Custom player coordinates saved for ${activeFormation.name}.`,
          type: 'success'
        }
      });
      window.dispatchEvent(event);
    }
  };

  const handleLoadFormation = () => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`saved_formation_${activeFormationId}`);
      if (saved) {
        setCurrentPlayers(JSON.parse(saved));
        setSandboxMode(true); // Force sandbox mode on to show custom layout
        
        const event = new CustomEvent('show-scouting-toast', {
          detail: {
            title: 'Layout Restored',
            message: `Loaded custom positions for ${activeFormation.name}.`,
            type: 'info'
          }
        });
        window.dispatchEvent(event);
      }
    }
  };

  return (
    <AppShell>
      {/* Global Stats Banner */}
      <StatsBanner />

      {/* Tab Switcher & Quick Stats Bar in home view */}
      <div className="flex flex-col sm:flex-row justify-between items-center border-b border-white/10 pb-6 gap-4 mb-8 mt-8">
        {/* Elegant Tab Switcher */}
        <div className="flex bg-white/5 p-1 border border-white/10 rounded-sm font-mono text-[9.5px]">
          <button
            onClick={() => setActiveView('pitch')}
            className={`px-4 py-1.5 uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
              activeView === 'pitch'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
            id="tab-tactical-pitch"
          >
            Tactical Pitch
          </button>
          <button
            onClick={() => setActiveView('timeline')}
            className={`px-4 py-1.5 uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
              activeView === 'timeline'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
            id="tab-match-story"
          >
            Match Story
          </button>
          <button
            onClick={() => setActiveView('transfers')}
            className={`px-4 py-1.5 uppercase tracking-[0.15em] transition-all duration-300 cursor-pointer ${
              activeView === 'transfers'
                ? 'bg-emerald-500 text-slate-950 font-bold'
                : 'text-white/50 hover:text-white'
            }`}
            id="tab-transfer-market"
          >
            Transfer Ledger
          </button>
        </div>

        {/* Quick Stats Banner based on current active view */}
        {activeView === 'pitch' ? (
          <div className="flex items-center space-x-6 text-[10px] font-mono text-white/60 bg-white/[0.03] px-4 py-2.5 rounded-none border border-white/10" id="quick-indicators-banner">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>COMPACTNESS: <strong className="text-white font-bold">{activeTeamStats.compactness}%</strong></span>
            </div>
            <div className="hidden sm:flex items-center space-x-2 border-l border-white/10 pl-6">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>WIDTH: <strong className="text-white font-bold">{activeTeamStats.width}%</strong></span>
            </div>
            <div className="flex items-center space-x-2 border-l border-white/10 pl-6">
              <Flame className="w-3.5 h-3.5 text-emerald-400" />
              <span>MODE: <strong className="text-white font-bold uppercase">{sandboxMode ? 'Sandbox' : activeScenario}</strong></span>
            </div>
          </div>
        ) : activeView === 'timeline' ? (
          <div className="flex items-center space-x-6 text-[10px] font-mono text-white/60 bg-white/[0.03] px-4 py-2.5 rounded-none border border-white/10" id="quick-indicators-banner">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>STORY LIVE TRACKING</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2 border-l border-white/10 pl-6">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>SCENARIO: <strong className="text-white font-bold uppercase">{activeScenario}</strong></span>
            </div>
          </div>
        ) : (
          <div className="flex items-center space-x-6 text-[10px] font-mono text-white/60 bg-white/[0.03] px-4 py-2.5 rounded-none border border-white/10" id="quick-indicators-banner">
            <div className="flex items-center space-x-2">
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>DEALS INDEXED</span>
            </div>
            <div className="hidden sm:flex items-center space-x-2 border-l border-white/10 pl-6">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>UTC TIME: <strong className="text-white font-bold">18:08</strong></span>
            </div>
          </div>
        )}
      </div>

      {/* Main Dashboard Body */}
      <AnimatePresence mode="wait">
        {activeView === 'pitch' ? (
          <motion.div
            key="pitch-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            id="dashboard-grid"
          >
            {/* Column A: Interactive Pitch & System Controls (lg:col-span-7) */}
            <section className="lg:col-span-7 space-y-6 flex flex-col" id="pitch-controls-column">
              {/* Interactive Football Pitch Container */}
              <div className="w-full relative" id="pitch-container-wrapper">
                <FootballPitch
                  players={activePlayers}
                  selectedPlayerId={selectedPlayerId}
                  onSelectPlayer={(p) => setSelectedPlayerId(p.id)}
                  sandboxMode={sandboxMode}
                  onPlayerMove={handlePlayerMove}
                  activeOverlay={activeOverlay}
                />
              </div>

              {/* Tactical System Controls Panel */}
              <TacticalControls
                formations={FORMATIONS}
                activeFormationId={activeFormationId}
                onChangeFormation={setActiveFormationId}
                sandboxMode={sandboxMode}
                onToggleSandbox={() => {
                  setSandboxMode(!sandboxMode);
                  if (sandboxMode) {
                    // transitioning out of sandbox: reset positions
                    handleResetFormation();
                  }
                }}
                onResetFormation={handleResetFormation}
                activeOverlay={activeOverlay}
                onChangeOverlay={setActiveOverlay}
                activeScenario={activeScenario}
                onChangeScenario={setActiveScenario}
                onSaveFormation={handleSaveFormation}
                onLoadFormation={handleLoadFormation}
                hasSavedFormation={hasSavedFormation}
              />
            </section>

            {/* Column B: Editorial Journal Column & Interactive Scout Cards (lg:col-span-5) */}
            <section className="lg:col-span-5 border-l border-white/10 lg:pl-10 space-y-8" id="editorial-column">
              <EditorialPanel
                formation={{
                  ...activeFormation,
                  teamStats: activeTeamStats // pass dynamically computed stats!
                }}
                selectedPlayer={selectedPlayer}
                onClearPlayer={() => setSelectedPlayerId(null)}
              />
              {/* Live Match Pulse Widget */}
              <LiveMatchPulse />
            </section>
          </motion.div>
        ) : activeView === 'timeline' ? (
          <motion.div
            key="timeline-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
            id="timeline-view-container"
          >
            {/* Column A: Interactive Pitch (Sticky) */}
            <section className="lg:col-span-5 lg:sticky lg:top-28 space-y-6 flex flex-col" id="timeline-sticky-pitch">
              <div className="w-full relative" id="pitch-container-wrapper-timeline">
                <FootballPitch
                  players={activePlayers}
                  selectedPlayerId={selectedPlayerId}
                  onSelectPlayer={(p) => setSelectedPlayerId(p.id)}
                  sandboxMode={false} // lock dragging during match story
                  onPlayerMove={handlePlayerMove}
                  activeOverlay={activeOverlay}
                />
              </div>

              {/* Tactical HUD inside Match Story view */}
              <div className="border border-white/10 bg-white/[0.02] p-5 font-mono text-xs rounded-none" id="timeline-tactical-hud">
                <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider mb-2.5">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Active Tactical HUD</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-3.5 text-[10px]">
                  <div className="bg-white/[0.02] p-2 border border-white/5">
                    <span className="text-white/45 text-[8px] uppercase tracking-wider">ACTIVE STATE:</span>
                    <div className="text-white font-bold mt-0.5 uppercase tracking-wide">{activeScenario}</div>
                  </div>
                  <div className="bg-white/[0.02] p-2 border border-white/5">
                    <span className="text-white/45 text-[8px] uppercase tracking-wider">OVERLAY ZONE:</span>
                    <div className="text-white font-bold mt-0.5 uppercase tracking-wide">{activeOverlay === 'none' ? 'OFF' : activeOverlay}</div>
                  </div>
                </div>
                <p className="text-[10px] text-white/50 leading-relaxed font-light font-sans">
                  The tactical canvas automatically updates and animates player node coordinates as you scroll through the match story ledger. Click any ledger card to snap instantly.
                </p>
              </div>
            </section>

            {/* Column B: Scrollable Timeline list */}
            <section className="lg:col-span-7 border-l border-white/10 lg:pl-10" id="timeline-scroll-column">
              <MatchTimeline 
                events={CHAMPIONS_LEAGUE_EVENTS}
                onEventFocus={handleEventFocus}
              />
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="transfers-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            id="transfers-container"
          >
            <TransferTracker initialTransfers={INITIAL_TRANSFERS} />
          </motion.div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
