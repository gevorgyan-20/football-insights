/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PlayerNode, PlayerCategory } from '../types/tactical';
import { Shield, Zap, Crosshair, HelpCircle, GripHorizontal } from 'lucide-react';

interface FootballPitchProps {
  players: PlayerNode[];
  selectedPlayerId: string | null;
  onSelectPlayer: (player: PlayerNode) => void;
  sandboxMode: boolean;
  onPlayerMove: (id: string, x: number, y: number) => void;
  activeOverlay: 'none' | 'halfspaces' | 'channels' | 'pressing';
}

export default function FootballPitch({
  players,
  selectedPlayerId,
  onSelectPlayer,
  sandboxMode,
  onPlayerMove,
  activeOverlay,
}: FootballPitchProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoveredPlayerId, setHoveredPlayerId] = useState<string | null>(null);

  // Constants mapping 0-100 percentages to our SVG width (800) and height (1100)
  // playable pitch coordinates range from X: [40, 760] and Y: [40, 1060] (40px margins)
  const PITCH_WIDTH = 800;
  const PITCH_HEIGHT = 1100;
  const MARGIN = 40;
  const PLAYABLE_W = PITCH_WIDTH - MARGIN * 2; // 720
  const PLAYABLE_H = PITCH_HEIGHT - MARGIN * 2; // 1020

  const getActualX = (pctX: number) => MARGIN + (pctX / 100) * PLAYABLE_W;
  const getActualY = (pctY: number) => MARGIN + (100 - pctY) / 100 * PLAYABLE_H; // y=100 is opponent goal (top), y=0 is defensive goal (bottom)

  const handlePointerDown = (player: PlayerNode, e: React.PointerEvent) => {
    if (!sandboxMode) {
      onSelectPlayer(player);
      return;
    }

    e.preventDefault();
    onSelectPlayer(player);

    const svg = svgRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();

    const handlePointerMove = (moveEvent: PointerEvent) => {
      // Calculate coordinates relative to the SVG bounding box
      const relX = ((moveEvent.clientX - rect.left) / rect.width) * PITCH_WIDTH;
      const relY = ((moveEvent.clientY - rect.top) / rect.height) * PITCH_HEIGHT;

      // Map back to percentages
      let pctX = ((relX - MARGIN) / PLAYABLE_W) * 100;
      let pctY = 100 - ((relY - MARGIN) / PLAYABLE_H) * 100;

      // Constrain within pitch boundaries [0, 100]
      pctX = Math.max(0, Math.min(100, pctX));
      pctY = Math.max(0, Math.min(100, pctY));

      onPlayerMove(player.id, pctX, pctY);
    };

    const handlePointerUp = () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  // Helper to categorize category icons
  const getCategoryIcon = (category: PlayerCategory) => {
    switch (category) {
      case 'GK':
        return <HelpCircle className="w-3 h-3 text-emerald-400" id="icon-gk" />;
      case 'DF':
        return <Shield className="w-3 h-3 text-blue-400" id="icon-df" />;
      case 'MF':
        return <Zap className="w-3 h-3 text-amber-400" id="icon-mf" />;
      case 'FW':
        return <Crosshair className="w-3 h-3 text-red-400" id="icon-fw" />;
    }
  };

  // Groups of players for drawing visual links
  const defenders = players.filter(p => p.category === 'DF').sort((a, b) => a.x - b.x);
  const midfielders = players.filter(p => p.category === 'MF').sort((a, b) => a.x - b.x);
  const forwards = players.filter(p => p.category === 'FW').sort((a, b) => a.x - b.x);

  return (
    <div className="relative w-full aspect-[8/11] bg-[#050605] rounded-sm border border-white/10 shadow-xl overflow-hidden select-none" id="tactical-pitch-container">
      {/* Absolute Header Overlay */}
      <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10 pointer-events-none" id="pitch-overlay-header">
        <div className="flex items-center space-x-2 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded-sm border border-white/10 shadow-md">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-[9px] font-mono tracking-widest uppercase text-white/60">Tactical Pitch Visualization</span>
        </div>
        {sandboxMode && (
          <div className="flex items-center space-x-2 bg-emerald-950/40 backdrop-blur-md px-3 py-1.5 rounded-sm border border-emerald-500/30 text-emerald-400 shadow-md animate-pulse">
            <GripHorizontal className="w-3 h-3" />
            <span className="text-[9px] font-mono tracking-wider uppercase">Sandbox Mode: Drag Nodes</span>
          </div>
        )}
      </div>

      <svg
        ref={svgRef}
        viewBox={`0 0 ${PITCH_WIDTH} ${PITCH_HEIGHT}`}
        className="w-full h-full"
        style={{ touchAction: 'none' }}
        id="football-pitch-svg"
      >
        <defs>
          {/* Pitch Outer Shadow / Vignette */}
          <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
            <stop offset="60%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.9" />
          </radialGradient>

          {/* Player Glow Gradients */}
          <radialGradient id="player-glow-selected" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="50%" stopColor="#10b981" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </radialGradient>

          <radialGradient id="player-glow-hover" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>

          {/* Tactical Overlay Patterns */}
          <pattern id="diagonal-stripes" width="40" height="40" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="40" stroke="#10b981" strokeWidth="1.5" strokeOpacity="0.1" />
          </pattern>
        </defs>

        {/* 1. Base Pitch Grass Pattern (Alternating Minimal Stripes) */}
        <g id="pitch-background-stripes">
          {Array.from({ length: 10 }).map((_, i) => {
            const stripeHeight = PLAYABLE_H / 10;
            const yPos = MARGIN + i * stripeHeight;
            const fill = i % 2 === 0 ? 'fill-white/[0.02]' : 'fill-transparent';
            return (
              <rect
                key={i}
                x={MARGIN}
                y={yPos}
                width={PLAYABLE_W}
                height={stripeHeight}
                className={`${fill} transition-all duration-500`}
              />
            );
          })}
          {/* Subtle outer border */}
          <rect
            x={MARGIN}
            y={MARGIN}
            width={PLAYABLE_W}
            height={PLAYABLE_H}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="1.5"
            id="pitch-border"
          />
        </g>

        {/* 2. Tactical Overlay Zones (Half-spaces, Wing Channels, Pressing Zones) */}
        <AnimatePresence>
          {activeOverlay === 'halfspaces' && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              id="overlay-halfspaces"
            >
              <rect
                x={180}
                y={MARGIN}
                width={120}
                height={PLAYABLE_H}
                fill="#10b981"
                fillOpacity="0.04"
                stroke="#10b981"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.2"
              />
              <rect
                x={500}
                y={MARGIN}
                width={120}
                height={PLAYABLE_H}
                fill="#10b981"
                fillOpacity="0.04"
                stroke="#10b981"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.2"
              />
              <text x={240} y={150} fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.6" letterSpacing="1">LEFT HALF-SPACE</text>
              <text x={560} y={150} fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.6" letterSpacing="1">RIGHT HALF-SPACE</text>
              <text x={240} y={970} fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.6" letterSpacing="1">LEFT HALF-SPACE</text>
              <text x={560} y={970} fill="#34d399" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.6" letterSpacing="1">RIGHT HALF-SPACE</text>
            </motion.g>
          )}

          {activeOverlay === 'channels' && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              id="overlay-channels"
            >
              {/* Left Flank */}
              <rect
                x={MARGIN}
                y={MARGIN}
                width={140}
                height={PLAYABLE_H}
                fill="#ffffff"
                fillOpacity="0.02"
                stroke="#ffffff"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeOpacity="0.1"
              />
              {/* Right Flank */}
              <rect
                x={620}
                y={MARGIN}
                width={140}
                height={PLAYABLE_H}
                fill="#ffffff"
                fillOpacity="0.02"
                stroke="#ffffff"
                strokeWidth="1"
                strokeDasharray="4 4"
                strokeOpacity="0.1"
              />
              {/* Central Channel */}
              <rect
                x={300}
                y={MARGIN}
                width={200}
                height={PLAYABLE_H}
                fill="#ffffff"
                fillOpacity="0.01"
                stroke="#ffffff"
                strokeWidth="0.75"
                strokeDasharray="6 6"
                strokeOpacity="0.07"
              />
              <text x={110} y={550} fill="#ffffff" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(-90 110 550)" opacity="0.5" letterSpacing="1">LEFT WING CHANNEL</text>
              <text x={690} y={550} fill="#ffffff" fontSize="10" fontFamily="monospace" textAnchor="middle" transform="rotate(90 690 550)" opacity="0.5" letterSpacing="1">RIGHT WING CHANNEL</text>
              <text x={400} y={550} fill="#ffffff" fontSize="10" fontFamily="monospace" textAnchor="middle" opacity="0.4" letterSpacing="1">CENTRAL SECTOR</text>
            </motion.g>
          )}

          {activeOverlay === 'pressing' && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              id="overlay-pressing"
            >
              <rect
                x={MARGIN}
                y={MARGIN}
                width={PLAYABLE_W}
                height={PLAYABLE_H * 0.35}
                fill="url(#diagonal-stripes)"
                stroke="#10b981"
                strokeWidth="1"
                strokeDasharray="3 3"
                strokeOpacity="0.15"
              />
              <rect
                x={MARGIN}
                y={MARGIN}
                width={PLAYABLE_W}
                height={PLAYABLE_H * 0.35}
                fill="#10b981"
                fillOpacity="0.01"
              />
              <text x={400} y={220} fill="#10b981" fontSize="11" fontFamily="monospace" textAnchor="middle" fontWeight="bold" letterSpacing="3" opacity="0.7">HIGH ENGAGEMENT PRESS ZONE</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* 3. Core Pitch Marking Lines (Subtle Minimalist Glowing Lines) */}
        <g id="pitch-markings" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" fill="none">
          {/* Halfway line */}
          <line x1={MARGIN} y1={550} x2={PITCH_WIDTH - MARGIN} y2={550} />
          
          {/* Center circle */}
          <circle cx={400} cy={550} r={90} />
          <circle cx={400} cy={550} r={3} fill="rgba(255,255,255,0.15)" />

          {/* Bottom Penalty Box */}
          <rect x={180} y={MARGIN} width={440} height={200} />
          {/* Bottom 6-yard box */}
          <rect x={300} y={MARGIN} width={200} height={60} />
          {/* Bottom penalty spot */}
          <circle cx={400} cy={170} r={3} fill="rgba(255,255,255,0.15)" />
          {/* Bottom penalty arc */}
          <path d="M 318.5,240 A 90,90 0 0,0 481.5,240" />

          {/* Top Penalty Box */}
          <rect x={180} y={1100 - MARGIN - 200} width={440} height={200} />
          {/* Top 6-yard box */}
          <rect x={300} y={1100 - MARGIN - 60} width={200} height={60} />
          {/* Top penalty spot */}
          <circle cx={400} cy={930} r={3} fill="rgba(255,255,255,0.15)" />
          {/* Top penalty arc */}
          <path d="M 318.5,860 A 90,90 0 0,1 481.5,860" />

          {/* Corner arcs */}
          <path d="M 60,40 A 20,20 0 0,1 40,60" />
          <path d="M 740,40 A 20,20 0 0,1 760,60" />
          <path d="M 40,1040 A 20,20 0 0,1 60,1060" />
          <path d="M 760,1040 A 20,20 0 0,1 740,1060" />

          {/* Goals */}
          <rect x={340} y={20} width={120} height={20} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <rect x={340} y={1060} width={120} height={20} stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
        </g>

        {/* 4. Dynamic Structure Lines connecting Tactical Positions (Inter-player relations) */}
        {!sandboxMode && (
          <g id="tactical-connections" strokeDasharray="2 3">
            {/* 4.1 Defensive compactness line */}
            {defenders.length >= 3 && (
              <motion.path
                layoutId="defense-line"
                d={`M ${defenders.map(d => `${getActualX(d.x)},${getActualY(d.y)}`).join(' L ')}`}
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.25"
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
              />
            )}

            {/* 4.2 Midfield Control Shape */}
            {midfielders.length >= 3 && (
              <motion.path
                layoutId="midfield-shape"
                d={`M ${midfielders.map(m => `${getActualX(m.x)},${getActualY(m.y)}`).join(' L ')} Z`}
                fill="rgba(255,255,255,0.01)"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.25"
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
              />
            )}

            {/* 4.3 Attacking Width Line */}
            {forwards.length >= 2 && (
              <motion.path
                layoutId="attack-line"
                d={`M ${forwards.map(f => `${getActualX(f.x)},${getActualY(f.y)}`).join(' L ')}`}
                fill="none"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth="1.25"
                transition={{ type: 'spring', stiffness: 70, damping: 15 }}
              />
            )}
          </g>
        )}

        {/* 5. Animated Player Nodes */}
        <g id="players-layer">
          {players.map((player) => {
            const actualX = getActualX(player.x);
            const actualY = getActualY(player.y);
            const isSelected = selectedPlayerId === player.id;
            const isHovered = hoveredPlayerId === player.id;

            return (
              <g
                key={player.id}
                onPointerDown={(e) => handlePointerDown(player, e)}
                onMouseEnter={() => setHoveredPlayerId(player.id)}
                onMouseLeave={() => setHoveredPlayerId(null)}
                className={`cursor-pointer ${sandboxMode ? 'cursor-grab active:cursor-grabbing' : ''}`}
                id={`player-group-${player.id}`}
              >
                {/* Glowing Rings underneath */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.circle
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                      cx={actualX}
                      cy={actualY}
                      r={30}
                      fill="url(#player-glow-selected)"
                      pointerEvents="none"
                    />
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {isHovered && !isSelected && (
                    <motion.circle
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1.2, opacity: 0.5 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      cx={actualX}
                      cy={actualY}
                      r={26}
                      fill="url(#player-glow-hover)"
                      pointerEvents="none"
                    />
                  )}
                </AnimatePresence>

                {/* Main Player Circle (glowing border) */}
                <motion.g
                  animate={{ x: actualX, y: actualY }}
                  transition={{
                    type: 'spring',
                    stiffness: 80,
                    damping: 17,
                    mass: 0.9,
                  }}
                  id={`player-node-${player.id}`}
                >
                  {/* Outer ring */}
                  <circle
                    cx={0}
                    cy={0}
                    r={18}
                    className={`transition-colors duration-300 ${
                      isSelected
                        ? 'fill-emerald-500 stroke-emerald-300'
                        : isHovered
                        ? 'fill-[#0e100e] stroke-white/60'
                        : player.category === 'GK'
                        ? 'fill-[#050605] stroke-emerald-500/80'
                        : player.category === 'DF'
                        ? 'fill-[#050605] stroke-blue-500/80'
                        : player.category === 'MF'
                        ? 'fill-[#050605] stroke-amber-500/80'
                        : 'fill-[#050605] stroke-red-500/80'
                    }`}
                    strokeWidth={isSelected ? 3 : 1.5}
                  />

                  {/* Player Number */}
                  <text
                    cx={0}
                    cy={0}
                    y={4}
                    textAnchor="middle"
                    className={`text-[10px] font-bold font-mono select-none pointer-events-none transition-colors duration-300 ${
                      isSelected ? 'fill-black font-black' : 'fill-white'
                    }`}
                  >
                    {player.number}
                  </text>

                  {/* Category Pill Tag */}
                  <g transform="translate(0, -24)">
                    <rect
                      x={-13}
                      y={-5}
                      width={26}
                      height={10}
                      rx={2}
                      className={`transition-colors duration-300 ${
                        isSelected ? 'fill-emerald-400/20 stroke-emerald-400' : 'fill-black stroke-white/10'
                      }`}
                      strokeWidth="0.5"
                    />
                    <text
                      x={0}
                      y={2.5}
                      fontSize="6.5"
                      fontFamily="monospace"
                      textAnchor="middle"
                      className={`font-semibold ${isSelected ? 'fill-emerald-400' : 'fill-white/50'}`}
                    >
                      {player.category}
                    </text>
                  </g>

                  {/* Player Name Tag (Minimal card/pill) */}
                  <g transform="translate(0, 28)">
                    <rect
                      x={-50}
                      y={-8}
                      width={100}
                      height={16}
                      rx={2}
                      className={`transition-colors duration-300 ${
                        isSelected
                          ? 'fill-emerald-950/90 stroke-emerald-500/30'
                          : 'fill-black/90 stroke-white/10'
                      }`}
                      strokeWidth="1"
                    />
                    <text
                      x={0}
                      y={2}
                      textAnchor="middle"
                      className={`text-[8.5px] font-sans tracking-wide pointer-events-none transition-colors duration-300 ${
                        isSelected ? 'fill-emerald-300 font-bold' : 'fill-white/80'
                      }`}
                    >
                      {player.name}
                    </text>
                  </g>

                  {/* Role label beneath Name */}
                  <g transform="translate(0, 44)">
                    <text
                      x={0}
                      y={0}
                      textAnchor="middle"
                      className={`text-[7px] uppercase tracking-wider font-semibold opacity-75 pointer-events-none ${
                        isSelected ? 'fill-emerald-400' : 'fill-white/40 font-mono'
                      }`}
                    >
                      {player.role}
                    </text>
                  </g>
                </motion.g>
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

