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
  x: number;
  y: number;
  description: string;
  keyAttributes: string[];
  instructions: string;
}

export interface TeamStats {
  compactness: number;
  width: number;
  pressingHeight: number;
  verticality: number;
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
  points: string;
  color: string;
}

export interface PlayerTransfer {
  id: string;
  name: string;
  fee: number;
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
  tacticalStateId: string;
  playerHighlightedId?: string;
}

