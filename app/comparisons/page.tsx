/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useMemo } from 'react';
import { Compass, Sparkles, AlertTriangle, ShieldAlert, ArrowRightLeft, Info } from 'lucide-react';
import AppShell from '../components/AppShell';
import FootballPitch from '../components/FootballPitch';
import { FORMATIONS } from '../data/formations';
import { PlayerNode } from '../types/tactical';

export default function TacticalAnalyzer() {
  const [formationAId, setFormationAId] = useState<string>(FORMATIONS[0].id);
  const [formationBId, setFormationBId] = useState<string>(FORMATIONS[1]?.id || FORMATIONS[0].id);
  const [activeOverlay, setActiveOverlay] = useState<'none' | 'halfspaces' | 'channels' | 'pressing'>('none');

  // Select formations
  const formationA = useMemo(() => {
    return FORMATIONS.find(f => f.id === formationAId) || FORMATIONS[0];
  }, [formationAId]);

  const formationB = useMemo(() => {
    return FORMATIONS.find(f => f.id === formationBId) || FORMATIONS[1] || FORMATIONS[0];
  }, [formationBId]);

  // Auto-generate the tactical clash verdict
  const tacticalVerdict = useMemo(() => {
    const pressDiff = formationA.teamStats.pressingHeight - formationB.teamStats.pressingHeight;
    const widthDiff = formationA.teamStats.width - formationB.teamStats.width;
    const vertDiff = formationA.teamStats.verticality - formationB.teamStats.verticality;
    const compDiff = formationA.teamStats.compactness - formationB.teamStats.compactness;

    let analysis = '';
    let weaknessA = '';
    let weaknessB = '';

    // Analysis logic
    if (Math.abs(pressDiff) > 15) {
      const higher = pressDiff > 0 ? formationA.name : formationB.name;
      const lower = pressDiff > 0 ? formationB.name : formationA.name;
      analysis += `${higher} operates with a significantly higher defensive line and aggressive pressing traps, seeking to suffocatingly pin ${lower} deep in their own half. `;
    } else {
      analysis += `Both formations maintain comparable defensive engagement lines, promising a highly contested territorial battle in the central sectors. `;
    }

    if (vertDiff > 15) {
      analysis += `${formationA.name} favors direct vertical outlets, aiming to bypass midfield blocks rapidly. This will directly clash with ${formationB.name}'s possession-oriented horizontal build-up. `;
    } else if (vertDiff < -15) {
      analysis += `${formationB.name} favors quick vertical releases. If ${formationA.name} commits too many players forward in possession, they will be extremely vulnerable to direct transition counters. `;
    }

    // Vulnerability mapping
    if (formationA.teamStats.width > 80 && formationB.teamStats.compactness > 70) {
      weaknessA = `Due to maximum width usage, ${formationA.name} is vulnerable to quick counters down the channels if their high fullbacks lose possession.`;
      weaknessB = `${formationB.name}'s narrow compactness will struggle to cover the extreme wide isolation zones created by ${formationA.name}'s wingers.`;
    } else {
      weaknessA = `Standard defensive recovery runs are crucial behind the fullback sectors.`;
      weaknessB = `Midfield coordinators must prevent central turnovers to maintain shape integrity.`;
    }

    return {
      clashAnalysis: analysis,
      vulnerabilityA: weaknessA,
      vulnerabilityB: weaknessB
    };
  }, [formationA, formationB]);

  return (
    <AppShell>
      <div className="space-y-8">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/10 pb-6 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-10 h-[1px] bg-white/40"></span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60 font-bold">Scouting Ledger • Tactical Lab</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-serif font-light leading-none tracking-tight text-white uppercase">
              Tactical <span className="italic font-normal text-emerald-400">Analyzer</span> Clash
            </h2>
            <p className="text-xs font-mono text-white/40 mt-3 uppercase tracking-widest">
              Simulate and compare structural shapes side-by-side
            </p>
          </div>

          {/* Overlay Selector inside comparing dashboard */}
          <div className="flex bg-white/5 p-1 border border-white/10 rounded-sm font-mono text-[9.5px]">
            {(['none', 'halfspaces', 'channels', 'pressing'] as const).map((overlay) => (
              <button
                key={overlay}
                onClick={() => setActiveOverlay(overlay)}
                className={`px-3 py-1.5 uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeOverlay === overlay
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-white/50 hover:text-white'
                }`}
              >
                {overlay === 'none' ? 'No Overlay' : overlay}
              </button>
            ))}
          </div>
        </div>

        {/* Formation Pickers and Dual Pitch Layout */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Pitch A Column (xl:col-span-6) */}
          <div className="xl:col-span-6 space-y-4">
            <div className="flex items-center justify-between bg-[#0e100e] border border-white/10 p-3.5 font-mono text-xs">
              <span className="text-white/50 font-bold">FORMATION ALPHA</span>
              <select
                value={formationAId}
                onChange={(e) => setFormationAId(e.target.value)}
                className="appearance-none bg-black border border-white/10 px-3 py-1.5 text-[10px] text-emerald-400 focus:outline-none focus:border-emerald-500 font-bold uppercase tracking-wider cursor-pointer"
              >
                {FORMATIONS.map(form => (
                  <option key={form.id} value={form.id}>{form.name}</option>
                ))}
              </select>
            </div>

            <div className="w-full relative scale-95 origin-top border border-white/5 bg-black/40">
              <FootballPitch
                players={formationA.players}
                selectedPlayerId={null}
                onSelectPlayer={() => {}}
                sandboxMode={false}
                onPlayerMove={() => {}}
                activeOverlay={activeOverlay}
              />
            </div>
          </div>

          {/* Pitch B Column (xl:col-span-6) */}
          <div className="xl:col-span-6 space-y-4">
            <div className="flex items-center justify-between bg-[#0e100e] border border-white/10 p-3.5 font-mono text-xs">
              <span className="text-white/50 font-bold">FORMATION BETA</span>
              <select
                value={formationBId}
                onChange={(e) => setFormationBId(e.target.value)}
                className="appearance-none bg-black border border-white/10 px-3 py-1.5 text-[10px] text-emerald-400 focus:outline-none focus:border-emerald-500 font-bold uppercase tracking-wider cursor-pointer"
              >
                {FORMATIONS.map(form => (
                  <option key={form.id} value={form.id}>{form.name}</option>
                ))}
              </select>
            </div>

            <div className="w-full relative scale-95 origin-top border border-white/5 bg-black/40">
              <FootballPitch
                players={formationB.players}
                selectedPlayerId={null}
                onSelectPlayer={() => {}}
                sandboxMode={false}
                onPlayerMove={() => {}}
                activeOverlay={activeOverlay}
              />
            </div>
          </div>

        </div>

        {/* Tactical Metrics & Verdict Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          
          {/* Column A: Metric Comparison (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-[#0e100e] border border-white/10 p-6 space-y-5">
            <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider mb-2 font-mono">
              <ArrowRightLeft className="w-3.5 h-3.5" />
              <span>Metrics Differential Grid</span>
            </div>

            <div className="space-y-4 font-mono text-[10px]">
              {/* Compactness */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span>Compactness</span>
                  <div className="space-x-3">
                    <span className="text-white/50">Alpha: <strong className="text-white">{formationA.teamStats.compactness}%</strong></span>
                    <span className="text-white/50">Beta: <strong className="text-white">{formationB.teamStats.compactness}%</strong></span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 h-2.5">
                  <div className="bg-white/5 border border-white/10 w-full relative flex justify-end">
                    <div className="h-full bg-emerald-500" style={{ width: `${formationA.teamStats.compactness}%` }} />
                  </div>
                  <div className="bg-white/5 border border-white/10 w-full relative">
                    <div className="h-full bg-blue-500" style={{ width: `${formationB.teamStats.compactness}%` }} />
                  </div>
                </div>
              </div>

              {/* Width */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span>Width</span>
                  <div className="space-x-3">
                    <span className="text-white/50">Alpha: <strong className="text-white">{formationA.teamStats.width}%</strong></span>
                    <span className="text-white/50">Beta: <strong className="text-white">{formationB.teamStats.width}%</strong></span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 h-2.5">
                  <div className="bg-white/5 border border-white/10 w-full relative flex justify-end">
                    <div className="h-full bg-emerald-500" style={{ width: `${formationA.teamStats.width}%` }} />
                  </div>
                  <div className="bg-white/5 border border-white/10 w-full relative">
                    <div className="h-full bg-blue-500" style={{ width: `${formationB.teamStats.width}%` }} />
                  </div>
                </div>
              </div>

              {/* Pressing Height */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span>Pressing Height</span>
                  <div className="space-x-3">
                    <span className="text-white/50">Alpha: <strong className="text-white">{formationA.teamStats.pressingHeight}%</strong></span>
                    <span className="text-white/50">Beta: <strong className="text-white">{formationB.teamStats.pressingHeight}%</strong></span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 h-2.5">
                  <div className="bg-white/5 border border-white/10 w-full relative flex justify-end">
                    <div className="h-full bg-emerald-500" style={{ width: `${formationA.teamStats.pressingHeight}%` }} />
                  </div>
                  <div className="bg-white/5 border border-white/10 w-full relative">
                    <div className="h-full bg-blue-500" style={{ width: `${formationB.teamStats.pressingHeight}%` }} />
                  </div>
                </div>
              </div>

              {/* Verticality */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span>Verticality</span>
                  <div className="space-x-3">
                    <span className="text-white/50">Alpha: <strong className="text-white">{formationA.teamStats.verticality}%</strong></span>
                    <span className="text-white/50">Beta: <strong className="text-white">{formationB.teamStats.verticality}%</strong></span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 h-2.5">
                  <div className="bg-white/5 border border-white/10 w-full relative flex justify-end">
                    <div className="h-full bg-emerald-500" style={{ width: `${formationA.teamStats.verticality}%` }} />
                  </div>
                  <div className="bg-white/5 border border-white/10 w-full relative">
                    <div className="h-full bg-blue-500" style={{ width: `${formationB.teamStats.verticality}%` }} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Column B: AI Clash Verdict & Vulnerability Warnings (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Tactical Clash Verdict */}
            <div className="bg-[#0e100e] border border-white/10 p-5 space-y-3 font-mono text-[10px]">
              <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider font-mono">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Tactical Verdict Analysis</span>
              </div>
              <p className="text-[10.5px] text-white/70 font-sans leading-relaxed font-light italic bg-black/40 p-4 border border-white/5">
                "{tacticalVerdict.clashAnalysis}"
              </p>
            </div>

            {/* Shape Vulnerability warnings */}
            <div className="bg-[#0e100e] border border-white/10 p-5 space-y-3.5 font-mono text-[10px]">
              <div className="flex items-center space-x-2 text-[10px] uppercase text-emerald-400 tracking-wider">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Vulnerability Map Warning</span>
              </div>
              
              <div className="space-y-2.5">
                <div className="bg-emerald-950/10 border border-emerald-500/10 p-3 flex items-start space-x-2">
                  <Info className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                  <div className="text-[9.5px] text-white/65 leading-relaxed font-sans font-light">
                    <strong className="text-emerald-400 font-bold uppercase block font-mono text-[8px] tracking-wider mb-0.5">Alpha Sector Exposure</strong>
                    {tacticalVerdict.vulnerabilityA}
                  </div>
                </div>

                <div className="bg-blue-950/10 border border-blue-500/10 p-3 flex items-start space-x-2">
                  <Info className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="text-[9.5px] text-white/65 leading-relaxed font-sans font-light">
                    <strong className="text-blue-400 font-bold uppercase block font-mono text-[8px] tracking-wider mb-0.5">Beta Sector Exposure</strong>
                    {tacticalVerdict.vulnerabilityB}
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </AppShell>
  );
}
