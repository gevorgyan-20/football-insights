/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MatchEvent } from '../types/tactical';

export const CHAMPIONS_LEAGUE_EVENTS: MatchEvent[] = [
  {
    id: 'e1',
    minute: 1,
    eventType: 'kickoff',
    title: 'Strategic Kickoff',
    description: 'Both clubs establish standard configurations. Real Madrid initiates defensive shape, while Manchester City attempts horizontal ball circulation to test early pressing triggers.',
    side: 'left',
    tacticalStateId: 'standard',
  },
  {
    id: 'e2',
    minute: 14,
    eventType: 'buildup',
    title: 'Phase 1 Deep Buildup',
    description: 'Manchester City drops their single pivot into a deep central registry. The center-backs split exceptionally wide, coaxing Madrid forwards to press high and open vertical passing lanes.',
    side: 'right',
    tacticalStateId: 'buildup',
  },
  {
    id: 'e3',
    minute: 27,
    eventType: 'pressing',
    title: 'Aggressive High Press Trap',
    description: 'Madrid implements an intense counter-pressing trap in the final third. The wingers squeeze inward, cutting off outer channels and forcing turnovers in dangerous pockets.',
    side: 'left',
    tacticalStateId: 'pressing',
  },
  {
    id: 'e4',
    minute: 38,
    eventType: 'shot',
    title: 'Counter Breakthrough',
    description: 'A rapid turnover leads to a dynamic forward run. The striker exploits the central lane, driving a powerful shot that tests the goalkeeper at the near post.',
    side: 'left',
    tacticalStateId: 'pressing',
  },
  {
    id: 'e5',
    minute: 45,
    eventType: 'lowblock',
    title: 'Narrow Low Block Defence',
    description: 'To neutralize City halfspace entries before the interval, Madrid transitions into an incredibly narrow, compact low defensive block, forcing City wide into cross reliance.',
    side: 'left',
    tacticalStateId: 'lowblock',
  },
  {
    id: 'e6',
    minute: 58,
    eventType: 'tactical-shift',
    title: 'Overload Midfield Pivot',
    description: 'A structural rotation shifts the attacking shape. Players overload the left halfspace, drawing defenders away and creating spatial voids for a secondary winger transition.',
    side: 'right',
    tacticalStateId: 'buildup',
  },
  {
    id: 'e7',
    minute: 68,
    eventType: 'goal',
    title: 'Midfield Penetration Goal!',
    description: 'A beautiful sequence of swift passes splits the defense in the central sector. The forward turns his marker elegantly and curls a sublime finish into the top right corner.',
    side: 'right',
    tacticalStateId: 'buildup',
  },
  {
    id: 'e8',
    minute: 78,
    eventType: 'pressing',
    title: 'Intense Counter-Press Blockade',
    description: 'Aiming to preserve their crucial lead, high engagement pressing is activated. Forwards sprint to seal down clearance lanes and isolate the midfield coordinators.',
    side: 'right',
    tacticalStateId: 'pressing',
  },
  {
    id: 'e9',
    minute: 85,
    eventType: 'lowblock',
    title: 'Parked Block Compactness',
    description: 'The final defensive containment strategy is active. The squad withdraws deep inside the penalty area with a horizontal defensive line less than 12 meters from the midfield line.',
    side: 'left',
    tacticalStateId: 'lowblock',
  },
  {
    id: 'e10',
    minute: 90,
    eventType: 'kickoff',
    title: 'Final Tactical Whistle',
    description: 'The referee signals full-time. The game concludes as a masterclass in modern tactical adaptation, proving how flexible shapes dictate territorial control.',
    side: 'left',
    tacticalStateId: 'standard',
  }
];
