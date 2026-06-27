/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import { motion } from 'motion/react';
import AppShell, { triggerScoutingToast } from '../../components/AppShell';
import { SCOUTED_PLAYERS, ScoutingPlayer } from '../../data/players';
import { useWatchlist } from '../../hooks/useWatchlist';
import {
  Globe, Shield, DollarSign, Award, ChevronLeft,
  Calendar, Ruler, Footprints, Target, Star,
  TrendingUp, BarChart2, Activity, Play, Plus, Check, Heart
} from 'lucide-react';

/* ─────────────────────────────────────
   SVG RADAR CHART FOR SINGLE PROFILE
───────────────────────────────────── */
const RADAR_LABELS = ['Pace', 'Dribbling', 'Passing', 'Shooting', 'Defending', 'Physical'];
const RADAR_KEYS: (keyof ScoutingPlayer['stats'])[] = ['pace', 'dribbling', 'passing', 'shooting', 'defending', 'physical'];

function polarToCartesian(cx: number, cy: number, r: number, angleIndex: number, total: number) {
  const angle = (Math.PI * 2 * angleIndex) / total - Math.PI / 2;
  return {
    x: cx + r * Math.cos(angle),
    y: cy + r * Math.sin(angle),
  };
}

function buildPolygonPoints(cx: number, cy: number, maxR: number, values: number[], max = 100) {
  return values
    .map((v, i) => {
      const r = (v / max) * maxR;
      const pt = polarToCartesian(cx, cy, r, i, values.length);
      return `${pt.x},${pt.y}`;
    })
    .join(' ');
}

