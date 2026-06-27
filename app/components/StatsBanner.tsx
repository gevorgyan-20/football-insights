/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, Users, DollarSign, Target, Activity, Zap } from 'lucide-react';

interface StatItem {
  label: string;
  value: string;
  delta?: string;
  positive?: boolean;
  icon: React.ElementType;
}

const GLOBAL_STATS: StatItem[] = [
  { label: 'Active Profiles',   value: '248',    delta: '+12',  positive: true,  icon: Users },
  { label: 'Transfer Volume',   value: '€4.7B',  delta: '+8%',  positive: true,  icon: DollarSign },
  { label: 'Scouted Talents',   value: '1,842',  delta: '+34',  positive: true,  icon: Target },
  { label: 'Avg xG / Match',    value: '2.34',   delta: '−0.1', positive: false, icon: Activity },
  { label: 'Tactical Sessions', value: '9,611',  delta: '+203', positive: true,  icon: TrendingUp },
  { label: 'Live Formations',   value: '18',     icon: Zap },
];

function AnimatedNumber({ target }: { target: string }) {
  const [displayed, setDisplayed] = useState(target);
  const hasNumber = /\d/.test(target);

  useEffect(() => {
    if (!hasNumber) return;
    // Brief scramble effect
    let count = 0;
    const chars = '0123456789';
    const interval = setInterval(() => {
      if (count > 8) {
        setDisplayed(target);
        clearInterval(interval);
        return;
      }
      setDisplayed(
        target.replace(/\d/g, () => chars[Math.floor(Math.random() * 10)])
      );
      count++;
    }, 50);
    return () => clearInterval(interval);
  }, [target, hasNumber]);

  return <span>{displayed}</span>;
}

export default function StatsBanner() {
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="border border-white/[0.07] bg-[#090a09] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 divide-x divide-y divide-white/[0.05]"
    >
      {GLOBAL_STATS.map((stat, i) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex flex-col justify-between p-4 group hover:bg-white/[0.03] transition-colors duration-200"
            style={{
              opacity: inView ? 1 : 0,
              transform: inView ? 'translateY(0)' : 'translateY(8px)',
              transition: `opacity 0.4s ease ${i * 60}ms, transform 0.4s ease ${i * 60}ms`,
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <Icon className="w-3.5 h-3.5 text-white/25 group-hover:text-emerald-400 transition-colors duration-300" />
              {stat.delta && (
                <span
                  className={`text-[8px] font-mono font-bold px-1.5 py-0.5 ${
                    stat.positive !== false
                      ? 'text-emerald-400 bg-emerald-500/10'
                      : 'text-red-400 bg-red-500/10'
                  }`}
                >
                  {stat.delta}
                </span>
              )}
            </div>
            <div className="font-mono font-bold text-white text-lg tabular-nums leading-none group-hover:text-emerald-200 transition-colors duration-200">
              {inView ? <AnimatedNumber target={stat.value} /> : '—'}
            </div>
            <div className="text-[8.5px] font-mono text-white/30 uppercase tracking-wider mt-1">
              {stat.label}
            </div>
          </div>
        );
      })}
    </div>
  );
}
