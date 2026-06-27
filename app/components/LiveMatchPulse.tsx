/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useRef } from 'react';
import { Activity, Zap, TrendingUp, Target, Shield, Users } from 'lucide-react';

interface StatBar {
  label: string;
  homeVal: number;
  awayVal: number;
  unit?: string;
}

const MATCH_STATS: StatBar[] = [
  { label: 'Possession', homeVal: 58, awayVal: 42, unit: '%' },
  { label: 'xG',         homeVal: 2.1, awayVal: 0.8, unit: '' },
  { label: 'Shots',      homeVal: 14,  awayVal: 7 },
  { label: 'Passes',     homeVal: 487, awayVal: 312 },
  { label: 'Press Int.', homeVal: 23,  awayVal: 11 },
  { label: 'PPDA',       homeVal: 8.2, awayVal: 14.6, unit: '' },
];

const LIVE_EVENTS = [
  { min: "12'", type: 'goal',   team: 'home', text: "Vinicius Jr. taps in from close range — 1-0" },
  { min: "28'", type: 'card',   team: 'away', text: "Casemiro receives yellow for tactical foul" },
  { min: "41'", type: 'chance', team: 'away', text: "Salah one-on-one — denied by Courtois!" },
  { min: "67'", type: 'goal',   team: 'away', text: "Núñez equalises with a header — 1-1" },
  { min: "74'", type: 'sub',    team: 'home', text: "Bellingham replaces Kroos in midfield pivot" },
  { min: "83'", type: 'goal',   team: 'home', text: "Mbappé fires low into the corner — 2-1 " },
];

function useCountUp(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const isFloat = !Number.isInteger(target);
    const step = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp;
      const progress = Math.min((timestamp - startRef.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(isFloat ? parseFloat((eased * target).toFixed(1)) : Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    const raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);

  return value;
}

function MiniStatRow({ stat, animate }: { stat: StatBar; animate: boolean }) {
  const total = stat.homeVal + stat.awayVal;
  const homePct = (stat.homeVal / total) * 100;

  return (
    <div className="space-y-1 font-mono text-[9.5px]">
      <div className="flex justify-between text-white/50">
        <span className="text-emerald-300 font-bold tabular-nums">
          {animate ? stat.homeVal : 0}{stat.unit}
        </span>
        <span className="text-white/35 uppercase tracking-wider">{stat.label}</span>
        <span className="text-white/60 tabular-nums">
          {animate ? stat.awayVal : 0}{stat.unit}
        </span>
      </div>
      <div className="h-1 bg-white/5 flex overflow-hidden">
        <div
          className="h-full bg-emerald-500 transition-all duration-1000 ease-out"
          style={{ width: animate ? `${homePct}%` : '50%' }}
        />
        <div
          className="h-full bg-white/25 transition-all duration-1000 ease-out"
          style={{ width: animate ? `${100 - homePct}%` : '50%' }}
        />
      </div>
    </div>
  );
}

export default function LiveMatchPulse() {
  const [visible, setVisible] = useState(false);
  const [matchMinute, setMatchMinute] = useState(83);
  const ref = useRef<HTMLDivElement>(null);

  // Intersection Observer — animate when in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // Tick match minute up
  useEffect(() => {
    if (!visible) return;
    const interval = setInterval(() => {
      setMatchMinute(prev => (prev >= 90 ? 90 : prev + 1));
    }, 8000);
    return () => clearInterval(interval);
  }, [visible]);

  const homeGoals = useCountUp(visible ? 2 : 0, 800);
  const awayGoals = useCountUp(visible ? 1 : 0, 1000);

  const eventTypeStyle = (type: string) => {
    switch (type) {
      case 'goal':   return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30';
      case 'card':   return 'text-amber-400  bg-amber-500/10  border-amber-500/30';
      case 'chance': return 'text-blue-400   bg-blue-500/10   border-blue-500/30';
      case 'sub':    return 'text-white/50   bg-white/5       border-white/10';
      default:       return 'text-white/40   bg-white/5       border-white/10';
    }
  };

  const eventIcon = (type: string) => {
    switch (type) {
      case 'goal':   return '⚽';
      case 'card':   return '🟨';
      case 'chance': return '🎯';
      case 'sub':    return '↕';
      default:       return '•';
    }
  };

  return (
    <div
      ref={ref}
      className="border border-white/[0.08] bg-[#0a0b0a] relative overflow-hidden group"
    >
      {/* Corner accent */}
      <div className="absolute top-0 left-0 w-16 h-16 bg-emerald-500/5 blur-2xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-24 h-24 bg-emerald-500/3 blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-white/[0.01]">
        <div className="flex items-center gap-2">
          <div className="relative flex items-center justify-center w-5 h-5">
            <div className="absolute inset-0 rounded-full bg-emerald-500/20 animate-ping" style={{ animationDuration: '2s' }} />
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <span className="text-[9px] font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold animate-flicker">
            LIVE MATCH PULSE
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[9px] text-white/35 uppercase tracking-wider">UCL Final</span>
          <div className="bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 font-mono text-[10px] text-emerald-300 font-bold tabular-nums">
            {matchMinute}&apos;
          </div>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Scoreboard */}
        <div className="flex items-center justify-between">
          <div className="flex-1 text-left">
            <div className="font-serif italic text-white text-lg uppercase leading-none">Real Madrid</div>
            <div className="text-[9px] font-mono text-white/40 mt-0.5 uppercase tracking-wider">Home</div>
          </div>
          <div className="flex items-center gap-3 px-4">
            <span
              className="text-4xl font-mono font-bold tabular-nums text-white animate-count-up"
              style={{ textShadow: '0 0 24px rgba(16,185,129,0.4)' }}
            >
              {homeGoals}
            </span>
            <span className="text-white/20 text-xl font-mono">—</span>
            <span className="text-4xl font-mono font-bold tabular-nums text-white/70 animate-count-up">
              {awayGoals}
            </span>
          </div>
          <div className="flex-1 text-right">
            <div className="font-serif italic text-white text-lg uppercase leading-none">Liverpool</div>
            <div className="text-[9px] font-mono text-white/40 mt-0.5 uppercase tracking-wider">Away</div>
          </div>
        </div>

        {/* Match Stats */}
        <div className="space-y-2.5 border-t border-white/[0.05] pt-4">
          <h4 className="text-[8.5px] font-mono uppercase tracking-[0.2em] text-white/35 flex items-center gap-1.5">
            <Activity className="w-3 h-3 text-emerald-400" />
            Match Analytics
          </h4>
          {MATCH_STATS.map(stat => (
            <MiniStatRow key={stat.label} stat={stat} animate={visible} />
          ))}
        </div>

        {/* Key Events Feed */}
        <div className="border-t border-white/[0.05] pt-4 space-y-2">
          <h4 className="text-[8.5px] font-mono uppercase tracking-[0.2em] text-white/35 flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-emerald-400" />
            Key Events
          </h4>
          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {LIVE_EVENTS.slice().reverse().map((event, i) => (
              <div
                key={i}
                className={`flex items-start gap-2.5 px-2.5 py-1.5 border text-[9.5px] font-mono animate-stagger ${eventTypeStyle(event.type)}`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <span className="shrink-0 font-bold tabular-nums">{event.min}</span>
                <span className="shrink-0">{eventIcon(event.type)}</span>
                <span className="text-white/65">{event.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
