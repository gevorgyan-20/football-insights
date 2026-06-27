/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ─────────────────────────────────────────────────────────────────────────────
// DATA NOTES (season 2025-26)
// Man City   → Guardiola stepped down end of May 2026 (still in charge all season)
// Real Madrid → Carlo Ancelotti left May 2025 → Xabi Alonso hired, sacked Jan 2026
//               → Álvaro Arbeloa took over Jan 2026 (current manager)
// Liverpool  → Arne Slot sacked late May 2026
// Inter Milan → Simone Inzaghi left for Al-Hilal Jun 2025 → Cristian Chivu appointed
// Arsenal, Barcelona, Bayern, PSG managers unchanged ✓
// ─────────────────────────────────────────────────────────────────────────────

export interface ClubProfile {
  id: string;
  name: string;
  manager: string;
  league: string;
  season: string;
  primaryFormation: string;
  colors: {
    primary: string;
    secondary: string;
  };
  bio: string;
  squadDepth: {
    position: string;
    rating: number; // 0-100 representing squad strength in that zone
  }[];
  strengths: string[];
  weaknesses: string[];
  tacticalStyle: {
    possession: number;   // 0-100
    pressing: number;     // 0-100
    counterAttack: number; // 0-100
    defensiveSolidity: number; // 0-100
  };
  scoutStatus: 'Verified Elite' | 'Under Observation' | 'Needs Rebuild' | 'Developing';
}

