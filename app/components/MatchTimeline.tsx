/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { MatchEvent } from '../types/tactical';
import { 
  Play, 
  Flame, 
  ShieldAlert, 
  Compass, 
  HelpCircle, 
  Activity, 
  TrendingUp, 
  Eye, 
  Zap, 
  GitBranch, 
  Award,
  Clock
} from 'lucide-react';

interface MatchTimelineProps {
  events: MatchEvent[];
  onEventFocus: (tacticalStateId: string) => void;
}

export default function MatchTimeline({ events, onEventFocus }: MatchTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement | null>>(new Map());
  const [activeEventId, setActiveEventId] = useState<string>(events[0]?.id || '');

  // 1. Hook up Framer Motion scroll tracking of the local scrolling container
  const { scrollYProgress } = useScroll({
    container: containerRef,
  });

  // Transform scroll progress to animate height scale of the vertical tracking line
  const scaleYProgress = useTransform(scrollYProgress, [0, 1], [0, 1]);

  // 2. Track which card is closest to the middle of the scrolling viewport
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const container = containerRef.current;
      const containerRect = container.getBoundingClientRect();
      const containerCenter = containerRect.top + containerRect.height / 2.2; // slightly above dead center for better responsiveness

      let closestId = '';
      let minDistance = Infinity;

      events.forEach((evt) => {
        const el = cardRefs.current.get(evt.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const cardCenter = rect.top + rect.height / 2;
          const distance = Math.abs(cardCenter - containerCenter);
          if (distance < minDistance) {
            minDistance = distance;
            closestId = evt.id;
          }
        }
      });

      if (closestId && closestId !== activeEventId) {
        setActiveEventId(closestId);
        const activeEvt = events.find((e) => e.id === closestId);
        if (activeEvt) {
          onEventFocus(activeEvt.tacticalStateId);
        }
      }
    };

    const containerEl = containerRef.current;
    if (containerEl) {
      containerEl.addEventListener('scroll', handleScroll);
      // Trigger initial calculation
      setTimeout(handleScroll, 100);
    }

    return () => {
      if (containerEl) {
        containerEl.removeEventListener('scroll', handleScroll);
      }
    };
  }, [events, activeEventId, onEventFocus]);

  // Helper icons representing event types
  const getEventIcon = (type: MatchEvent['eventType']) => {
    switch (type) {
      case 'kickoff': return <Play className="w-4.5 h-4.5 text-white" />;
      case 'buildup': return <GitBranch className="w-4.5 h-4.5 text-emerald-400" />;
      case 'pressing': return <Flame className="w-4.5 h-4.5 text-amber-400" />;
      case 'lowblock': return <ShieldAlert className="w-4.5 h-4.5 text-blue-400" />;
      case 'goal': return <Award className="w-4.5 h-4.5 text-emerald-500 animate-bounce" />;
      case 'shot': return <Zap className="w-4.5 h-4.5 text-rose-500" />;
      default: return <Activity className="w-4.5 h-4.5 text-slate-400" />;
    }
  };

  // Helper styles for focused card border/background
  const getCardStatusClass = (id: string) => {
    if (id === activeEventId) {
      return 'border-emerald-500/40 bg-emerald-950/10 shadow-[0_4px_30px_rgba(16,185,129,0.06)]';
    }
    return 'border-white/10 bg-black/40 opacity-55 hover:opacity-85 hover:border-white/20';
  };

  return (
    <div className="w-full flex flex-col h-full" id="match-timeline-story-component">
      {/* Scroll instructions overlay */}
      <div className="flex justify-between items-center mb-4 text-[10px] font-mono text-white/40 uppercase tracking-widest border-b border-white/5 pb-2">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-emerald-400" />
          Chronological Match Ledger
        </span>
        <span className="animate-pulse flex items-center gap-1 text-emerald-400/80">
          <Eye className="w-3.5 h-3.5" /> Scroll to travel in time
        </span>
      </div>

      {/* Outer scroll container */}
      <div 
        ref={containerRef}
        className="flex-grow overflow-y-auto pr-2 space-y-8 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent select-none"
        style={{ maxHeight: '680px' }}
        id="timeline-scroll-viewport"
      >
        <div className="relative pl-8 md:pl-12 pb-16 pt-4" id="timeline-inner-container">
          {/* Base Background Track Line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-[2px] bg-white/[0.05]" />

          {/* Dynamic Scroll-Driven Glowing Tracking Line */}
          <motion.div 
            style={{ 
              scaleY: scaleYProgress, 
              originY: 0 
            }}
            className="absolute left-4 md:left-6 top-0 bottom-0 w-[2px] bg-gradient-to-b from-emerald-500 via-emerald-400 to-emerald-600 shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
          />

          {/* Timeline Cards Stack */}
          {events.map((evt, idx) => {
            const isFocused = evt.id === activeEventId;

            return (
              <div 
                key={evt.id}
                ref={(el) => { cardRefs.current.set(evt.id, el); }}
                className="relative mb-12 last:mb-0"
                id={`timeline-node-${evt.id}`}
              >
                {/* Left Absolute Node Dot Indicator */}
                <div className="absolute -left-[32px] md:-left-[44px] top-4 z-20 flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: isFocused ? [1, 1.25, 1] : 1,
                      borderColor: isFocused ? 'rgba(16,185,129,0.8)' : 'rgba(255,255,255,0.1)'
                    }}
                    transition={{ repeat: isFocused ? Infinity : 0, duration: 2.5 }}
                    className={`w-8 h-8 rounded-full border-2 bg-[#050605] flex items-center justify-center shadow-lg transition-colors duration-300 ${
                      isFocused ? 'border-emerald-400 text-emerald-400' : 'border-white/10 text-white/30'
                    }`}
                  >
                    {getEventIcon(evt.eventType)}
                  </motion.div>
                </div>

                {/* Main Card with staggered reveal on view entry */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-5% 0px -5% 0px' }}
                  transition={{ duration: 0.45, ease: 'easeOut', delay: Math.min(0.15, idx * 0.05) }}
                  whileHover={{ scale: 1.01 }}
                  className={`border p-5 md:p-6 transition-all duration-300 rounded-none relative group cursor-pointer ${getCardStatusClass(evt.id)}`}
                  onClick={() => {
                    setActiveEventId(evt.id);
                    onEventFocus(evt.tacticalStateId);
                    // scroll to centered element smoothly
                    cardRefs.current.get(evt.id)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                >
                  {/* Top Header details */}
                  <div className="flex justify-between items-start gap-2 mb-2.5">
                    <div>
                      {/* Minute Tag */}
                      <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1.5 border border-emerald-500/20">
                        MIN {evt.minute}'
                      </span>
                      <span className="text-[9px] font-mono text-white/45 uppercase tracking-widest ml-3 hidden sm:inline-block">
                        • Phase: {evt.eventType}
                      </span>
                    </div>

                    {/* Active State / Mode pill */}
                    <span className="text-[8px] font-mono uppercase tracking-[0.15em] bg-white/5 border border-white/10 px-2 py-0.5 text-white/60">
                      Shape: {evt.tacticalStateId}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-serif text-white group-hover:text-emerald-400 transition-colors leading-tight mb-2">
                    {evt.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-300 leading-relaxed font-sans mb-3 font-light">
                    {evt.description}
                  </p>

                  {/* Sync Indicator/Feedback */}
                  <div className="flex justify-between items-center text-[9px] font-mono border-t border-white/5 pt-3">
                    <span className="text-white/30 uppercase tracking-wider">
                      Side: <strong className="text-white/60 font-bold">{evt.side === 'left' ? 'REAL MADRID' : 'MANCHESTER CITY'}</strong>
                    </span>
                    {isFocused && (
                      <span className="text-emerald-400 flex items-center gap-1 animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        PITCH LIVE SYNCED
                      </span>
                    )}
                  </div>

                  {/* Corner Accent Glow */}
                  {isFocused && (
                    <div className="absolute top-0 right-0 w-8 h-8 bg-gradient-to-bl from-emerald-500/10 to-transparent pointer-events-none" />
                  )}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
