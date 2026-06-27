/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import React, { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Compass, User, RefreshCw, Layers, FileText, ArrowRight } from 'lucide-react';
import { FORMATIONS } from '../data/formations';
import { INITIAL_TRANSFERS } from '../data/transfers';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Pages' | 'Formations' | 'Players' | 'Transfers';
  action: () => void;
  icon: React.ReactNode;
}

export default function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle palette on Cmd+K or Ctrl+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(); // If we had a toggle, but AppShell handles the opening, onClose works if it's open.
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input when open
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Extract unique players from formations
  const allPlayers = React.useMemo(() => {
    const playersMap = new Map<string, { name: string; role: string; formation: string }>();
    FORMATIONS.forEach(form => {
      form.players.forEach(p => {
        if (!playersMap.has(p.name)) {
          playersMap.set(p.name, {
            name: p.name,
            role: p.role,
            formation: form.name
          });
        }
      });
    });
    return Array.from(playersMap.values());
  }, []);

  // Build searchable items list
  const searchItems = React.useMemo((): CommandItem[] => {
    const items: CommandItem[] = [];

    // 1. Pages
    const pages = [
      { title: 'Tactical Pitch', subtitle: 'Interactive chalkboard and sandbox canvas', path: '/' },
      { title: 'Scouting Database', subtitle: 'Scouted player profiles and detailed stats', path: '/players' },
      { title: 'Club Profiles', subtitle: 'European club statistics and rosters', path: '/clubs' },
      { title: 'League Tables', subtitle: 'Live standings and performance matrices', path: '/leagues' },
      { title: 'Tactical Analyzer', subtitle: 'Head-to-head formation comparison tool', path: '/comparisons' },
      { title: 'Scout Watchlist', subtitle: 'Your personalized shortlist of players', path: '/watchlist' },
    ];
    pages.forEach(p => {
      items.push({
        id: `page-${p.path}`,
        title: p.title,
        subtitle: p.subtitle,
        category: 'Pages',
        icon: <Compass className="w-4 h-4 text-emerald-400" />,
        action: () => { router.push(p.path); onClose(); }
      });
    });

    // 2. Formations
    FORMATIONS.forEach(f => {
      items.push({
        id: `formation-${f.id}`,
        title: f.name,
        subtitle: `Tactical Style: ${f.style}`,
        category: 'Formations',
        icon: <Layers className="w-4 h-4 text-blue-400" />,
        action: () => { router.push(`/?formation=${f.id}`); onClose(); }
      });
    });

    // 3. Players
    allPlayers.forEach(p => {
      items.push({
        id: `player-${p.name}`,
        title: p.name,
        subtitle: `${p.role} (${p.formation})`,
        category: 'Players',
        icon: <User className="w-4 h-4 text-amber-400" />,
        action: () => { router.push(`/players?search=${encodeURIComponent(p.name)}`); onClose(); }
      });
    });

    // 4. Transfers
    INITIAL_TRANSFERS.forEach(t => {
      items.push({
        id: `transfer-${t.id}`,
        title: t.name,
        subtitle: `€${t.fee}M • ${t.previousClub} ➔ ${t.newClub}`,
        category: 'Transfers',
        icon: <RefreshCw className="w-4 h-4 text-red-400" />,
        action: () => { router.push(`/?view=transfers&search=${encodeURIComponent(t.name)}`); onClose(); }
      });
    });

    return items;
  }, [allPlayers, router, onClose]);

  // Filter items based on query
  const filteredItems = React.useMemo(() => {
    if (!query) return searchItems.filter(item => item.category === 'Pages'); // default to pages
    const lowerQuery = query.toLowerCase();
    return searchItems.filter(
      item =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.subtitle.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery)
    ).slice(0, 8); // Limit to 8 matches for speed and layout
  }, [searchItems, query]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredItems.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredItems.length) % filteredItems.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        filteredItems[selectedIndex].action();
      }
    }
  };

  // Click outside to close
  const handleClickOutside = (e: React.MouseEvent) => {
    if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div 
          onClick={handleClickOutside}
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-start justify-center pt-20 p-4"
        >
          <motion.div
            ref={containerRef}
            initial={{ scale: 0.97, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.97, opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            onKeyDown={handleKeyDown}
            className="bg-[#0D0E0D] border border-white/10 w-full max-w-xl shadow-2xl rounded-none flex flex-col overflow-hidden"
          >
            {/* Search Input Box */}
            <div className="relative border-b border-white/10 flex items-center px-4 py-3.5">
              <Search className="w-5 h-5 text-white/40 mr-3" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search players, formations, transfers, or pages..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full bg-transparent text-sm text-white placeholder-white/20 font-mono focus:outline-none"
              />
              <span className="text-[9px] font-mono text-white/30 uppercase border border-white/10 px-1.5 py-0.5 select-none">ESC TO CLOSE</span>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto p-2 space-y-1 font-mono text-xs">
              {filteredItems.length > 0 ? (
                filteredItems.map((item, index) => {
                  const isSelected = index === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full text-left px-3 py-3 flex items-center justify-between transition-colors cursor-pointer rounded-none border ${
                        isSelected 
                          ? 'bg-white/[0.05] border-white/10 text-white' 
                          : 'bg-transparent border-transparent text-white/50 hover:text-white'
                      }`}
                    >
                      <div className="flex items-center space-x-3.5 min-w-0">
                        <div className={`p-1.5 border ${isSelected ? 'bg-white/10 border-white/20' : 'bg-white/[0.02] border-white/5'} flex items-center justify-center`}>
                          {item.icon}
                        </div>
                        <div className="truncate">
                          <div className="font-bold text-[11px] uppercase tracking-wide flex items-center gap-2">
                            <span>{item.title}</span>
                            <span className="text-[8px] opacity-40 font-normal lowercase bg-white/5 px-1 py-0.2 rounded border border-white/5">{item.category}</span>
                          </div>
                          <div className="text-[10px] opacity-60 font-sans mt-0.5 truncate leading-tight font-light">{item.subtitle}</div>
                        </div>
                      </div>
                      
                      {isSelected && (
                        <motion.div
                          initial={{ x: -5, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="flex items-center text-emerald-400 text-[10px]"
                        >
                          <span className="mr-1.5">JUMP</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </motion.div>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="p-8 text-center text-white/30 flex flex-col items-center justify-center space-y-2">
                  <Layers className="w-6 h-6 text-white/20 animate-pulse" />
                  <div>
                    <div className="font-bold uppercase tracking-wider text-[10px]">No intelligence records found</div>
                    <div className="text-[10px] font-sans opacity-55 mt-1 max-w-xs leading-relaxed">Try searching for simple words like "Wirtz", "4-3-3", "transfers", or "watchlist"</div>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Status Bar */}
            <div className="bg-black/40 border-t border-white/5 px-4 py-2.5 flex justify-between items-center text-[8.5px] text-white/30 tracking-wider">
              <div className="flex items-center space-x-4">
                <span>↑↓ TO NAVIGATE</span>
                <span>ENTER TO EXECUTE</span>
              </div>
              <div>
                <span>INDEXED INTELLIGENCE UNIT v1.0</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