export const CLUBS_DATA: ClubProfile[] = [
  // ── PREMIER LEAGUE ─────────────────────────────────────────────────────────

  {
    id: 'arsenal',
    name: 'Arsenal',
    manager: 'Mikel Arteta',            // ✅ No change — won PL title 2025-26
    league: 'Premier League',
    season: '2025-26',
    primaryFormation: '4-3-3 Attacking',
    colors: { primary: '#EF0107', secondary: '#063672' },
    bio: 'Premier League champions for the first time in 22 years. High-intensity pressers with rigid positional discipline, asymmetric fullbacks, and dynamic right-wing overloads to choke opposition. Golden Glove winner David Raya anchors an elite defensive structure.',
    squadDepth: [
      { position: 'Goalkeepers',   rating: 94 }, // Raya: 19 clean sheets, Golden Glove
      { position: 'Center Backs',  rating: 95 }, // Saliba–Gabriel elite partnership
      { position: 'Full Backs',    rating: 90 },
      { position: 'Defensive Mid', rating: 93 },
      { position: 'Central Mid',   rating: 92 },
      { position: 'Wingers/AM',    rating: 94 }, // Saka dominant
      { position: 'Strikers',      rating: 88 }, // Gyökeres arrived; rated up
    ],
    strengths: ['Set Piece Mastery', 'Uncompromising Center-Back Partnership', 'High-Press Coordination'],
    weaknesses: ['Depth Thin in Central Midfield', 'Over-reliance on Right Wing Isolation'],
    tacticalStyle: { possession: 90, pressing: 96, counterAttack: 70, defensiveSolidity: 95 },
    scoutStatus: 'Verified Elite',
  },

  {
    id: 'mancity',
    name: 'Manchester City',
    manager: 'Pep Guardiola',           // ✅ In charge all 2025-26; stepped down end of season
    league: 'Premier League',
    season: '2025-26',
    primaryFormation: '4-3-3 Attacking',
    colors: { primary: '#6CABDD', secondary: '#1C2C5B' },
    bio: "Guardiola's final season ended with an FA Cup and League Cup double — his 20th major trophy at City. Masters of positional play utilizing split centerbacks and inverted fullbacks. Rayan Cherki and Antoine Semenyo emerged as key new contributors alongside Haaland and Foden.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 92 }, // Donnarumma (15 clean sheets)
      { position: 'Center Backs',  rating: 94 }, // Dias leads; Gvardiol versatile
      { position: 'Full Backs',    rating: 86 },
      { position: 'Defensive Mid', rating: 96 }, // Rodri world-class
      { position: 'Central Mid',   rating: 95 }, // Cherki breakout season
      { position: 'Wingers/AM',    rating: 92 },
      { position: 'Strikers',      rating: 98 }, // Haaland 27 goals, Golden Boot
    ],
    strengths: ['Positional Overloads', 'Rest Defense Structure', 'Haaland Finishing Supremacy'],
    weaknesses: ['Susceptibility to Athletic Counters', 'Post-Guardiola Transition Uncertainty'],
    tacticalStyle: { possession: 97, pressing: 91, counterAttack: 66, defensiveSolidity: 87 },
    scoutStatus: 'Verified Elite',
  },

  {
    id: 'liverpool',
    name: 'Liverpool',
    manager: 'Arne Slot',               // ⚠️ Sacked late May 2026 after a poor season
    league: 'Premier League',
    season: '2025-26',
    primaryFormation: '4-3-3 Standard',
    colors: { primary: '#C8102E', secondary: '#00B2A9' },
    bio: 'Defending champions who struggled to recapture their 2024-25 form, finishing 5th. Large summer signings including Florian Wirtz (£116m) and Alexander Isak took time to gel. Slot was sacked at season end after failing to mount a title challenge.',
    squadDepth: [
      { position: 'Goalkeepers',   rating: 93 }, // Alisson elite; Mamardashvili developing
      { position: 'Center Backs',  rating: 90 }, // Van Dijk leading
      { position: 'Full Backs',    rating: 92 }, // Frimpong & Robertson quality
      { position: 'Defensive Mid', rating: 83 },
      { position: 'Central Mid',   rating: 88 },
      { position: 'Wingers/AM',    rating: 93 }, // Wirtz, Salah, Isak elite
      { position: 'Strikers',      rating: 92 }, // Isak signed from Newcastle
    ],
    strengths: ['Elite Attacking Firepower', 'Shot Stopping & Sweeping', 'High Wing Back Creativity'],
    weaknesses: ['Integration Issues with Expensive Signings', 'Inconsistent Deep Pivot Block'],
    tacticalStyle: { possession: 83, pressing: 87, counterAttack: 91, defensiveSolidity: 84 },
    scoutStatus: 'Under Observation',
  },

  // ── LA LIGA ────────────────────────────────────────────────────────────────

  {
    id: 'barcelona',
    name: 'Barcelona',
    manager: 'Hansi Flick',             // ✅ No change — won La Liga 2025-26 (94 pts)
    league: 'La Liga',
    season: '2025-26',
    primaryFormation: '4-2-3-1 High Press',
    colors: { primary: '#004D98', secondary: '#A50044' },
    bio: "Back-to-back La Liga champions with a record 94 points. Flick blends aggressive German pressing with Barcelona's positional tradition. Lamine Yamal (world's most valuable player) and Pedri form the attacking spine of one of Europe's most explosive teams.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 88 },
      { position: 'Center Backs',  rating: 92 }, // Cubarsí elite young CB
      { position: 'Full Backs',    rating: 85 },
      { position: 'Defensive Mid', rating: 86 },
      { position: 'Central Mid',   rating: 96 }, // Pedri, Fermín, Gavi depth
      { position: 'Wingers/AM',    rating: 99 }, // Yamal (€200m value), Raphinha
      { position: 'Strikers',      rating: 93 }, // Lewandowski + Anthony Gordon (new)
    ],
    strengths: ['Extreme Offside Trap Coordination', 'Generational Attacking Talent', 'Vertical High-Tempo Transitions'],
    weaknesses: ['Risk of Offside Trap Breakdowns vs Fast Counters', 'Defensive Depth'],
    tacticalStyle: { possession: 87, pressing: 98, counterAttack: 86, defensiveSolidity: 81 },
    scoutStatus: 'Verified Elite',
  },

  {
    id: 'realmadrid',
    name: 'Real Madrid',
    manager: 'Álvaro Arbeloa',          // ✅ Fixed: Ancelotti left May 2025; Alonso fired Jan 2026; Arbeloa current
    league: 'La Liga',
    season: '2025-26',
    primaryFormation: '4-3-3 Vertical',
    colors: { primary: '#EAEAEA', secondary: '#00529F' },
    bio: "A turbulent season with two managerial changes. Carlo Ancelotti departed for Brazil in May 2025, Xabi Alonso was sacked in January 2026 after a Super Cup final loss to Barcelona, and club legend Álvaro Arbeloa took over from Castilla. Despite the instability, Madrid's squad depth kept them in the La Liga top two.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 88 },
      { position: 'Center Backs',  rating: 91 },
      { position: 'Full Backs',    rating: 85 }, // Cucurella sold, Carvajal aging
      { position: 'Defensive Mid', rating: 93 }, // Valverde, Camavinga
      { position: 'Central Mid',   rating: 95 }, // Bellingham, Valverde
      { position: 'Wingers/AM',    rating: 98 }, // Mbappé, Vinicius Jr, Güler
      { position: 'Strikers',      rating: 94 }, // Mbappé 25 La Liga goals
    ],
    strengths: ['Galáctico Individual Quality', 'Elite Counter Transitions', 'Champions League Pedigree'],
    weaknesses: ['Managerial Instability', 'Passive Rest Defense Phase', 'Dressing Room Tensions'],
    tacticalStyle: { possession: 82, pressing: 74, counterAttack: 97, defensiveSolidity: 87 },
    scoutStatus: 'Under Observation',
  },

  // ── BUNDESLIGA ─────────────────────────────────────────────────────────────

  {
    id: 'bayern',
    name: 'Bayern Munich',
    manager: 'Vincent Kompany',         // ✅ No change — Bundesliga champions 2025-26
    league: 'Bundesliga',
    season: '2025-26',
    primaryFormation: '4-2-3-1 Vertical',
    colors: { primary: '#DC052D', secondary: '#0066B2' },
    bio: "Bundesliga champions for the 34th time with a record 122 goals in 34 games — the second-highest tally in top-5 European league history. Harry Kane won the Torjägerkanone with 33 goals. Kompany's high-octane vertical system and Luis Díaz signing transformed the team's European potential.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 91 }, // Neuer still commanding
      { position: 'Center Backs',  rating: 89 },
      { position: 'Full Backs',    rating: 91 }, // Davies, new arrivals
      { position: 'Defensive Mid', rating: 87 }, // Kimmich anchoring
      { position: 'Central Mid',   rating: 91 }, // Musiala, Pavlovic
      { position: 'Wingers/AM',    rating: 97 }, // Olise breakout; Musiala; Luis Díaz
      { position: 'Strikers',      rating: 97 }, // Kane 33 goals
    ],
    strengths: ['Record-Breaking Goal Scoring', 'Kane–Olise Partnership', 'Vertical Acceleration in Transitions'],
    weaknesses: ['High Defensive Line Vulnerability', 'Midfield Rotation Depth'],
    tacticalStyle: { possession: 87, pressing: 91, counterAttack: 82, defensiveSolidity: 80 },
    scoutStatus: 'Verified Elite',
  },

  // ── LIGUE 1 ────────────────────────────────────────────────────────────────

  {
    id: 'psg',
    name: 'Paris Saint-Germain',
    manager: 'Luis Enrique',            // ✅ No change — Champions League holders
    league: 'Ligue 1',
    season: '2025-26',
    primaryFormation: '4-3-3 Attacking',
    colors: { primary: '#0052B4', secondary: '#E30613' },
    bio: "Reigning Champions League holders following their sextuple-winning 2024-25 campaign. Luis Enrique built the most cohesive PSG team in modern history around João Neves, Vitinha, and a devastating front three. Widely regarded as the best manager in the world after his historic achievements.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 91 },
      { position: 'Center Backs',  rating: 91 },
      { position: 'Full Backs',    rating: 93 }, // Nuno Mendes elite
      { position: 'Defensive Mid', rating: 94 }, // João Neves, Vitinha world-class
      { position: 'Central Mid',   rating: 91 }, // Zaïre-Emery developing
      { position: 'Wingers/AM',    rating: 94 }, // Dembélé, Doué, Barcola
      { position: 'Strikers',      rating: 88 },
    ],
    strengths: ['Champions League Pedigree', 'Elite Technical Build-up', 'Youthful Cohesive Unit'],
    weaknesses: ['Ligue 1 Domestic Comfort Zone', 'Set Piece Defensive Deficits'],
    tacticalStyle: { possession: 91, pressing: 87, counterAttack: 80, defensiveSolidity: 85 },
    scoutStatus: 'Verified Elite',
  },

  // ── SERIE A ────────────────────────────────────────────────────────────────

  {
    id: 'intermilan',
    name: 'Inter Milan',
    manager: 'Cristian Chivu',          // ✅ Fixed: Inzaghi left Jun 2025 for Al-Hilal; Chivu appointed
    league: 'Serie A',
    season: '2025-26',
    primaryFormation: '3-4-2-1 High Press',
    colors: { primary: '#0053A0', secondary: '#000000' },
    bio: "Serie A champions for the 21st time under rookie coach Cristian Chivu — a former Inter legend who replaced Inzaghi after his departure for Al-Hilal. Chivu evolved the classic 3-5-2 into a more attacking 3-4-2-1 shape with a high press, winning the Scudetto 11 points clear and also the Coppa Italia.",
    squadDepth: [
      { position: 'Goalkeepers',   rating: 88 },
      { position: 'Center Backs',  rating: 93 }, // Bastoni, Acerbi, de Vrij elite
      { position: 'Full Backs',    rating: 90 }, // Dumfries, Dimarco/Henrique
      { position: 'Defensive Mid', rating: 94 }, // Calhanoglu & Barella superb
      { position: 'Central Mid',   rating: 91 },
      { position: 'Wingers/AM',    rating: 87 }, // More attacking than Inzaghi era
      { position: 'Strikers',      rating: 94 }, // Lautaro 17 goals + Thuram
    ],
    strengths: ['Dominant Serie A Record', 'Calhanoglu–Barella Midfield Engine', 'Lautaro–Thuram Partnership'],
    weaknesses: ['Managerial Transition Risk in Europe', 'Aging Core (Acerbi, Mkhitaryan)'],
    tacticalStyle: { possession: 80, pressing: 85, counterAttack: 91, defensiveSolidity: 94 },
    scoutStatus: 'Verified Elite',
  },
];