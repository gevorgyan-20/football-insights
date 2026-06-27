/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Shield, TrendingUp, DollarSign, Users, Award } from 'lucide-react';
import { ClubProfile } from '../data/clubs';
import { INITIAL_TRANSFERS } from '../data/transfers';

interface ClubCardProps {
  club: ClubProfile;
  onClick: () => void;
  onAnalyze: () => void;
  isActive: boolean;
}

export default function ClubCard({ club, onClick, onAnalyze, isActive }: ClubCardProps) {
  // Dynamically calculate summer transfer expenditure from transfers ledger
  const totalSpending = useMemo(() => {
    return INITIAL_TRANSFERS
      .filter(t => t.newClub.toLowerCase() === club.name.toLowerCase())
      .reduce((sum, t) => sum + t.fee, 0);
  }, [club.name]);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={onClick}
      className={`relative bg-[#0e100e] border ${
        isActive ? 'border-emerald-500 shadow-[0_8px_25px_rgba(16,185,129,0.08)]' : 'border-white/10'
      } p-5 rounded-none flex flex-col justify-between transition-all duration-300 h-56 cursor-pointer group`}
    >
      {/* Club Color accent stripe */}
      <div 
        className="absolute top-0 left-0 w-full h-1" 
        style={{ backgroundColor: club.colors.primary }}
      />
      
      {/* Top Section */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-start">
          <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest">{club.league}</span>
          <span 
            className="w-2.5 h-2.5 rounded-full border border-white/25"
            style={{ backgroundColor: club.colors.primary }}
            title={`${club.name} colors`}
          />
        </div>

        <h3 className="text-xl font-serif italic text-white group-hover:text-emerald-400 transition-colors leading-tight">
          {club.name}
        </h3>

        <p className="text-[10px] font-mono text-white/50 leading-relaxed font-light line-clamp-2 mt-1 font-sans">
          {club.bio}
        </p>
      </div>

      {/* Attributes Area */}
      <div className="py-2.5 border-t border-b border-white/5 grid grid-cols-2 gap-2 text-[9px] font-mono text-white/60">
        <div className="flex items-center space-x-1.5 truncate">
          <Users className="w-3 h-3 text-emerald-400 flex-shrink-0" />
          <span className="truncate">COACH: <strong className="text-white font-bold">{club.manager || 'Arne Slot'}</strong></span>
        </div>
        <div className="flex items-center space-x-1.5 truncate">
          <Award className="w-3 h-3 text-emerald-400 flex-shrink-0" />
          <span className="truncate">SHAPE: <strong className="text-white font-bold">{club.primaryFormation}</strong></span>
        </div>
      </div>

      {/* Bottom Section: Summer outlay and analysis button */}
      <div className="pt-2 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[8px] font-mono text-white/35 uppercase tracking-widest">Est. Summer Outlay</span>
          <span className="text-lg font-serif font-light text-white leading-none pt-0.5">
            {totalSpending > 0 ? `€${totalSpending}M` : '€0M (Free / None)'}
          </span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onAnalyze();
          }}
          className="text-[9px] font-mono bg-emerald-950/40 hover:bg-emerald-500 hover:text-slate-950 text-emerald-400 border border-emerald-500/30 px-2.5 py-1.5 font-bold transition-all duration-200 uppercase tracking-wider cursor-pointer"
        >
          Analyze Squad
        </button>
      </div>
    </motion.div>
  );
}
