/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import AppShell from '../components/AppShell';
import { SCOUTED_PLAYERS, ScoutingPlayer } from '../data/players';
import {
  Users, TrendingUp, Globe, DollarSign, Shield,
  Printer, X, ChevronDown, Award, Zap, Target,
  ArrowRight, BarChart2, Activity, Star, RefreshCw
} from 'lucide-react';

/* ─────────────────────────────────────
   RADAR CHART COMPONENT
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

function RadarChart({
  player,
  comparePlayer,
  size = 280,
}: {
  player: ScoutingPlayer;
  comparePlayer?: ScoutingPlayer | null;
  size?: number;
}) {
  const [animProgress, setAnimProgress] = useState(0);
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: false });

  useEffect(() => {
    if (!inView) return;
    setAnimProgress(0);
    let frame: number;
    const start = performance.now();
    const duration = 900;
    const step = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setAnimProgress(eased);
      if (t < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, player.id]);

  const cx = size / 2;
  const cy = size / 2;
  const maxR = size / 2 - 30;
  const levels = [20, 40, 60, 80, 100];
  const n = RADAR_KEYS.length;

  const primaryValues = RADAR_KEYS.map(k => player.stats[k] * animProgress);
  const compareValues = comparePlayer
    ? RADAR_KEYS.map(k => comparePlayer.stats[k] * animProgress)
    : null;

  return (
    <svg ref={ref} width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
      {/* Grid rings */}
      {levels.map(level => {
        const r = (level / 100) * maxR;
        const pts = Array.from({ length: n }, (_, i) => polarToCartesian(cx, cy, r, i, n));
        return (
          <polygon
            key={level}
            points={pts.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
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

      {/* Compare player polygon (behind) */}
      {compareValues && (
        <polygon
          points={buildPolygonPoints(cx, cy, maxR, compareValues)}
          fill="rgba(139,92,246,0.15)"
          stroke="rgba(139,92,246,0.6)"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
      )}

      {/* Primary player polygon */}
      <polygon
        points={buildPolygonPoints(cx, cy, maxR, primaryValues)}
        fill="rgba(16,185,129,0.15)"
        stroke="rgba(16,185,129,0.8)"
        strokeWidth={2}
        strokeLinejoin="round"
      />

      {/* Primary player dots */}
      {primaryValues.map((v, i) => {
        const r = (v / 100) * maxR;
        const pt = polarToCartesian(cx, cy, r, i, n);
        return (
          <circle key={i} cx={pt.x} cy={pt.y} r={3.5}
            fill="#10b981" stroke="#070808" strokeWidth={1.5}
          />
        );
      })}

      {/* Compare player dots */}
      {compareValues && compareValues.map((v, i) => {
        const r = (v / 100) * maxR;
        const pt = polarToCartesian(cx, cy, r, i, n);
        return (
          <circle key={i} cx={pt.x} cy={pt.y} r={3}
            fill="#8b5cf6" stroke="#070808" strokeWidth={1.5}
          />
        );
      })}

      {/* Axis labels */}
      {RADAR_LABELS.map((label, i) => {
        const pt = polarToCartesian(cx, cy, maxR + 18, i, n);
        const anchor =
          pt.x < cx - 5 ? 'end' : pt.x > cx + 5 ? 'start' : 'middle';
        return (
          <text
            key={label}
            x={pt.x} y={pt.y + 4}
            textAnchor={anchor}
            fontSize={9}
            fontFamily="JetBrains Mono, monospace"
            fill="rgba(255,255,255,0.45)"
            style={{ textTransform: 'uppercase' }}
          >
            {label}
          </text>
        );
      })}

      {/* Center dot */}
      <circle cx={cx} cy={cy} r={2} fill="rgba(255,255,255,0.2)" />
    </svg>
  );
}

/* ─────────────────────────────────────
   ANIMATED STAT BAR
───────────────────────────────────── */
function StatBar({ label, value, color = '#10b981', delay = 0 }: {
  label: string; value: number; color?: string; delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: false });

  const grade = value >= 90 ? 'S' : value >= 80 ? 'A' : value >= 70 ? 'B' : value >= 60 ? 'C' : 'D';
  const gradeColor = value >= 90 ? '#10b981' : value >= 80 ? '#3b82f6' : value >= 70 ? '#f59e0b' : value >= 60 ? '#f97316' : '#ef4444';

  return (
    <div ref={ref} className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-[9px] font-mono uppercase tracking-wider text-white/55">{label}</span>
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono font-bold" style={{ color: gradeColor }}>{grade}</span>
          <span className="text-[10px] font-mono font-bold text-white">{value}</span>
        </div>
      </div>
      <div className="h-[3px] bg-white/5 relative overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-y-0 left-0"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}

/* ─────────────────────────────────────
   PLAYER SELECTOR CARD
───────────────────────────────────── */
const CAT_COLORS: Record<string, string> = {
  GK: '#f59e0b',
  DF: '#3b82f6',
  MF: '#10b981',
  FW: '#ef4444',
};

function PlayerSelectorCard({
  player, isSelected, isCompare, onClick,
}: {
  player: ScoutingPlayer;
  isSelected: boolean;
  isCompare: boolean;
  onClick: () => void;
}) {
  const avg = Math.round(
    Object.values(player.stats).reduce((a, b) => a + b, 0) / 6
  );
  const color = CAT_COLORS[player.category] ?? '#10b981';

  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left border p-3 transition-all duration-200 cursor-pointer ${
        isSelected
          ? 'border-emerald-500/60 bg-emerald-950/20'
          : isCompare
          ? 'border-purple-500/60 bg-purple-950/20'
          : 'border-white/8 bg-[#0a0b0a] hover:border-white/18 hover:bg-white/[0.03]'
      }`}
    >
      {/* Top accent */}
      <div className="absolute top-0 left-0 right-0 h-[2px]" style={{ backgroundColor: color }} />

      <div className="flex justify-between items-start mb-2">
        <span
          className="text-[8px] font-mono px-1.5 py-0.5 font-bold uppercase"
          style={{ color, backgroundColor: `${color}15`, border: `1px solid ${color}30` }}
        >
          {player.category}
        </span>
        <span className="text-[10px] font-mono font-bold text-white/80">{avg} OVR</span>
      </div>
      <div className="text-xs font-serif italic text-white uppercase leading-tight">{player.name}</div>
      <div className="text-[8px] font-mono text-white/35 mt-0.5 uppercase">{player.club}</div>

      {(isSelected || isCompare) && (
        <div
          className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full"
          style={{ backgroundColor: isSelected ? '#10b981' : '#8b5cf6' }}
        />
      )}
    </button>
  );
}

/* ─────────────────────────────────────
   PRINT STYLES
───────────────────────────────────── */
const PRINT_STYLE = `
  @media print {
    header, nav, footer, .no-print { display: none !important; }
    body { background: #070808 !important; color: white !important; }
    .print-panel { page-break-inside: avoid; }
  }
`;

/* ─────────────────────────────────────
   MAIN PAGE
───────────────────────────────────── */
export default function ScoutingReportPage() {
  const [selectedId, setSelectedId] = useState<string>(SCOUTED_PLAYERS[10]?.id ?? SCOUTED_PLAYERS[0].id);
  const [compareId, setCompareId] = useState<string | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSelector, setShowSelector] = useState(false);
  const [mounted, setMounted] = useState(false);
  const selectorRef = useRef<HTMLDivElement>(null);

  // Client-only mount
  useEffect(() => { setMounted(true); }, []);

  const player = useMemo(
    () => SCOUTED_PLAYERS.find(p => p.id === selectedId) ?? SCOUTED_PLAYERS[0],
    [selectedId]
  );
  const comparePlayer = useMemo(
    () => (compareId ? SCOUTED_PLAYERS.find(p => p.id === compareId) : null),
    [compareId]
  );

  const avgOvr = Math.round(Object.values(player.stats).reduce((a, b) => a + b, 0) / 6);
  const compareAvg = comparePlayer
    ? Math.round(Object.values(comparePlayer.stats).reduce((a, b) => a + b, 0) / 6)
    : null;

  const filteredPlayers = useMemo(() =>
    SCOUTED_PLAYERS.filter(p => {
      const catMatch = categoryFilter === 'ALL' || p.category === categoryFilter;
      const searchMatch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.club.toLowerCase().includes(searchQuery.toLowerCase());
      return catMatch && searchMatch;
    }),
    [categoryFilter, searchQuery]
  );

  // Close selector on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (selectorRef.current && !selectorRef.current.contains(e.target as Node)) {
        setShowSelector(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handlePlayerClick = (id: string) => {
    if (compareMode) {
      setCompareId(prev => prev === id ? null : id);
    } else {
      setSelectedId(id);
      if (compareId === id) setCompareId(null);
    }
  };

  const accentColor = CAT_COLORS[player.category] ?? '#10b981';

  return (
    <AppShell>
      <style>{PRINT_STYLE}</style>

      <div className="space-y-8">

        {/* ── Page Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4 no-print">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-[1px] bg-white/40" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold font-mono">
                Intelligence Engine • Player Reports
              </span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
              Scouting <span className="italic font-normal text-emerald-400">Reports</span>
            </h2>
            <p className="text-xs font-mono text-white/40 mt-2 uppercase tracking-widest">
              {SCOUTED_PLAYERS.length} Elite Players Indexed •
              <span className="text-emerald-400 ml-1">Select + Compare</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            {/* Compare mode toggle */}
            <button
              onClick={() => { setCompareMode(m => !m); if (compareMode) setCompareId(null); }}
              className={`flex items-center gap-2 px-4 py-2 border font-mono text-[9px] uppercase tracking-widest font-bold transition-all cursor-pointer ${
                compareMode
                  ? 'border-purple-500/60 bg-purple-950/20 text-purple-400'
                  : 'border-white/12 text-white/50 hover:border-white/25 hover:text-white'
              }`}
            >
              <BarChart2 className="w-3 h-3" />
              {compareMode ? 'Compare On' : 'Compare Mode'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* ══════════════════════════
              LEFT: Player Grid Selector
          ══════════════════════════ */}
          <div className="lg:col-span-4 space-y-4 no-print">
            {/* Filters */}
            <div className="flex flex-col gap-2">
              {/* Search */}
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search player or club…"
                className="w-full bg-black/40 border border-white/8 px-3 py-2 text-[10px] font-mono text-white/70 placeholder-white/25 focus:outline-none focus:border-emerald-500/50 uppercase tracking-wider"
              />
              {/* Category filter */}
              <div className="flex gap-1">
                {['ALL', 'GK', 'DF', 'MF', 'FW'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setCategoryFilter(cat)}
                    className={`flex-1 py-1.5 text-[8px] font-mono uppercase tracking-wider font-bold border transition-all cursor-pointer ${
                      categoryFilter === cat
                        ? 'border-emerald-500/50 bg-emerald-500/10 text-emerald-400'
                        : 'border-white/8 text-white/35 hover:text-white hover:border-white/20'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Player grid */}
            <div className="text-[8px] font-mono text-white/25 uppercase tracking-widest">
              {filteredPlayers.length} players · {compareMode ? 'Click to compare' : 'Click to select'}
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-[600px] overflow-y-auto pr-1">
              {filteredPlayers.map(p => (
                <PlayerSelectorCard
                  key={p.id}
                  player={p}
                  isSelected={p.id === selectedId}
                  isCompare={p.id === compareId}
                  onClick={() => handlePlayerClick(p.id)}
                />
              ))}
            </div>

            {/* Compare legend */}
            {compareMode && (
              <div className="space-y-1.5 pt-2 border-t border-white/5 text-[8px] font-mono uppercase tracking-widest">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-white/50">Primary: {player.name}</span>
                </div>
                {comparePlayer && (
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-purple-500" />
                    <span className="text-white/50">Vs: {comparePlayer.name}</span>
                  </div>
                )}
                {!comparePlayer && (
                  <span className="text-white/25 italic">Select a second player to compare</span>
                )}
              </div>
            )}
          </div>

          {/* ══════════════════════════
              RIGHT: Scouting Report
          ══════════════════════════ */}
          <div className="lg:col-span-8 print-panel">
            <AnimatePresence mode="wait">
              <motion.div
                key={player.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="space-y-6"
              >

                {/* ── Report Header Card ── */}
                <div
                  className="border border-white/10 bg-[#0a0b0a] relative overflow-hidden"
                  style={{ borderTopColor: accentColor, borderTopWidth: 3 }}
                >
                  {/* Background glow */}
                  <div
                    className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl pointer-events-none"
                    style={{ backgroundColor: `${accentColor}08` }}
                  />

                  <div className="p-6 relative z-10">
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div>
                        {/* Category badge */}
                        <div className="flex items-center gap-2 mb-2">
                          <span
                            className="text-[9px] font-mono px-2 py-0.5 font-bold uppercase border tracking-widest"
                            style={{ color: accentColor, borderColor: `${accentColor}40`, backgroundColor: `${accentColor}10` }}
                          >
                            {player.category} — {player.role}
                          </span>
                          <span className="text-[8px] font-mono uppercase tracking-widest text-white/25">
                            #{player.number}
                          </span>
                        </div>

                        {/* Player name */}
                        <h1 className="text-4xl font-serif italic text-white uppercase leading-none mb-1">
                          {player.name}
                        </h1>

                        {/* Meta info */}
                        <div className="flex flex-wrap gap-4 mt-3 text-[9px] font-mono text-white/45 uppercase">
                          <span className="flex items-center gap-1">
                            <Shield className="w-3 h-3 text-white/25" />{player.club}
                          </span>
                          <span className="flex items-center gap-1">
                            <Globe className="w-3 h-3 text-white/25" />{player.nationality}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign className="w-3 h-3 text-white/25" />€{player.marketValue}M
                          </span>
                        </div>
                      </div>

                      {/* OVR Badge */}
                      <div className="flex flex-col items-center gap-1 shrink-0">
                        <div
                          className="w-20 h-20 flex flex-col items-center justify-center border-2"
                          style={{ borderColor: accentColor, backgroundColor: `${accentColor}08` }}
                        >
                          <span className="text-3xl font-serif font-light text-white">{avgOvr}</span>
                          <span className="text-[7px] font-mono uppercase tracking-widest text-white/40">OVR</span>
                        </div>
                        {compareAvg && (
                          <div className="w-20 flex flex-col items-center justify-center border-2 border-purple-500/50 bg-purple-950/10 p-2">
                            <span className="text-lg font-serif font-light text-white">{compareAvg}</span>
                            <span className="text-[7px] font-mono uppercase tracking-widest text-purple-400">VS OVR</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Radar + Stats Row ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  {/* Radar Chart */}
                  <div className="border border-white/8 bg-[#0a0b0a] p-6">
                    <div className="text-[9px] font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-1.5">
                      <Activity className="w-3 h-3 text-emerald-400" />
                      Attribute Radar
                    </div>
                    <div className="flex justify-center">
                      <RadarChart player={player} comparePlayer={comparePlayer} size={240} />
                    </div>
                    {comparePlayer && (
                      <div className="flex justify-center gap-4 mt-3 text-[8px] font-mono uppercase tracking-widest">
                        <span className="flex items-center gap-1.5 text-emerald-400">
                          <span className="w-3 h-0.5 bg-emerald-400 inline-block" />
                          {player.name.split(' ').pop()}
                        </span>
                        <span className="flex items-center gap-1.5 text-purple-400">
                          <span className="w-3 h-0.5 bg-purple-400 inline-block" />
                          {comparePlayer.name.split(' ').pop()}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Stat bars */}
                  <div className="border border-white/8 bg-[#0a0b0a] p-6 space-y-4">
                    <div className="text-[9px] font-mono uppercase tracking-widest text-white/40 flex items-center gap-1.5">
                      <BarChart2 className="w-3 h-3 text-emerald-400" />
                      Attribute Breakdown
                    </div>
                    <div className="space-y-4">
                      {RADAR_KEYS.map((key, i) => (
                        <StatBar
                          key={key}
                          label={RADAR_LABELS[i]}
                          value={player.stats[key]}
                          color={accentColor}
                          delay={i * 0.07}
                        />
                      ))}
                    </div>

                    {/* Compare stat diff if active */}
                    {comparePlayer && (
                      <div className="pt-3 mt-3 border-t border-white/5 space-y-2">
                        <div className="text-[8px] font-mono uppercase tracking-widest text-purple-400 mb-2">
                          Stat Differential vs {comparePlayer.name.split(' ').pop()}
                        </div>
                        {RADAR_KEYS.map((key, i) => {
                          const diff = player.stats[key] - comparePlayer.stats[key];
                          return (
                            <div key={key} className="flex items-center justify-between text-[9px] font-mono">
                              <span className="text-white/40 uppercase">{RADAR_LABELS[i]}</span>
                              <span className={diff > 0 ? 'text-emerald-400' : diff < 0 ? 'text-red-400' : 'text-white/30'}>
                                {diff > 0 ? '+' : ''}{diff}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* ── Tactical Profile ── */}
                <div className="border border-white/8 bg-[#0a0b0a] p-6">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-1.5">
                    <Target className="w-3 h-3 text-emerald-400" />
                    Tactical Fingerprint
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <h3 className="text-sm font-mono text-white/70 uppercase tracking-wider">Scout Assessment</h3>
                      <p className="text-[10px] font-mono text-white/50 leading-relaxed">{player.description}</p>
                      <div>
                        <div className="text-[8px] font-mono uppercase tracking-widest text-white/25 mb-2">Key Instructions</div>
                        <p className="text-[10px] font-mono text-white/40 leading-relaxed italic">{player.instructions}</p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <div className="text-[8px] font-mono uppercase tracking-widest text-white/25 mb-2">Key Attributes</div>
                        <div className="flex flex-wrap gap-1.5">
                          {player.keyAttributes.map(attr => (
                            <span
                              key={attr}
                              className="text-[8px] font-mono px-2 py-1 border uppercase tracking-wider"
                              style={{ color: accentColor, borderColor: `${accentColor}30`, backgroundColor: `${accentColor}08` }}
                            >
                              {attr}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="space-y-2 pt-3 border-t border-white/5">
                        {[
                          { icon: Shield, label: 'Club', value: player.club },
                          { icon: Globe, label: 'Nationality', value: player.nationality },
                          { icon: DollarSign, label: 'Market Value', value: `€${player.marketValue}M` },
                          { icon: Star, label: 'Position', value: player.role },
                        ].map(({ icon: Icon, label, value }) => (
                          <div key={label} className="flex items-center justify-between text-[9px] font-mono">
                            <span className="flex items-center gap-1.5 text-white/30 uppercase">
                              <Icon className="w-3 h-3" />{label}
                            </span>
                            <span className="text-white/60 font-bold">{value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* ── Scouting Grade ── */}
                <div className="border border-white/8 bg-[#0a0b0a] p-6">
                  <div className="text-[9px] font-mono uppercase tracking-widest text-white/40 mb-4 flex items-center gap-1.5">
                    <Award className="w-3 h-3 text-emerald-400" />
                    Scouting Grade Matrix
                  </div>
                  <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
                    {RADAR_KEYS.map((key, i) => {
                      const v = player.stats[key];
                      const grade = v >= 90 ? 'S' : v >= 80 ? 'A' : v >= 70 ? 'B' : v >= 60 ? 'C' : 'D';
                      const gradeColor = v >= 90 ? '#10b981' : v >= 80 ? '#3b82f6' : v >= 70 ? '#f59e0b' : v >= 60 ? '#f97316' : '#ef4444';
                      return (
                        <motion.div
                          key={key}
                          initial={{ opacity: 0, scale: 0.85 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.07 }}
                          className="flex flex-col items-center gap-1 border border-white/6 bg-black/30 p-3"
                        >
                          <div className="text-[8px] font-mono uppercase tracking-wider text-white/35">{RADAR_LABELS[i]}</div>
                          <div
                            className="text-2xl font-serif font-light"
                            style={{ color: gradeColor }}
                          >
                            {grade}
                          </div>
                          <div className="text-[9px] font-mono text-white/50">{v}</div>
                        </motion.div>
                      );
                    })}
                  </div>

                  {/* Overall verdict */}
                  <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <div className="text-[8px] font-mono uppercase tracking-widest text-white/25 mb-1">Scout Verdict</div>
                      <p className="text-[10px] font-mono text-white/50">
                        {avgOvr >= 85
                          ? 'World-class profile. Immediate impact guaranteed at the highest level.'
                          : avgOvr >= 78
                          ? 'Elite performer. Capable of defining matches for top-5 league clubs.'
                          : avgOvr >= 70
                          ? 'Strong potential. Ready for consistent rotation at elite level.'
                          : 'Developing profile. Shows promise with room for significant growth.'}
                      </p>
                    </div>
                    <div
                      className="text-3xl font-serif font-light shrink-0 ml-6"
                      style={{ color: accentColor }}
                    >
                      {avgOvr >= 90 ? 'S+' : avgOvr >= 85 ? 'S' : avgOvr >= 80 ? 'A+' : avgOvr >= 75 ? 'A' : 'B+'}
                    </div>
                  </div>
                </div>

                {/* ── Compare CTA (if compare mode but no player) ── */}
                {compareMode && !comparePlayer && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border border-dashed border-purple-500/30 bg-purple-950/10 p-6 text-center space-y-2"
                  >
                    <BarChart2 className="w-6 h-6 text-purple-400 mx-auto" />
                    <p className="text-[10px] font-mono text-purple-400/70 uppercase tracking-widest">
                      Select a second player from the grid to compare
                    </p>
                  </motion.div>
                )}

                {/* Report footer */}
                <div className="flex items-center justify-between text-[8px] font-mono uppercase tracking-widest text-white/20 pt-2 border-t border-white/5">
                  <span>PITCHDECK Intelligence Engine • 2025-26 Season Data</span>
                  {mounted && (
                    <span>Report ID: {player.id.toUpperCase()}-{Date.now().toString().slice(-6)}</span>
                  )}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