function ProfileRadarChart({ player, size = 300 }: { player: ScoutingPlayer; size?: number }) {
  const [animProgress, setAnimProgress] = useState(0);

  useEffect(() => {
    setAnimProgress(0);
    const start = performance.now();
    const duration = 1000;
    let frame: number;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimProgress(eased);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [player.id]);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 40;
  const levels = [20, 40, 60, 80, 100];
  const n = RADAR_KEYS.length;
  const values = RADAR_KEYS.map(k => player.stats[k] * animProgress);

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible mx-auto">
      {/* Grid rings */}
      {levels.map(level => {
        const r = (level / 100) * maxR;
        const pts = Array.from({ length: n }, (_, i) => polarToCartesian(cx, cy, r, i, n));
        return (
          <polygon
            key={level}
            points={pts.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={1}
          />
        );
      })}

      {/* Axis spokes */}
      {Array.from({ length: n }, (_, i) => {
        const outer = polarToCartesian(cx, cy, maxR, i, n);
        return (
          <line
            key={i}
            x1={cx} y1={cy}
            x2={outer.x} y2={outer.y}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth={1}
          />
        );
      })}

      {/* Radar polygon */}
      <polygon
        points={buildPolygonPoints(cx, cy, maxR, values)}
        fill="rgba(16,185,129,0.12)"
        stroke="rgba(16,185,129,0.7)"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Attribute dots */}
      {values.map((v, i) => {
        const r = (v / 100) * maxR;
        const pt = polarToCartesian(cx, cy, r, i, n);
        return (
          <g key={i}>
            <circle cx={pt.x} cy={pt.y} r={4.5} fill="#10b981" />
            <circle cx={pt.x} cy={pt.y} r={2} fill="#070808" />
          </g>
        );
      })}

      {/* Labels */}
      {RADAR_LABELS.map((label, i) => {
        const pt = polarToCartesian(cx, cy, maxR + 24, i, n);
        const anchor = pt.x < cx - 5 ? 'end' : pt.x > cx + 5 ? 'start' : 'middle';
        return (
          <text
            key={label}
            x={pt.x} y={pt.y + 4}
            textAnchor={anchor}
            fontSize={10}
            fontFamily="JetBrains Mono, monospace"
            fill="rgba(255,255,255,0.5)"
            style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}

/* ─────────────────────────────────────
   COLOR SCALE BY VALUE
───────────────────────────────────── */
const CAT_COLORS: Record<string, string> = {
  GK: '#f59e0b',
  DF: '#3b82f6',
  MF: '#10b981',
  FW: '#ef4444',
};

export default function PlayerProfilePage() {
  const params = useParams();
  const player = SCOUTED_PLAYERS.find(p => p.id === params.id);
  const { watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const [imageExists, setImageExists] = useState(false);

  // Auto detect if the image actually exists/renders
  useEffect(() => {
    if (player?.imageUrl) {
      const img = new Image();
      img.src = player.imageUrl;
      img.onload = () => setImageExists(true);
      img.onerror = () => setImageExists(false);
    }
  }, [player]);

  if (!player) {
    notFound();
  }

  const active = isInWatchlist(player.id);
  const averageRating = Math.round(
    Object.values(player.stats).reduce((a, b) => a + b, 0) / 6
  );
  const accentColor = CAT_COLORS[player.category] ?? '#10b981';

  const handleToggleWatchlist = () => {
    if (active) {
      removeFromWatchlist(player.id);
      triggerScoutingToast('Shortlist Removed', `${player.name} has been removed from your watchlist.`, 'warning');
    } else {
      addToWatchlist(player);
      triggerScoutingToast('Shortlist Registered', `${player.name} has been added to your watchlist.`, 'success');
    }
  };

  return (
    <AppShell>
      <div className="space-y-8 max-w-5xl mx-auto">
        
        {/* Navigation / Back CTA */}
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <Link
            href="/players"
            className="group flex items-center gap-1.5 text-white/50 hover:text-white transition-colors font-mono text-xs uppercase tracking-wider"
          >
            <ChevronLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Scouting Registry
          </Link>
          <button
            onClick={handleToggleWatchlist}
            className={`flex items-center gap-2 px-4 py-2 border font-mono text-[9px] uppercase tracking-widest font-bold transition-all cursor-pointer ${
              active
                ? 'border-red-500/40 bg-red-950/20 text-red-400'
                : 'border-white/12 text-white/60 hover:border-emerald-500/40 hover:text-emerald-400'
            }`}
          >
            <Heart className="w-3.5 h-3.5" fill={active ? 'currentColor' : 'none'} />
            {active ? 'Shortlisted' : 'Add to Shortlist'}
          </button>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Player Picture Box */}
          <div className="md:col-span-5 flex flex-col">
            <div className="border border-white/10 bg-[#0c0d0c] relative aspect-[4/5] w-full flex-1 flex flex-col items-center justify-center overflow-hidden group">
              {imageExists ? (
                <img
                  src={player.imageUrl}
                  alt={player.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white/30 space-y-4 font-mono select-none">
                  <div className="w-16 h-16 rounded-full border border-dashed border-white/20 flex items-center justify-center text-2xl font-serif font-light italic">
                    {player.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </div>
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold block mb-1">Image Placeholder</span>
                    <span className="text-[9px] text-white/20 block leading-normal">
                      Place player image at:
                      <br />
                      <code className="text-white/40 block mt-1 bg-white/5 py-1 px-2 rounded-sm border border-white/5">
                        public{player.imageUrl}
                      </code>
                    </span>
                  </div>
                </div>
              )}

              {/* Position and rating badge floating */}
              <div className="absolute top-4 left-4 z-10 flex gap-2">
                <span
                  className="text-[9px] font-mono font-bold px-2 py-0.5 border"
                  style={{ color: accentColor, borderColor: `${accentColor}40`, backgroundColor: '#070808cc' }}
                >
                  {player.category}
                </span>
                <span className="text-[9px] font-mono text-white/80 bg-[#070808cc] border border-white/10 px-2 py-0.5">
                  #{player.number}
                </span>
              </div>

              {/* Large OVR card badge floating bottom right */}
              <div
                className="absolute bottom-4 right-4 z-10 w-16 h-16 border flex flex-col items-center justify-center backdrop-blur-md"
                style={{ borderColor: accentColor, backgroundColor: '#070808cc' }}
              >
                <span className="text-2xl font-serif font-light text-white leading-none">{averageRating}</span>
                <span className="text-[7px] font-mono uppercase tracking-widest text-white/40 mt-0.5">OVR</span>
              </div>
            </div>
          </div>

          {/* Right: Primary Bio Details */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-widest block mb-1">{player.role}</span>
                <h1 className="text-4xl md:text-5xl font-serif italic text-white uppercase leading-none tracking-tight">
                  {player.name}
                </h1>
              </div>

              {/* Key Bio Stats Table Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { icon: Shield, label: 'Club', value: player.club },
                  { icon: Globe, label: 'Nationality', value: player.nationality },
                  { icon: DollarSign, label: 'Market Value', value: `€${player.marketValue}M` },
                  { icon: Star, label: 'Role Key', value: player.role.split(' ').pop() },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="border border-white/8 bg-[#0a0b0a] p-3 flex flex-col">
                    <span className="text-[8px] font-mono uppercase tracking-widest text-white/35 flex items-center gap-1">
                      <Icon className="w-2.5 h-2.5" />
                      {label}
                    </span>
                    <span className="text-xs font-serif italic text-white uppercase tracking-tight mt-1 truncate block">
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Personal Details Row */}
              <div className="border border-white/8 bg-[#0a0b0a] p-5 space-y-4 font-mono text-xs">
                <h4 className="text-[9px] text-white/40 uppercase tracking-widest border-b border-white/5 pb-1.5 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5 text-emerald-400" />
                  Biometric & Contract Data
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div>
                    <span className="text-[8px] text-white/35 uppercase block">Age</span>
                    <span className="text-sm font-bold text-white mt-1 block">{player.age} Years</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/35 uppercase block">Height</span>
                    <span className="text-sm font-bold text-white mt-1 block">{player.height}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/35 uppercase block">Preferred Foot</span>
                    <span className="text-sm font-bold text-white mt-1 block">{player.foot}</span>
                  </div>
                  <div>
                    <span className="text-[8px] text-white/35 uppercase block">Contract Expiry</span>
                    <span className="text-sm font-bold text-white mt-1 block">June {player.contractUntil}</span>
                  </div>
                </div>
              </div>

              {/* Scout Assessment */}
              <div className="space-y-2">
                <h4 className="text-[9px] font-mono text-white/40 uppercase tracking-widest border-b border-white/5 pb-1">Scout Assessment</h4>
                <p className="text-xs font-sans text-white/60 leading-relaxed font-light">
                  {player.description}
                </p>
              </div>
            </div>

            {/* View Scouting Report Link CTA */}
            <div className="pt-4 border-t border-white/5 flex flex-col sm:flex-row gap-3">
              <Link
                href={`/scouting-report?search=${encodeURIComponent(player.name)}`}
                className="flex-1 py-3 border border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-400 text-center font-mono text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Open In Scouting Engine
              </Link>
              <Link
                href="/"
                className="flex-1 py-3 border border-white/10 hover:border-white/20 text-white/70 hover:text-white text-center font-mono text-[10px] uppercase tracking-widest font-bold transition-all"
              >
                Track In Pitch Engine
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Radar and Detailed Metrics Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-4">
          
          {/* Radar Chart */}
          <div className="md:col-span-5 border border-white/8 bg-[#0a0b0a] p-6 flex flex-col justify-center">
            <h4 className="text-[9px] font-mono text-white/40 uppercase tracking-widest mb-6 flex items-center gap-1.5">
              <BarChart2 className="w-3.5 h-3.5 text-emerald-400" />
              Scouting Radar Footprint
            </h4>
            <ProfileRadarChart player={player} size={260} />
          </div>

          {/* Detailed Skill Bars */}
          <div className="md:col-span-7 border border-white/8 bg-[#0a0b0a] p-6 space-y-5">
            <h4 className="text-[9px] font-mono text-white/40 uppercase tracking-widest border-b border-white/5 pb-2 flex items-center gap-1.5">
              <Target className="w-3.5 h-3.5 text-emerald-400" />
              Scout Performance Matrix
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
              {Object.entries(player.stats).map(([statName, val]) => (
                <div key={statName} className="space-y-1">
                  <div className="flex justify-between items-center text-[10px] font-mono">
                    <span className="uppercase text-white/55 font-bold tracking-wider">{statName}</span>
                    <span className="font-bold text-white">{val} / 100</span>
                  </div>
                  <div className="h-1.5 bg-white/5 w-full rounded-none overflow-hidden relative">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${val}%` }}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-y-0 left-0 bg-emerald-500"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Tactical Instructions Box */}
            <div className="bg-white/[0.015] border border-white/5 p-4 space-y-2 mt-4">
              <h5 className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest font-bold">Coach Instructions Ledger</h5>
              <p className="text-[11px] font-sans text-white/70 italic leading-relaxed font-light">
                "{player.instructions}"
              </p>
            </div>
          </div>
        </div>

      </div>
    </AppShell>
  );
}
