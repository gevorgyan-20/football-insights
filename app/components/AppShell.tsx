/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Newspaper, Search, Flame, Bell, X, Check, Menu, ChevronRight, Activity, Zap } from 'lucide-react';
import CommandPalette from './CommandPalette';

// Types for Global Toast Notifications
export interface ToastMessage {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning';
}

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Live Clock
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  // Scroll detection for header shadow
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Close mobile menu on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Listen for custom events to show toast notifications
  useEffect(() => {
    const handleShowToast = (e: Event) => {
      const customEvent = e as CustomEvent<Omit<ToastMessage, 'id'>>;
      if (customEvent.detail) {
        const newToast: ToastMessage = {
          id: `toast-${Date.now()}-${Math.random()}`,
          ...customEvent.detail
        };
        setToasts(prev => [...prev, newToast]);
      }
    };

    window.addEventListener('show-scouting-toast', handleShowToast);
    return () => {
      window.removeEventListener('show-scouting-toast', handleShowToast);
    };
  }, []);

  // Dismiss toast
  const dismissToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auto dismiss toasts after 4 seconds
  useEffect(() => {
    if (toasts.length > 0) {
      const timer = setTimeout(() => {
        dismissToast(toasts[0].id);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toasts]);

  // Navigation Items
  const navItems = [
    { name: 'Home', path: '/home', icon: '⌂' },
    { name: 'Pitch', path: '/', icon: '⬡' },
    { name: 'Players', path: '/players', icon: '◈' },
    { name: 'Clubs', path: '/clubs', icon: '◉' },
    { name: 'Leagues', path: '/leagues', icon: '◎' },
    { name: 'Scouting', path: '/scouting-report', icon: '◑' },
    { name: 'Analyzer', path: '/comparisons', icon: '◆' },
    { name: 'Watchlist', path: '/watchlist', icon: '◇' },
  ];

  return (
    <div className="min-h-screen bg-[#070808] text-[#F5F5F5] flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* 1. Header: Single-Row Compact Premium Navbar */}
      <header
        className={`sticky top-0 z-40 border-b transition-all duration-300 ${
          isScrolled
            ? 'border-white/15 bg-[#070808]/98 shadow-[0_4px_24px_rgba(0,0,0,0.6)]'
            : 'border-white/8 bg-[#070808]/95'
        } backdrop-blur-xl`}
      >
        {/* Animated top accent line */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent animate-gradient-x" />

        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 h-14 flex items-center justify-between gap-3">

          {/* ── Brand ── */}
          <Link href="/home" className="group flex items-center gap-2.5 shrink-0">
            <img
              src="/logo.png"
              alt="PitchDeck Logo"
              className="h-8 w-auto object-contain"
            />
          </Link>

          {/* ── Desktop Navigation ── */}
          <nav className="hidden lg:flex items-center gap-0.5 bg-white/[0.04] border border-white/[0.08] rounded-sm p-0.5">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`relative px-3.5 py-1.5 text-[10px] font-mono uppercase tracking-[0.12em] transition-all duration-200 rounded-none group ${
                    isActive
                      ? 'bg-emerald-500 text-slate-950 font-bold'
                      : 'text-white/45 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 animate-pulse-glow rounded-none" />
                  )}
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* ── Right Side Controls ── */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Live clock — hidden on small */}
            <div className="hidden xl:flex items-center gap-1.5 font-mono text-[10px] text-white/30 bg-white/[0.03] border border-white/[0.06] px-2.5 py-1.5">
              <Activity className="w-2.5 h-2.5 text-emerald-400 animate-pulse" />
              <span className="tabular-nums tracking-wider">{currentTime}</span>
            </div>

            {/* Search button */}
            <button
              onClick={() => setIsPaletteOpen(true)}
              className="flex items-center gap-2 border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] hover:border-emerald-500/40 px-3 py-1.5 text-[10px] font-mono text-white/50 hover:text-white transition-all duration-200 cursor-pointer group"
              id="search-trigger"
            >
              <Search className="w-3 h-3 text-emerald-400 group-hover:scale-110 transition-transform" />
              <span className="hidden sm:inline">SEARCH</span>
              <span className="hidden md:inline bg-white/[0.08] text-white/50 px-1 py-0.5 text-[8px] border border-white/[0.08] rounded">
                ⌘K
              </span>
            </button>

            {/* Live feed badge */}
            <div className="hidden lg:flex items-center gap-1.5 text-[9px] font-mono text-emerald-400/70 bg-emerald-950/20 border border-emerald-500/20 px-2.5 py-1.5">
              <Zap className="w-2.5 h-2.5 animate-pulse" />
              <span>LIVE</span>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden flex items-center justify-center w-8 h-8 border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.08] transition-all cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen
                ? <X className="w-4 h-4 text-white/70" />
                : <Menu className="w-4 h-4 text-white/70" />
              }
            </button>
          </div>
        </div>

        {/* ── Mobile Dropdown Menu ── */}
        {isMobileMenuOpen && (
          <div
            ref={menuRef}
            className="lg:hidden border-t border-white/[0.08] bg-[#070808]/98 backdrop-blur-xl animate-slide-down"
          >
            <nav className="max-w-[1400px] mx-auto px-4 py-3 flex flex-col gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    className={`flex items-center justify-between px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.15em] transition-all duration-200 ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 font-bold'
                        : 'text-white/50 hover:text-white hover:bg-white/[0.05] border-l-2 border-transparent hover:border-emerald-500/50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-3 h-3 opacity-50" />
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* 2. Breaking News Ticker */}
      <div className="bg-black border-b border-white/[0.07] py-1.5 overflow-hidden whitespace-nowrap select-none relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 flex items-center pl-3">
          <span className="text-[8px] font-mono font-bold text-emerald-400 tracking-[0.2em] uppercase">FEED</span>
        </div>
        <div className="inline-block animate-marquee text-[9.5px] font-mono tracking-[0.12em] text-white/35 pl-24">
          <span className="text-emerald-400 font-bold mx-5">◈ BREAKING</span>
          <span>PEP GUARDIOLA SHIFTS TO 3-2-4-1 BOX OVERLOAD — HALF-SPACE PENETRATIONS REACH NEW PEAK EFFICIENCY...</span>
          <span className="text-white/15 mx-5">│</span>
          <span className="text-emerald-400 font-bold mx-5">◈ DEFENSIVE CLASS</span>
          <span>SIMEONE COMPACT BLOCK HOLDS HORIZONTAL LINES UNDER 12M — SURRENDERING POSSESSION TO DOMINATE SHAPE...</span>
          <span className="text-white/15 mx-5">│</span>
          <span className="text-emerald-400 font-bold mx-5">◈ TACTICAL NOTE</span>
          <span>WINGBACK ATTACK IN 5-3-2 EXPLOITS OUTER CHANNELS — DIAGONAL OUTLETS CREATE OVERLOADS IN TRANSITION...</span>
          <span className="text-white/15 mx-5">│</span>
          <span className="text-emerald-400 font-bold mx-5">◈ SANDBOX ENGINE</span>
          <span>DRAG ANY NODE TO OBSERVE REAL-TIME POSITIONAL BALANCE CHANGES AND DYNAMIC ANALYTICS RECALCULATION...</span>
        </div>
      </div>

      {/* 3. Main Content Area */}
      <main className="flex-grow max-w-[1400px] mx-auto w-full px-4 lg:px-6 py-8 md:py-10 animate-fade-in-up">
        {children}
      </main>

      {/* 4. Footer */}
      <footer className="border-t border-white/[0.08] bg-black/50 py-6 text-center text-[9.5px] font-mono text-white/35 mt-auto">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
            <p className="uppercase tracking-widest">© 2026 THE TACTICAL SCOUTING QUARTERLY</p>
          </div>
          <div className="flex gap-5">
            {[
              { label: 'Tactical Pitch', href: '/' },
              { label: 'Scouting Base', href: '/players' },
              { label: 'My Watchlist', href: '/watchlist' },
            ].map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className="hover:text-emerald-400 transition-colors uppercase tracking-widest hover:underline underline-offset-4"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </footer>

      {/* 5. Command Palette */}
      <CommandPalette isOpen={isPaletteOpen} onClose={() => setIsPaletteOpen(false)} />

      {/* 6. Toast Notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((toast, i) => (
          <div
            key={toast.id}
            className="bg-[#0D0F0D] border border-emerald-500/25 text-white p-4 shadow-[0_8px_32px_rgba(0,0,0,0.8)] flex items-start space-x-3 animate-toast-in font-mono text-xs relative overflow-hidden pointer-events-auto"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="absolute top-0 left-0 w-[2px] h-full bg-gradient-to-b from-emerald-400 to-emerald-600" />
            <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-emerald-500/50 to-transparent" />
            <div className="bg-emerald-500/10 p-1.5 border border-emerald-500/20 text-emerald-400 shrink-0">
              {toast.type === 'success' ? <Check className="w-3.5 h-3.5" /> : <Bell className="w-3.5 h-3.5" />}
            </div>
            <div className="flex-grow space-y-1 min-w-0">
              <div className="font-bold text-white uppercase tracking-wider text-[10px]">{toast.title}</div>
              <div className="text-white/60 text-[9.5px] leading-relaxed font-sans">{toast.message}</div>
            </div>
            <button
              onClick={() => dismissToast(toast.id)}
              className="text-white/30 hover:text-white transition-colors p-0.5 shrink-0 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Global helper to trigger toasts from anywhere in client code
export function triggerScoutingToast(title: string, message: string, type: ToastMessage['type'] = 'info') {
  if (typeof window !== 'undefined') {
    const event = new CustomEvent('show-scouting-toast', {
      detail: { title, message, type }
    });
    window.dispatchEvent(event);
  }
}
