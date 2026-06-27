/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useMemo } from 'react';
import { Compass, Table, TrendingUp, Trophy, Goal, Activity } from 'lucide-react';
import AppShell from '../components/AppShell';
import { LEAGUES_DATA, LeagueData } from '../data/leagues';

export default function LeagueTables() {
  const [activeLeagueId, setActiveLeagueId] = useState<string>(LEAGUES_DATA[0].id);

  // Active league data
  const activeLeague = useMemo(() => {
    return LEAGUES_DATA.find(l => l.id === activeLeagueId) || LEAGUES_DATA[0];
  }, [activeLeagueId]);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-[1px] bg-white/40"></span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Competition Registry</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
              League <span className="italic font-normal text-emerald-400">Standings</span> & metrics
            </h2>
            <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest">
              Live Competition Index • Vol. 4
            </p>
          </div>
        </div>

        {/* League Selector Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-white/5 pb-4">
          {LEAGUES_DATA.map((league) => (
            <button
              key={league.id}
              onClick={() => setActiveLeagueId(league.id)}
              className={`px-4 py-2 text-[10px] font-mono uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                activeLeagueId === league.id
                  ? 'bg-emerald-950/20 border-emerald-500 text-emerald-400 font-bold'
                  : 'bg-black/20 border-white/5 text-white/45 hover:text-white'
              }`}
            >
              {league.name} ({league.country})
            </button>
          ))}
        </div>

        {/* Main Content Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Standings Table (lg:col-span-8) */}
          <div className="lg:col-span-8 overflow-x-auto border border-white/10 bg-[#0e100e] p-5">
            <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider mb-4 font-mono">
              <Table className="w-3.5 h-3.5" />
              <span>Official Standings Matrix</span>
            </div>
            
            <table className="w-full text-left font-mono text-[10.5px] border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-white/40 text-[9px] uppercase tracking-wider h-10">
                  <th className="w-8 text-center">Pos</th>
                  <th className="pl-3">Club</th>
                  <th className="w-10 text-center">Pld</th>
                  <th className="w-10 text-center">W</th>
                  <th className="w-10 text-center">D</th>
                  <th className="w-10 text-center">L</th>
                  <th className="w-16 text-center">Goals</th>
                  <th className="w-10 text-center">GD</th>
                  <th className="w-12 text-center">Pts</th>
                  <th className="w-36 text-center hidden md:table-cell">Form</th>
                </tr>
              </thead>
              <tbody>
                {activeLeague.standings.map((row) => (
                  <tr 
                    key={row.club}
                    className="border-b border-white/5 hover:bg-white/[0.01] h-12 text-white/80 transition-colors"
                  >
                    <td className="text-center font-bold text-white/60">{row.rank}</td>
                    <td className="pl-3 text-[11px] font-sans font-medium text-white">{row.club}</td>
                    <td className="text-center">{row.played}</td>
                    <td className="text-center">{row.wins}</td>
                    <td className="text-center">{row.draws}</td>
                    <td className="text-center">{row.losses}</td>
                    <td className="text-center text-white/50">{row.goalsFor}:{row.goalsAgainst}</td>
                    <td className={`text-center ${row.goalsFor - row.goalsAgainst >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {row.goalsFor - row.goalsAgainst > 0 ? `+${row.goalsFor - row.goalsAgainst}` : row.goalsFor - row.goalsAgainst}
                    </td>
                    <td className="text-center font-bold text-emerald-400 text-[11.5px]">{row.points}</td>
                    <td className="hidden md:table-cell">
                      <div className="flex justify-center items-center gap-1">
                        {row.form.map((result, idx) => (
                          <span
                            key={idx}
                            className={`w-4 h-4 rounded-full flex items-center justify-center text-[7.5px] font-bold select-none border ${
                              result === 'W'
                                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                : result === 'D'
                                ? 'bg-white/5 border-white/10 text-white/50'
                                : 'bg-red-500/10 border-red-500/20 text-red-400'
                            }`}
                            title={result === 'W' ? 'Win' : result === 'D' ? 'Draw' : 'Loss'}
                          >
                            {result}
                          </span>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Right Column: Analytics & Scorers (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Tactical League Stats Panel */}
            <div className="bg-[#0e100e] border border-white/10 p-5 space-y-4">
              <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider mb-2 font-mono">
                <Activity className="w-3.5 h-3.5" />
                <span>Tactical League Blueprint</span>
              </div>

              <div className="space-y-3.5 font-mono text-[9px]">
                {/* Goals per game */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/55 uppercase tracking-wider">Goals Per Match</span>
                    <span className="font-bold text-emerald-400">{activeLeague.stats.goalsPerGame.toFixed(2)}</span>
                  </div>
                  <div className="h-1.5 bg-white/5 border border-white/10 w-full relative">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${(activeLeague.stats.goalsPerGame / 4) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Avg possession */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/55 uppercase tracking-wider">Average Possession</span>
                    <span className="font-bold text-emerald-400">{activeLeague.stats.avgPossession}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 border border-white/10 w-full relative">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${activeLeague.stats.avgPossession}%` }}
                    />
                  </div>
                </div>

                {/* Avg Pressing Height */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/55 uppercase tracking-wider">Pressing Line Height</span>
                    <span className="font-bold text-emerald-400">{activeLeague.stats.avgPressingHeight}m</span>
                  </div>
                  <div className="h-1.5 bg-white/5 border border-white/10 w-full relative">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${activeLeague.stats.avgPressingHeight}%` }}
                    />
                  </div>
                </div>

                {/* Avg Verticality */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px]">
                    <span className="text-white/55 uppercase tracking-wider">Tactical Verticality</span>
                    <span className="font-bold text-emerald-400">{activeLeague.stats.avgVerticality}%</span>
                  </div>
                  <div className="h-1.5 bg-white/5 border border-white/10 w-full relative">
                    <div
                      className="h-full bg-emerald-500"
                      style={{ width: `${activeLeague.stats.avgVerticality}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Top Scorers Card */}
            <div className="bg-[#0e100e] border border-white/10 p-5 space-y-4">
              <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider mb-2 font-mono">
                <Trophy className="w-3.5 h-3.5" />
                <span>Leaderboard • Golden Boot</span>
              </div>

              <div className="space-y-2.5 font-mono text-[10px]">
                {activeLeague.topScorers.map((scorer, index) => (
                  <div 
                    key={scorer.name} 
                    className="bg-black/30 border border-white/5 p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <div className="w-5 h-5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-[9px]">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-bold text-white text-[10.5px] font-sans leading-tight">{scorer.name}</div>
                        <div className="text-[8px] text-white/45 uppercase mt-0.5">{scorer.club}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-baseline justify-end space-x-1">
                        <span className="text-emerald-400 font-bold text-sm">{scorer.goals}</span>
                        <span className="text-[8px] text-white/35">goals</span>
                      </div>
                      <div className="text-[7.5px] text-white/40 uppercase tracking-wider">
                        {scorer.assists}a / {scorer.matches}m
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </AppShell>
  );
}
