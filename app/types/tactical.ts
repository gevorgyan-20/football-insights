/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type PlayerCategory = 'GK' | 'DF' | 'MF' | 'FW';

export interface PlayerNode {
  id: string;
  number: number;
  name: string;
  role: string;
  category: PlayerCategory;
  /**
   * Position coordinates as percentage:
   * x: 0 (Left Wing) to 100 (Right Wing)
   * y: 0 (Defensive Goal Line) to 100 (Opponent's Goal Line)
   */
  x: number;
  y: number;
  description: string;
  keyAttributes: string[];
  instructions: string;
}

export interface TeamStats {
  compactness: number; // 0 - 100
  width: number; // 0 - 100
  pressingHeight: number; // 0 - 100
  verticality: number; // 0 - 100
}

export interface KeyConcept {
  title: string;
  content: string;
}

export interface TacticalFormation {
  id: string;
  name: string;
  style: string;
  description: string;
  players: PlayerNode[];
  pros: string[];
  cons: string[];
  keyConcepts: KeyConcept[];
  teamStats: TeamStats;
  authorNote?: string;
}

export interface TacticalZone {
  id: string;
  name: string;
  description: string;
  /** SVG Path or coordinate bounds to highlight */
  points: string; // SVG path command (e.g., M 0,0 L 100,100) or pre-calculated coordinates
  color: string;
}

export interface PlayerTransfer {
  id: string;
  name: string;
  fee: number; // in Millions €
  position: 'Goalkeeper' | 'Defender' | 'Midfielder' | 'Forward';
  previousClub: string;
  newClub: string;
  age: number;
  nationality?: string;
  marketValue?: number;
  status?: 'Confirmed' | 'Rumor' | 'Negotiating';
  imageUrl?: string;
  transferDate?: string;
}

export interface MatchEvent {
  id: string;
  minute: number;
  eventType: 'kickoff' | 'buildup' | 'pressing' | 'lowblock' | 'goal' | 'card' | 'substitution' | 'shot' | 'save' | 'tactical-shift';
  title: string;
  description: string;
  side: 'left' | 'right';
  tacticalStateId: string; // maps to scenario/overlays (standard, buildup, pressing, lowblock)
  playerHighlightedId?: string; // option to highlight a player on pitch!
}

