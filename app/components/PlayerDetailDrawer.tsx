/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Globe, DollarSign, Award, ShieldAlert, Check, Plus, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { ScoutingPlayer } from '../data/players';

interface PlayerDetailDrawerProps {
  isOpen: boolean;
  player: ScoutingPlayer | null;
  onClose: () => void;
  isInWatchlist: boolean;
  onToggleWatchlist: () => void;
}

export default function PlayerDetailDrawer({
  isOpen,
  player,
  onClose,
  isInWatchlist,
  onToggleWatchlist
}: PlayerDetailDrawerProps) {
  const [mounted, setMounted] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setImageError(false);
  }, [player]);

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
      if (scrollY) window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.left = '';
      document.body.style.right = '';
      document.body.style.overflow = '';
      if (scrollY) window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
    };
  }, [isOpen, mounted]);

  if (!player || !mounted) return null;

  // Position label helpers
  const getCategoryName = (cat: ScoutingPlayer['category']) => {
    switch (cat) {
      case 'GK': return 'Goalkeeper';
      case 'DF': return 'Defender';
      case 'MF': return 'Midfielder';
      case 'FW': return 'Forward';
    }
  };

  // Stat color code helpers
  const getStatColor = (val: number) => {
    if (val >= 90) return 'bg-emerald-500';
    if (val >= 80) return 'bg-teal-500';
    if (val >= 70) return 'bg-amber-500';
    return 'bg-blue-500';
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

          {/* Slide-in Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className="fixed top-0 bottom-0 right-0 w-full max-w-lg h-[100dvh] max-h-[100dvh] bg-[#0A0A0A] border-l border-white/10 shadow-2xl z-50 flex flex-col font-mono text-xs"
          >
            {/* Header Area */}
            <div className="p-6 md:p-8 border-b border-white/10">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 bg-black border border-white/10 flex items-center justify-center font-mono text-xs text-emerald-400 font-bold relative shrink-0 overflow-hidden">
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
                  <div>
                    <span className="text-[9px] text-emerald-400 uppercase tracking-widest block mb-1">Scouting Intel Report</span>
                    <h2 className="text-2xl md:text-3xl font-serif italic text-white uppercase leading-none">
                      {player.name}
                    </h2>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 border border-white/10 hover:border-white/20 text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Quick stats tags */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/[0.02] border border-white/5 p-3 text-center">
                  <span className="text-[8px] text-white/30 uppercase block mb-1">Position</span>
                  <span className="text-white font-bold tracking-wide">{getCategoryName(player.category)}</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-3 text-center">
                  <span className="text-[8px] text-white/30 uppercase block mb-1">Nationality</span>
                  <span className="text-white font-bold tracking-wide truncate block">{player.nationality}</span>
                </div>
                <div className="bg-white/[0.02] border border-white/5 p-3 text-center">
                  <span className="text-[8px] text-white/30 uppercase block mb-1">Value</span>
                  <span className="text-emerald-400 font-bold tracking-wide">€{player.marketValue}M</span>
                </div>
              </div>
            </div>

            {/* Body content — scrollable */}
            <div className="flex-1 min-h-0 overflow-y-auto p-6 md:p-8 space-y-6">
              {/* Profile Description */}
              <div className="space-y-2">
                <h4 className="text-[9px] text-white/40 uppercase tracking-widest border-b border-white/5 pb-1">Tactical Fingerprint</h4>
                <p className="text-[10px] text-white/75 font-sans leading-relaxed font-light">
                  {player.description}
                </p>
              </div>

              {/* Detailed Skill Ratings (Scouting Progress Bars) */}
              <div className="space-y-4">
                <h4 className="text-[9px] text-white/40 uppercase tracking-widest border-b border-white/5 pb-1">Scout Performance Matrix</h4>
                <div className="space-y-3">
                  {Object.entries(player.stats).map(([statName, val]) => (
                    <div key={statName} className="space-y-1.5">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="uppercase text-white/60 font-bold tracking-wider">{statName}</span>
                        <span className="font-bold text-white">{val} / 100</span>
                      </div>
                      <div className="h-2 bg-white/5 border border-white/10 w-full rounded-none overflow-hidden relative">
                        <div
                          className={`h-full ${getStatColor(val)} transition-all duration-1000`}
                          style={{ width: `${val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tactical Instructions */}
              <div className="space-y-3 bg-white/[0.02] border border-white/5 p-4">
                <h4 className="text-[9px] text-emerald-400 uppercase tracking-widest flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>Coach Instructions Ledger</span>
                </h4>
                <p className="text-[10.5px] text-white/70 font-sans leading-relaxed font-light italic">
                  "{player.instructions}"
                </p>
              </div>

              {/* Key attributes tags */}
              <div className="space-y-2">
                <h4 className="text-[9px] text-white/40 uppercase tracking-widest border-b border-white/5 pb-1">Scout Signature Qualities</h4>
                <div className="flex flex-wrap gap-1.5">
                  {player.keyAttributes.map((attr, idx) => (
                    <span key={idx} className="bg-white/5 border border-white/10 text-white/80 px-2.5 py-1 text-[9px] uppercase font-bold">
                      {attr}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Actions Area */}
            <div className="p-6 md:p-8 border-t border-white/10 bg-black/35 flex flex-col sm:flex-row gap-3">
              <button
                onClick={onToggleWatchlist}
                className={`flex-1 py-3 text-center uppercase tracking-wider font-bold text-[10px] flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer ${
                  isInWatchlist
                    ? 'bg-red-950/20 border border-red-500/30 text-red-400 hover:bg-red-950/40 hover:border-red-500/50'
                    : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400 font-extrabold shadow-[0_4px_15px_rgba(16,185,129,0.2)]'
                }`}
              >
                {isInWatchlist ? (
                  <>
                    <X className="w-4 h-4" />
                    <span>Remove Shortlist</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 font-extrabold" />
                    <span>Add Shortlist</span>
                  </>
                )}
              </button>

              <Link
                href={`/players/${player.id}`}
                onClick={onClose}
                className="flex-1 py-3 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 hover:text-emerald-300 transition-all text-[10px] uppercase tracking-wider font-bold flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Full Profile</span>
              </Link>

              <button
                onClick={onClose}
                className="px-5 py-3 border border-white/10 text-white/60 hover:text-white hover:bg-white/5 transition-all text-[10px] uppercase tracking-wider cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
