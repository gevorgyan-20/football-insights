/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React from 'react';
import { motion } from 'motion/react';
import { Globe, Shield, Zap, RefreshCw } from 'lucide-react';
import { ScoutingPlayer } from '../data/players';

interface PlayerCardProps {
  player: ScoutingPlayer;
  onClick: () => void;
}

export default function PlayerCard({ player, onClick }: PlayerCardProps) {
  // Helper colors for positions
  const getPositionBadgeClass = (category: ScoutingPlayer['category']) => {
    switch (category) {
      case 'GK': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'DF': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'MF': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'FW': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  // Compute average scouting rating
  const averageRating = Math.round(
    (player.stats.pace +
      player.stats.dribbling +
      player.stats.passing +
      player.stats.shooting +
      player.stats.defending +
      player.stats.physical) / 6
  );

  // Handle image error state
  const [imageError, setImageError] = React.useState(false);

  return (
    <motion.div
      layout
      whileHover={{ 
        y: -5,
        borderColor: 'rgba(16, 185, 129, 0.4)',
        boxShadow: '0 12px 30px -10px rgba(16, 185, 129, 0.12)'
      }}
      onClick={onClick}
      className="bg-[#0e100e] border border-white/10 p-5 rounded-none flex flex-col justify-between transition-all duration-300 relative group h-66 cursor-pointer"
    >
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/[0.015] to-transparent pointer-events-none" />

      {/* Top section: Badge and Rating */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className={`px-2 py-0.5 rounded-sm text-[8px] font-mono uppercase tracking-widest border ${getPositionBadgeClass(player.category)}`}>
            {player.category} • {player.role}
          </span>
          <div className="flex items-center space-x-1 font-mono text-[9px]">
            <span className="text-white/40">OVR:</span>
            <span className="text-emerald-400 font-bold">{averageRating}</span>
          </div>
        </div>

        {/* Player Name, Photo, and Club */}
        <div className="pt-2 flex items-center space-x-3.5">
          <div className="w-10 h-10 bg-black border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400 font-bold relative shrink-0 overflow-hidden">
            {!imageError && player.imageUrl ? (
              <img 
                src={player.imageUrl} 
                alt={player.name} 
                className="w-full h-full object-cover" 
                onError={() => setImageError(true)}
              />
            ) : (
              player.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
            )}
          </div>
          <div className="min-w-0">
            <h3 className="text-lg font-serif italic text-white group-hover:text-emerald-400 transition-colors line-clamp-1 leading-snug">
              {player.name}
            </h3>
            <span className="text-[9px] font-mono text-white/45 uppercase tracking-wider block">
              {player.club}
            </span>
          </div>
        </div>
      </div>

      {/* Center attributes section */}
      <div className="py-3 border-y border-white/5 flex flex-wrap gap-1">
        {player.keyAttributes.map((attr, idx) => (
          <span key={idx} className="bg-white/[0.02] border border-white/5 px-2 py-0.5 text-[8px] font-mono text-white/60 uppercase">
            {attr}
          </span>
        ))}
      </div>

      {/* Bottom section: Value and Nationality */}
      <div className="pt-3 flex items-end justify-between">
        <div className="flex flex-col">
          <span className="text-[8px] font-mono text-white/35 uppercase tracking-widest">Market Value</span>
          <span className="text-2xl font-serif font-light text-white tracking-tight leading-none pt-0.5">
            €{player.marketValue}M
          </span>
        </div>

        <div className="flex flex-col items-end text-right">
          <span className="text-[8px] font-mono text-white/35 uppercase tracking-widest mb-1">Country</span>
          <span className="text-[9px] font-mono text-white/70 uppercase flex items-center gap-1">
            <Globe className="w-3 h-3 text-emerald-500/70" />
            {player.nationality}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
