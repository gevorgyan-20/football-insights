/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, useInView, AnimatePresence } from 'motion/react';
import AppShell from '../components/AppShell';
import {
  Activity, BarChart2, Shield, Users, Globe, Zap,
  ArrowRight, ChevronRight, TrendingUp, Database,
  Eye, Target, Award, Clock, Star, Play
} from 'lucide-react';

/* ─── Animated number counter ─── */
function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2000 }: {
  target: number; suffix?: string; prefix?: string; duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const step = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

/* ─── Typing effect hook ─── */
function useTypingEffect(words: string[], speed = 80, pause = 2000) {
  const [display, setDisplay] = useState('');
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), speed);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), speed / 2);
    } else {
      setDeleting(false);
      setWordIdx(w => (w + 1) % words.length);
    }

    setDisplay(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words, speed, pause]);

  return display;
}

/* ─── Scroll reveal wrapper ─── */
function Reveal({ children, delay = 0, className = '' }: {
  children: React.ReactNode; delay?: number; className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Feature card data ─── */
const FEATURES = [
  {
    icon: Activity,
    label: 'Live Pitch Engine',
    desc: 'Interactive tactical board with real player data. Drag, drop and simulate any formation from Europe\'s elite.',
    href: '/',
    color: '#10b981',
    tag: 'LIVE',
  },
  {
    icon: Users,
    label: 'Player Intelligence',
    desc: 'Deep scouting profiles for 20+ elite players across all positions with real stat breakdowns and market values.',
    href: '/players',
    color: '#3b82f6',
    tag: 'DATABASE',
  },
  {
    icon: Shield,
    label: 'Club Fingerprints',
    desc: 'Tactical DNA analysis of 8 European powerhouses — strengths, weaknesses, and squad depth sector ratings.',
    href: '/clubs',
    color: '#f59e0b',
    tag: 'ANALYSIS',
  },
  {
    icon: Globe,
    label: 'League Intelligence',
    desc: 'Real 2025-26 standings across Premier League, La Liga, Bundesliga & Serie A with full scorer tables.',
    href: '/leagues',
    color: '#8b5cf6',
    tag: 'LIVE DATA',
  },
  {
    icon: BarChart2,
    label: 'Squad Analyzer',
    desc: 'Head-to-head tactical matchup simulator. Input two clubs, run simulations and get xG-powered predictions.',
    href: '/comparisons',
    color: '#ec4899',
    tag: 'AI ENGINE',
  },
  {
    icon: Star,
    label: 'Scouting Watchlist',
    desc: 'Build your personal shortlist of targets. Save and track players across all positions and leagues.',
    href: '/watchlist',
    color: '#f97316',
    tag: 'PERSONAL',
  },
];

/* ─── Capability bars ─── */
const CAPABILITIES = [
  { label: 'Tactical Data Accuracy',     value: 97 },
  { label: 'Club Coverage (Europe)',      value: 100 },
  { label: 'Transfer Intel Speed',        value: 94 },
  { label: 'Player Scouting Depth',       value: 91 },
  { label: 'Live Match Simulation',       value: 88 },
  { label: 'Formation Analysis Engine',   value: 96 },
];

/* ─── Partner clubs ticker ─── */
const CLUBS = [
  'Manchester City', 'Real Madrid', 'Bayern Munich', 'Barcelona',
  'Arsenal', 'Liverpool', 'PSG', 'Inter Milan',
  'Borussia Dortmund', 'Atlético Madrid', 'Chelsea', 'Juventus',
  'Napoli', 'AC Milan', 'Tottenham', 'Bayer Leverkusen',
];

/* ─── Testimonial/intel quotes ─── */
const INTEL_QUOTES = [
  { text: 'Positional overloads are the new standard in elite pressing systems.', author: 'Tactical Analysis Unit' },
  { text: 'xG efficiency gaps widen when teams lack compact defensive shape in transition.', author: 'Data Intelligence Desk' },
  { text: 'The half-space has become the most contested zone in modern football.', author: 'Formation Lab' },
  { text: 'High-press teams average 2.3 more possessions per game in the final third.', author: 'Match Data Engine' },
];

/* ════════════════════════════════════════════════ */
export default function HomePage() {
  const typedWord = useTypingEffect([
    'Tactical Intelligence',
    'Squad Analytics',
    'Formation Science',
    'Transfer Insights',
    'Match Simulation',
  ]);

  const [activeQuote, setActiveQuote] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setActiveQuote(q => (q + 1) % INTEL_QUOTES.length), 4000);
    return () => clearInterval(t);
  }, []);

  return (
    <AppShell>
      <div className="-mx-4 sm:-mx-6 lg:-mx-8 overflow-x-hidden">

        {/* ══════════════════════════════════════════
            HERO SECTION
        ══════════════════════════════════════════ */}
        <section className="relative min-h-[92vh] flex flex-col items-center justify-center overflow-hidden px-6">

          {/* Animated pitch grid background */}
          <div className="absolute inset-0 pointer-events-none select-none">
            {/* Base dark layer */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#020403] via-[#070808] to-[#070808]" />

            {/* Rotating pitch grid */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] animate-grid-rotate">
              <svg width="900" height="900" viewBox="0 0 900 900" fill="none" className="text-emerald-400">
                {/* Outer rect */}
                <rect x="60" y="60" width="780" height="780" stroke="currentColor" strokeWidth="2"/>
                {/* Center line */}
                <line x1="60" y1="450" x2="840" y2="450" stroke="currentColor" strokeWidth="1.5"/>
                {/* Center circle */}
                <circle cx="450" cy="450" r="100" stroke="currentColor" strokeWidth="1.5"/>
                <circle cx="450" cy="450" r="6" fill="currentColor"/>
                {/* Penalty boxes */}
                <rect x="60" y="285" width="160" height="330" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="680" y="285" width="160" height="330" stroke="currentColor" strokeWidth="1.5"/>
                {/* Goal boxes */}
                <rect x="60" y="375" width="60" height="150" stroke="currentColor" strokeWidth="1.5"/>
                <rect x="780" y="375" width="60" height="150" stroke="currentColor" strokeWidth="1.5"/>
                {/* Penalty spots */}
                <circle cx="170" cy="450" r="5" fill="currentColor"/>
                <circle cx="730" cy="450" r="5" fill="currentColor"/>
                {/* Corner arcs */}
                <path d="M60 80 Q80 60 100 60" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M800 60 Q820 60 840 80" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M60 820 Q60 840 80 840" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                <path d="M820 840 Q840 840 840 820" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                {/* Hex grid overlay */}
                <line x1="60" y1="300" x2="840" y2="300" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8"/>
                <line x1="60" y1="600" x2="840" y2="600" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8"/>
                <line x1="300" y1="60" x2="300" y2="840" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8"/>
                <line x1="600" y1="60" x2="600" y2="840" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 8"/>
              </svg>
            </div>

            {/* Scan line sweep */}
            <div
              className="absolute left-0 right-0 h-[2px] animate-scan-line pointer-events-none"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(16,185,129,0.6), transparent)' }}
            />

            {/* Radial glow */}
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }}
            />

            {/* Floating particles */}
            {[
              { cls: 'animate-particle',   top: '20%', left: '15%', size: 4 },
              { cls: 'animate-particle-2', top: '35%', left: '80%', size: 3 },
              { cls: 'animate-particle-3', top: '65%', left: '10%', size: 5 },
              { cls: 'animate-particle-4', top: '75%', left: '75%', size: 3 },
              { cls: 'animate-particle-5', top: '50%', left: '50%', size: 4 },
            ].map((p, i) => (
              <div
                key={i}
                className={`absolute rounded-full bg-emerald-400 ${p.cls}`}
                style={{ top: p.top, left: p.left, width: p.size, height: p.size, opacity: 0.5 }}
              />
            ))}
          </div>

          {/* Hero content */}
          <div className="relative z-10 text-center max-w-5xl mx-auto">

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex justify-center mb-8"
            >
              <img src="/logo.png" alt="PitchDeck" className="h-28 w-auto object-contain animate-float" />
            </motion.div>

            {/* Sub-label */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 mb-6"
            >
              <span className="w-8 h-[1px] bg-emerald-500/60" />
              <span className="text-[10px] font-mono uppercase tracking-[0.3em] text-emerald-400/80">
                European Football Intelligence Platform
              </span>
              <span className="w-8 h-[1px] bg-emerald-500/60" />
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="text-5xl sm:text-7xl lg:text-8xl font-serif font-light uppercase tracking-tight text-white leading-none mb-4"
            >
              The Future of
              <br />
              <span className="italic text-emerald-400 animate-neon-pulse">
                {typedWord}
                <span className="animate-blink text-white/60 ml-1">|</span>
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-white/50 font-mono text-sm leading-relaxed max-w-xl mx-auto mt-6 mb-10"
            >
              PITCHDECK aggregates real-time European football data into a
              precision analytics suite — tactical boards, squad analyzers,
              live standings, and transfer intelligence all in one platform.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/"
                className="group flex items-center gap-2.5 px-7 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs uppercase tracking-widest font-bold transition-all duration-200 hover:shadow-[0_0_30px_rgba(16,185,129,0.5)]"
              >
                <Play className="w-3.5 h-3.5" />
                Open Pitch Engine
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/clubs"
                className="flex items-center gap-2.5 px-7 py-3 border border-white/15 hover:border-emerald-500/40 text-white/70 hover:text-white font-mono text-xs uppercase tracking-widest font-bold transition-all duration-200"
              >
                <Shield className="w-3.5 h-3.5" />
                Explore Club Intel
              </Link>
            </motion.div>

            {/* Quick stat pills */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.85 }}
              className="flex flex-wrap items-center justify-center gap-3 mt-12"
            >
              {[
                { icon: Globe, label: '4 Leagues' },
                { icon: Shield, label: '8 Clubs' },
                { icon: Users, label: '20+ Players' },
                { icon: Activity, label: 'Live Data' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-1.5 px-3 py-1 border border-white/8 bg-white/[0.03] text-white/50 font-mono text-[10px] uppercase tracking-wider">
                  <Icon className="w-3 h-3 text-emerald-400" />
                  {label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-[9px] font-mono uppercase tracking-widest text-white/25">Scroll</span>
            <div className="w-[1px] h-8 bg-gradient-to-b from-white/20 to-transparent animate-pulse" />
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════
            LIVE STATS COUNTER BAND
        ══════════════════════════════════════════ */}
        <section className="border-y border-white/8 bg-[#030504]/80 py-10 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Players Indexed',    target: 20,    suffix: '+',  prefix: '', icon: Users },
              { label: 'Clubs Profiled',     target: 8,     suffix: '',   prefix: '', icon: Shield },
              { label: 'Formations Mapped',  target: 12,    suffix: '+',  prefix: '', icon: Target },
              { label: 'Transfer Records',   target: 12,    suffix: '+',  prefix: '', icon: TrendingUp },
            ].map(({ label, target, suffix, prefix, icon: Icon }) => (
              <Reveal key={label}>
                <div className="flex flex-col items-center gap-2">
                  <Icon className="w-5 h-5 text-emerald-400 mb-1" />
                  <div className="text-4xl font-serif font-light text-white">
                    <AnimatedCounter target={target} suffix={suffix} prefix={prefix} />
                  </div>
                  <div className="text-[9px] font-mono uppercase tracking-widest text-white/35">{label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════
            INTEL QUOTE ROTATOR
        ══════════════════════════════════════════ */}
        <section className="py-8 px-6 border-b border-white/5 bg-black/20">
          <div className="max-w-3xl mx-auto text-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeQuote}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <p className="text-sm font-serif italic text-white/55 leading-relaxed">
                  "{INTEL_QUOTES[activeQuote].text}"
                </p>
                <p className="text-[9px] font-mono uppercase tracking-widest text-emerald-400/60 mt-2">
                  — {INTEL_QUOTES[activeQuote].author}
                </p>
              </motion.div>
            </AnimatePresence>
            <div className="flex justify-center gap-1.5 mt-4">
              {INTEL_QUOTES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveQuote(i)}
                  className={`w-5 h-[2px] transition-all duration-300 cursor-pointer ${i === activeQuote ? 'bg-emerald-400' : 'bg-white/15'}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            FEATURES GRID
        ══════════════════════════════════════════ */}
        <section className="py-20 px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="flex items-center gap-3 mb-3">
                <span className="w-8 h-[1px] bg-white/30" />
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40">Platform Modules</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-serif font-light text-white uppercase mb-2">
                Everything you need to <span className="italic text-emerald-400">master</span> football
              </h2>
              <p className="text-white/40 font-mono text-xs max-w-lg mt-2 mb-12">
                Six interconnected intelligence modules, each feeding real data into a unified analytical ecosystem.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <Reveal key={f.label} delay={i * 0.07}>
                    <Link href={f.href} className="group block">
                      <div
                        className="h-full border border-white/8 bg-[#0a0b0a] p-6 relative overflow-hidden transition-all duration-300 hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_8px_40px_rgba(0,0,0,0.6)]"
                        style={{ '--accent': f.color } as React.CSSProperties}
                      >
                        {/* Top colour stripe */}
                        <div
                          className="absolute top-0 left-0 right-0 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                          style={{ backgroundColor: f.color }}
                        />
                        {/* Background glow */}
                        <div
                          className="absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl"
                          style={{ backgroundColor: f.color }}
                        />
                        {/* Tag */}
                        <div className="flex justify-between items-start mb-5">
                          <div
                            className="p-2 border"
                            style={{ borderColor: `${f.color}30`, backgroundColor: `${f.color}10` }}
                          >
                            <Icon className="w-4 h-4" style={{ color: f.color }} />
                          </div>
                          <span
                            className="text-[8px] font-mono px-2 py-0.5 border uppercase tracking-widest font-bold"
                            style={{ color: f.color, borderColor: `${f.color}30` }}
                          >
                            {f.tag}
                          </span>
                        </div>
                        <h3 className="text-base font-serif italic text-white uppercase mb-2 group-hover:text-emerald-100 transition-colors">
                          {f.label}
                        </h3>
                        <p className="text-[10px] font-mono text-white/40 leading-relaxed mb-4">{f.desc}</p>
                        <div className="flex items-center gap-1 text-[9px] font-mono uppercase tracking-widest text-white/25 group-hover:text-emerald-400 transition-colors">
                          <span>Open Module</span>
                          <ChevronRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CAPABILITY BARS SECTION
        ══════════════════════════════════════════ */}
        <section className="py-20 px-6 border-t border-white/5 bg-[#040605]/60">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left — copy */}
            <Reveal>
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-white/30" />
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40">Platform Capabilities</span>
                </div>
                <h2 className="text-3xl lg:text-4xl font-serif font-light text-white uppercase leading-tight">
                  Built on <span className="italic text-emerald-400">real data.</span>
                  <br />Powered by precision.
                </h2>
                <p className="text-white/40 font-mono text-xs leading-relaxed max-w-sm">
                  Every metric, every squad rating, every tactical profile in PITCHDECK
                  is sourced from verified 2025-26 season data — updated in real time
                  as the football world evolves.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  {[
                    { icon: Database, label: 'Verified 2025-26 Data' },
                    { icon: Zap,      label: 'Live Match Simulation' },
                    { icon: Eye,      label: 'Scouting Intelligence' },
                    { icon: Clock,    label: 'Transfer Tracking' },
                  ].map(({ icon: Icon, label }) => (
                    <div key={label} className="flex items-center gap-2 text-[10px] font-mono text-white/50 uppercase tracking-wider">
                      <Icon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {label}
                    </div>
                  ))}
                </div>
                <Link
                  href="/comparisons"
                  className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 border border-emerald-500/30 bg-emerald-500/5 hover:bg-emerald-500/15 text-emerald-400 font-mono text-xs uppercase tracking-widest transition-all duration-200"
                >
                  <Award className="w-3.5 h-3.5" />
                  Try the Analyzer
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </Reveal>

            {/* Right — capability bars */}
            <div className="space-y-5">
              {CAPABILITIES.map((cap, i) => (
                <Reveal key={cap.label} delay={i * 0.08}>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-white/60">{cap.label}</span>
                      <span className="text-[10px] font-mono font-bold text-white">{cap.value}%</span>
                    </div>
                    <div className="h-[3px] bg-white/5 border border-white/5 relative overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${cap.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="absolute inset-y-0 left-0 bg-emerald-500"
                      />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CLUBS MARQUEE BAND
        ══════════════════════════════════════════ */}
        <section className="py-10 border-y border-white/5 bg-black/30 overflow-hidden">
          <div className="text-center mb-4">
            <span className="text-[8px] font-mono uppercase tracking-[0.35em] text-white/25">
              Clubs in the intelligence network
            </span>
          </div>
          {/* Forward ticker */}
          <div className="relative flex overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...CLUBS, ...CLUBS].map((club, i) => (
                <span key={i} className="mx-6 text-[11px] font-mono uppercase tracking-[0.2em] text-white/30">
                  <span className="text-emerald-400/60 mr-2">◆</span>
                  {club}
                </span>
              ))}
            </div>
          </div>
          {/* Reverse ticker */}
          <div className="relative flex overflow-hidden mt-3">
            <div className="flex animate-marquee-reverse whitespace-nowrap">
              {[...CLUBS, ...CLUBS].reverse().map((club, i) => (
                <span key={i} className="mx-6 text-[11px] font-mono uppercase tracking-[0.2em] text-white/20">
                  <span className="text-white/20 mr-2">◇</span>
                  {club}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            ABOUT / MISSION SECTION
        ══════════════════════════════════════════ */}
        <section className="py-24 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Decorative side element */}
            <div className="lg:col-span-4 flex justify-center">
              <Reveal>
                <div className="relative w-56 h-56">
                  {/* Outer rings */}
                  <div className="absolute inset-0 border border-emerald-500/15 rounded-full animate-spin-slow" />
                  <div className="absolute inset-4 border border-white/8 rounded-full" style={{ animationDirection: 'reverse' }} />
                  <div className="absolute inset-8 border border-emerald-500/20 rounded-full" />
                  {/* Center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                      <div className="absolute inset-0 blur-2xl bg-emerald-500/20 rounded-full" />
                      <img src="/logo.png" alt="PITCHDECK" className="w-24 h-24 object-contain relative z-10 animate-float" />
                    </div>
                  </div>
                  {/* Orbit dots */}
                  {[0, 60, 120, 180, 240, 300].map((angle) => (
                    <div
                      key={angle}
                      className="absolute w-2 h-2 rounded-full bg-emerald-400/50 animate-pulse"
                      style={{
                        top: `${50 + 46 * Math.sin((angle * Math.PI) / 180)}%`,
                        left: `${50 + 46 * Math.cos((angle * Math.PI) / 180)}%`,
                        transform: 'translate(-50%, -50%)',
                        animationDelay: `${angle / 60 * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
              </Reveal>
            </div>

            {/* Text */}
            <div className="lg:col-span-8 space-y-6">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-white/30" />
                  <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-white/40">About PitchDeck</span>
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h2 className="text-3xl lg:text-4xl font-serif font-light text-white uppercase leading-tight">
                  We decode football's most<br />
                  <span className="italic text-emerald-400">complex systems</span>
                </h2>
              </Reveal>
              <Reveal delay={0.2}>
                <p className="text-white/45 font-mono text-xs leading-relaxed max-w-lg">
                  PITCHDECK was built for a single purpose: to give football analysts,
                  scouts, and tacticians a premium intelligence layer that turns raw
                  match data into strategic clarity. Every club fingerprint, every
                  formation simulator, every transfer record in this platform
                  represents real 2025-26 European football truth.
                </p>
              </Reveal>
              <Reveal delay={0.3}>
                <p className="text-white/35 font-mono text-xs leading-relaxed max-w-lg">
                  From Manchester City's positional overloads to Inter Milan's Scudetto
                  title run under Cristian Chivu — we track the tactical shifts that
                  define the modern game.
                </p>
              </Reveal>
              <Reveal delay={0.4}>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Tactical Science', 'Real Data', 'European Focus', '2025-26 Season', 'Live Simulation'].map(tag => (
                    <span key={tag} className="text-[8px] font-mono uppercase px-2 py-1 border border-white/10 text-white/35 tracking-wider">
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            CTA SECTION
        ══════════════════════════════════════════ */}
        <section className="py-24 px-6 border-t border-white/8 relative overflow-hidden">
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(16,185,129,0.06) 0%, transparent 70%)' }}
          />

          <div className="max-w-3xl mx-auto text-center relative z-10">
            <Reveal>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-emerald-400/70">Platform Live</span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="text-4xl lg:text-6xl font-serif font-light text-white uppercase leading-none mb-6">
                Start your <span className="italic text-emerald-400">analysis</span> now
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="text-white/40 font-mono text-xs leading-relaxed mb-10 max-w-md mx-auto">
                Dive into the pitch engine, explore club fingerprints,
                scout elite players, and simulate tactical matchups — all in one place.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/"
                  className="group flex items-center gap-2.5 px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono text-xs uppercase tracking-widest font-bold transition-all duration-200 hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]"
                >
                  <Activity className="w-4 h-4" />
                  Open Pitch Engine
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/players"
                  className="flex items-center gap-2.5 px-8 py-3.5 border border-white/12 hover:border-white/25 text-white/60 hover:text-white font-mono text-xs uppercase tracking-widest font-bold transition-all duration-200"
                >
                  <Users className="w-4 h-4" />
                  Scout Players
                </Link>
              </div>
            </Reveal>

            {/* Mini stats row */}
            <Reveal delay={0.5}>
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 mt-14 pt-10 border-t border-white/6">
                {[
                  { label: 'Leagues', value: '4' },
                  { label: 'Clubs', value: '8' },
                  { label: 'Players', value: '20+' },
                  { label: 'Formations', value: '12+' },
                  { label: 'Data Accuracy', value: '97%' },
                ].map(({ label, value }) => (
                  <div key={label} className="text-center">
                    <div className="text-lg font-serif text-white">{value}</div>
                    <div className="text-[8px] font-mono uppercase tracking-widest text-white/30">{label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ══════════════════════════════════════════
            FOOTER
        ══════════════════════════════════════════ */}
        <footer className="border-t border-white/6 bg-[#030404] py-10 px-6">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="PitchDeck" className="h-8 w-auto object-contain opacity-70" />
              <div>
                <div className="text-[8px] font-mono uppercase tracking-widest text-white/25">Football Data Analytics</div>
                <div className="text-[8px] font-mono uppercase tracking-widest text-white/15 mt-0.5">© 2025–26 PITCHDECK. All rights reserved.</div>
              </div>
            </div>
            <nav className="flex flex-wrap justify-center gap-4">
              {[
                { name: 'Pitch', href: '/' },
                { name: 'Players', href: '/players' },
                { name: 'Clubs', href: '/clubs' },
                { name: 'Leagues', href: '/leagues' },
                { name: 'Analyzer', href: '/comparisons' },
                { name: 'Watchlist', href: '/watchlist' },
              ].map(({ name, href }) => (
                <Link
                  key={name}
                  href={href}
                  className="text-[9px] font-mono uppercase tracking-wider text-white/30 hover:text-emerald-400 transition-colors"
                >
                  {name}
                </Link>
              ))}
            </nav>
          </div>
        </footer>

      </div>
    </AppShell>
  );
}
