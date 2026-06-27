/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useMemo } from 'react';
import Link from 'next/link';
import { Star, Trash2, ShieldAlert, Compass, Landmark, DollarSign, FileText } from 'lucide-react';
import AppShell, { triggerScoutingToast } from '../components/AppShell';
import { useWatchlist } from '../hooks/useWatchlist';

export default function WatchlistPage() {
  const { 
    watchlist, 
    isLoaded, 
    removeFromWatchlist, 
    updatePlayerNotes, 
    updatePlayerRating 
  } = useWatchlist();

  // Helper colors for positions
  const getPositionBadgeClass = (category: string) => {
    switch (category) {
      case 'GK': return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20';
      case 'DF': return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'MF': return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
      case 'FW': return 'bg-red-500/10 text-red-400 border-red-500/20';
      default: return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    }
  };

  // Calculate total market valuation of shortlist
  const totalValuation = useMemo(() => {
    return watchlist.reduce((sum, p) => sum + (p.marketValue || 0), 0);
  }, [watchlist]);

  const handleRemove = (id: string, name: string) => {
    removeFromWatchlist(id);
    triggerScoutingToast('Shortlist Removed', `${name} has been removed from your watchlist.`, 'warning');
  };

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-[1px] bg-white/40"></span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Shortlist Intel</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
              Scout <span className="italic font-normal text-emerald-400">Watchlist</span> portfolio
            </h2>
            <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest flex items-center gap-2">
              <Landmark className="w-3.5 h-3.5 text-emerald-500" />
              Watchlist capital valuation: <strong className="text-emerald-400">€{totalValuation}M Valuation</strong>
            </p>
          </div>
        </div>

        {/* Watchlist Grid */}
        {!isLoaded ? (
          <div className="p-20 text-center font-mono text-xs text-white/40 animate-pulse uppercase tracking-widest">
            Loading Watchlist Ledger...
          </div>
        ) : watchlist.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {watchlist.map((player) => (
              <div 
                key={player.id}
                className="bg-[#0e100e] border border-white/10 p-6 flex flex-col justify-between relative group font-mono text-xs space-y-4"
              >
                {/* Accent line */}
                <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500/50" />

                {/* Top Section: Name and Category */}
                <div className="flex justify-between items-start pl-2">
                  <div className="space-y-1">
                    <span className={`px-2 py-0.5 rounded-sm text-[8px] uppercase tracking-widest border ${getPositionBadgeClass(player.category)}`}>
                      {player.category} • {player.role}
                    </span>
                    <h3 className="text-2xl font-serif italic text-white leading-tight uppercase pt-1.5">
                      {player.name}
                    </h3>
                    <div className="text-[9px] text-white/40 uppercase">
                      Club: <strong className="text-white">{player.club || 'Unassigned'}</strong> • Nationality: <strong className="text-white">{player.nationality || 'Unknown'}</strong>
                    </div>
                  </div>

                  <button
                    onClick={() => handleRemove(player.id, player.name)}
                    className="p-2 border border-white/10 hover:border-red-500/30 text-white/40 hover:text-red-400 hover:bg-red-950/20 transition-all duration-300 cursor-pointer"
                    title="Remove from shortlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Star Rating and Shortlist Date */}
                <div className="flex justify-between items-center bg-black/40 border border-white/5 p-3 font-mono text-[9px] pl-5">
                  <div className="flex items-center space-x-1.5">
                    <span className="text-white/45 uppercase tracking-wider">Scout Rating:</span>
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          onClick={() => updatePlayerRating(player.id, star)}
                          className="p-0.5 text-amber-500 hover:scale-125 transition-transform cursor-pointer"
                        >
                          <Star 
                            className={`w-3.5 h-3.5 ${
                              star <= (player.rating || 5) ? 'fill-amber-500 text-amber-500' : 'text-white/20'
                            }`} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-white/45 uppercase">
                    Added: <strong className="text-white">{player.addedAt}</strong>
                  </div>
                </div>

                {/* Scouting Notes Textarea */}
                <div className="space-y-1.5 pl-2">
                  <label className="text-[8.5px] text-white/35 uppercase tracking-widest flex items-center gap-1">
                    <FileText className="w-3 h-3 text-emerald-500/70" />
                    <span>Scouting Analysis Scratchpad (Auto-Saves)</span>
                  </label>
                  <textarea
                    value={player.notes || ''}
                    onChange={(e) => updatePlayerNotes(player.id, e.target.value)}
                    placeholder="Enter scouting notes, player pros/cons, fit assessment, or observation points..."
                    className="w-full bg-black/60 border border-white/10 p-3 text-[10px] text-white placeholder-white/20 focus:outline-none focus:border-emerald-500/50 transition-colors rounded-none h-24 font-sans leading-relaxed resize-none"
                  />
                </div>

                {/* Bottom section: Value */}
                <div className="pt-3 border-t border-white/5 flex items-center justify-between pl-2">
                  <div className="flex items-center space-x-1">
                    <DollarSign className="w-4.5 h-4.5 text-emerald-500" />
                    <span className="text-white/45 uppercase">Market Valuation:</span>
                    <strong className="text-white text-base font-serif">€{player.marketValue || 0}M</strong>
                  </div>

                  <span className="text-[7.5px] font-mono text-emerald-400 uppercase tracking-widest bg-emerald-950/20 px-2 py-0.5 border border-emerald-500/10 font-bold">
                    Active Intel Record
                  </span>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="bg-[#0e100e] border border-white/10 p-20 text-center flex flex-col items-center justify-center space-y-4 font-mono">
            <ShieldAlert className="w-10 h-10 text-white/30 animate-pulse" />
            <div className="space-y-1.5">
              <p className="text-xs text-white/50 uppercase tracking-widest">Scout watchlist portfolio is empty</p>
              <p className="text-[10.5px] text-slate-400 max-w-xs mx-auto leading-relaxed font-sans font-light">
                Browse our comprehensive tactical registry and shortlist premium candidates to populate this portfolio ledger.
              </p>
            </div>
            <Link 
              href="/players"
              className="mt-2 flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-3 text-[10px] uppercase font-extrabold tracking-wider transition-all duration-300"
            >
              <Compass className="w-4 h-4" />
              <span>Explore Scouting Database</span>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
