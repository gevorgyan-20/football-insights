/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

"use client";

import { useState, useEffect, useCallback } from 'react';
import { PlayerNode } from '../types/tactical';

export interface WatchlistPlayer extends PlayerNode {
  notes?: string;
  rating?: number; // 1-5 stars
  addedAt: string;
}

export function useWatchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistPlayer[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem('scout_watchlist');
        if (stored) {
          setWatchlist(JSON.parse(stored));
        }
      } catch (err) {
        console.error('Failed to load watchlist from localStorage', err);
      } finally {
        setIsLoaded(true);
      }
    }
  }, []);

  // Save to localStorage whenever it changes
  const saveWatchlist = useCallback((items: WatchlistPlayer[]) => {
    setWatchlist(items);
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('scout_watchlist', JSON.stringify(items));
      } catch (err) {
        console.error('Failed to save watchlist to localStorage', err);
      }
    }
  }, []);

  const addToWatchlist = useCallback((player: PlayerNode) => {
    // Avoid duplicates
    if (watchlist.some(item => item.id === player.id)) {
      return false;
    }

    const newItem: WatchlistPlayer = {
      ...player,
      rating: 5,
      notes: '',
      addedAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    };

    saveWatchlist([newItem, ...watchlist]);
    return true;
  }, [watchlist, saveWatchlist]);

  const removeFromWatchlist = useCallback((id: string) => {
    const updated = watchlist.filter(item => item.id !== id);
    saveWatchlist(updated);
  }, [watchlist, saveWatchlist]);

  const updatePlayerNotes = useCallback((id: string, notes: string) => {
    const updated = watchlist.map(item => 
      item.id === id ? { ...item, notes } : item
    );
    saveWatchlist(updated);
  }, [watchlist, saveWatchlist]);

  const updatePlayerRating = useCallback((id: string, rating: number) => {
    const updated = watchlist.map(item => 
      item.id === id ? { ...item, rating: Math.max(1, Math.min(5, rating)) } : item
    );
    saveWatchlist(updated);
  }, [watchlist, saveWatchlist]);

  const isInWatchlist = useCallback((id: string) => {
    return watchlist.some(item => item.id === id);
  }, [watchlist]);

  return {
    watchlist,
    isLoaded,
    addToWatchlist,
    removeFromWatchlist,
    updatePlayerNotes,
    updatePlayerRating,
    isInWatchlist
  };
}
