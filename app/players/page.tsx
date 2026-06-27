/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, Compass, ShieldAlert, ArrowUpDown, Award } from 'lucide-react';
import AppShell, { triggerScoutingToast } from '../components/AppShell';
import PlayerCard from '../components/PlayerCard';
import PlayerDetailDrawer from '../components/PlayerDetailDrawer';
import { SCOUTED_PLAYERS, ScoutingPlayer } from '../data/players';
import { useWatchlist } from '../hooks/useWatchlist';

function ScoutingDatabaseContent() {
  const searchParams = useSearchParams();
  const { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  // Search, filtering, and sorting states
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState<'All' | 'GK' | 'DF' | 'MF' | 'FW'>('All');
  const [clubFilter, setClubFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'rating-desc' | 'value-desc' | 'value-asc' | 'name-asc'>('rating-desc');

  // Selected player detail drawer state
  const [selectedPlayer, setSelectedPlayer] = useState<ScoutingPlayer | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Sync search query from URL parameter (Command Palette integration)
  useEffect(() => {
    const urlSearch = searchParams.get('search');
    if (urlSearch) {
      setSearchQuery(urlSearch);
      
      // If there is an exact match, open the drawer instantly
      const match = SCOUTED_PLAYERS.find(p => p.name.toLowerCase() === urlSearch.toLowerCase());
      if (match) {
        setSelectedPlayer(match);
        setIsDrawerOpen(true);
      }
    }
  }, [searchParams]);

  // Extract unique clubs for filtering
  const allClubs = useMemo(() => {
    const clubs = new Set(SCOUTED_PLAYERS.map(p => p.club));
    return ['All', ...Array.from(clubs)];
  }, []);

  // Filter and sort players
  const filteredAndSortedPlayers = useMemo(() => {
    let result = SCOUTED_PLAYERS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.nationality.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            p.keyAttributes.some(attr => attr.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesPosition = positionFilter === 'All' || p.category === positionFilter;
      const matchesClub = clubFilter === 'All' || p.club === clubFilter;

      return matchesSearch && matchesPosition && matchesClub;
    });

    // Sorting logic
    result.sort((a, b) => {
      if (sortBy === 'rating-desc') {
        const ratingA = Math.round((a.stats.pace + a.stats.dribbling + a.stats.passing + a.stats.shooting + a.stats.defending + a.stats.physical) / 6);
        const ratingB = Math.round((b.stats.pace + b.stats.dribbling + b.stats.passing + b.stats.shooting + b.stats.defending + b.stats.physical) / 6);
        return ratingB - ratingA;
      }
      if (sortBy === 'value-desc') return b.marketValue - a.marketValue;
      if (sortBy === 'value-asc') return a.marketValue - b.marketValue;
      if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
      return 0;
    });

    return result;
  }, [searchQuery, positionFilter, clubFilter, sortBy]);

  // Toggle watchlist state
  const handleToggleWatchlist = (player: ScoutingPlayer) => {
    const active = isInWatchlist(player.id);
    if (active) {
      removeFromWatchlist(player.id);
      triggerScoutingToast('Shortlist Removed', `${player.name} has been removed from your watchlist.`, 'warning');
    } else {
      addToWatchlist(player);
      triggerScoutingToast('Shortlist Registered', `${player.name} has been added to your watchlist.`, 'success');
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-10 h-[1px] bg-white/40"></span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Database Ledger</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
            Scouted <span className="italic font-normal text-emerald-400">Player</span> Registry
          </h2>
          <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest">
            Total Inspected Profiles: <strong className="text-white">{SCOUTED_PLAYERS.length} Candidates</strong>
          </p>
        </div>
      </div>

      {/* Filter / Search Console */}
      <div className="bg-[#0e100e] border border-white/10 p-5 rounded-none space-y-4 font-mono text-xs">
        <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
          {/* Search bar */}
          <div className="relative w-full lg:max-w-xs">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-white/40" />
            <input
              type="text"
              placeholder="Search by name, role, attributes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-black/60 border border-white/10 pl-9 pr-4 py-2 text-xs text-white placeholder-white/30 focus:outline-none focus:border-emerald-500/50 transition-colors"
            />
          </div>

          {/* Position Filters */}
          <div className="flex flex-wrap gap-2 items-center w-full lg:w-auto">
            <span className="text-[9px] text-white/40 uppercase tracking-wider mr-2">Category:</span>
            {(['All', 'GK', 'DF', 'MF', 'FW'] as const).map((pos) => (
              <button
                key={pos}
                onClick={() => setPositionFilter(pos)}
                className={`px-3 py-1.5 text-[10px] uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  positionFilter === pos
                    ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold'
                    : 'bg-black/40 border-white/10 text-white/40 hover:bg-white/5 hover:text-white'
                }`}
              >
                {pos === 'All' ? 'All Positions' : pos}
              </button>
            ))}
          </div>
        </div>

        {/* Second Row: Clubs and Sorting */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center pt-3 border-t border-white/5">
          {/* Club Filter */}
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <span className="text-[9px] text-white/40 uppercase tracking-wider">Club:</span>
            <select
              value={clubFilter}
              onChange={(e) => setClubFilter(e.target.value)}
              className="appearance-none bg-black border border-white/10 pl-3 pr-8 py-1.5 text-[10px] text-white/80 focus:outline-none focus:border-emerald-500/50 uppercase tracking-wider cursor-pointer"
            >
              {allClubs.map(club => (
                <option key={club} value={club}>{club === 'All' ? 'All Clubs' : club}</option>
              ))}
            </select>
          </div>

          {/* Sorting Select */}
          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <span className="text-[9px] text-white/40 uppercase tracking-wider">Sort:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="appearance-none bg-black border border-white/10 pl-3 pr-8 py-1.5 text-[10px] text-white/80 focus:outline-none focus:border-emerald-500/50 uppercase tracking-wider cursor-pointer"
              >
                <option value="rating-desc">Rating (Highest first)</option>
                <option value="value-desc">Value (Highest first)</option>
                <option value="value-asc">Value (Lowest first)</option>
                <option value="name-asc">Name (A-Z)</option>
              </select>
              <ArrowUpDown className="absolute right-2.5 top-2.5 h-3 w-3 text-white/40 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      {filteredAndSortedPlayers.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-stagger">
          {filteredAndSortedPlayers.map((player) => (
            <PlayerCard
              key={player.id}
              player={player}
              onClick={() => {
                setSelectedPlayer(player);
                setIsDrawerOpen(true);
              }}
            />
          ))}
        </div>
      ) : (
        <div className="bg-[#0e100e] border border-white/10 p-16 text-center flex flex-col items-center justify-center space-y-3 font-mono">
          <ShieldAlert className="w-8 h-8 text-white/30 animate-pulse" />
          <div>
            <p className="text-xs text-white/50 uppercase tracking-widest">No scout reports match criteria</p>
            <p className="text-[10px] text-slate-400 mt-2 max-w-xs mx-auto leading-relaxed">
              Adjust search queries or filters to find other entries in the tactical ledger.
            </p>
          </div>
        </div>
      )}

      {/* Detail Drawer */}
      <PlayerDetailDrawer
        isOpen={isDrawerOpen}
        player={selectedPlayer}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedPlayer(null);
        }}
        isInWatchlist={selectedPlayer ? isInWatchlist(selectedPlayer.id) : false}
        onToggleWatchlist={() => selectedPlayer && handleToggleWatchlist(selectedPlayer)}
      />
    </div>
  );
}

export default function ScoutingDatabase() {
  return (
    <AppShell>
      <Suspense fallback={
        <div className="p-20 text-center font-mono text-xs text-white/40 animate-pulse uppercase tracking-widest">
          Loading Scouting Intel Ledger...
        </div>
      }>
        <ScoutingDatabaseContent />
      </Suspense>
    </AppShell>
  );
}
