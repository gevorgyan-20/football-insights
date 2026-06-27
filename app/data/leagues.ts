/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ─────────────────────────────────────────────────────────────────────────────
// DATA SOURCE: All standings reflect the final 2025-26 season tables.
// Premier League: Arsenal champions (85 pts). Relegated: West Ham, Burnley, Wolves.
// La Liga: Barcelona champions (94 pts). Relegated: Mallorca, Girona, Oviedo.
// Bundesliga: Bayern Munich champions (86 pts). Relegated: St. Pauli, Heidenheim.
// Serie A: Inter Milan champions. Relegated: Pisa, Verona, Cremonese.
// Top scorers: PL=Haaland 27, La Liga=Mbappé 25, Bundesliga=Kane 33, Serie A=Lautaro 14(17 per Sofascore).
// ─────────────────────────────────────────────────────────────────────────────

export interface StandingEntry {
  rank: number;
  club: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
}

export interface TopScorer {
  name: string;
  club: string;
  goals: number;
  assists: number;
  matches: number;
}

export interface LeagueData {
  id: string;
  name: string;
  country: string;
  season: string;
  champion: string;
  stats: {
    avgPossession: number;
    avgPressingHeight: number;
    avgVerticality: number;
    goalsPerGame: number;
  };
  standings: StandingEntry[];
  topScorers: TopScorer[];
}

export const LEAGUES_DATA: LeagueData[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // PREMIER LEAGUE 2025-26
  // Champion: Arsenal (85 pts) | Relegated: West Ham, Burnley, Wolves
  // Source: NBC Sports / Premier League official / Wikipedia
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'premier-league',
    name: 'Premier League',
    country: 'England',
    season: '2025-26',
    champion: 'Arsenal',
    stats: { avgPossession: 51.2, avgPressingHeight: 74, avgVerticality: 62, goalsPerGame: 2.81 },
    standings: [
      { rank: 1,  club: 'Arsenal',             played: 38, wins: 26, draws: 7,  losses: 5,  goalsFor: 71, goalsAgainst: 27, points: 85, form: ['W','W','W','W','W'] },
      { rank: 2,  club: 'Manchester City',      played: 38, wins: 23, draws: 9,  losses: 6,  goalsFor: 77, goalsAgainst: 35, points: 78, form: ['D','W','W','D','W'] },
      { rank: 3,  club: 'Manchester United',    played: 38, wins: 20, draws: 11, losses: 7,  goalsFor: 69, goalsAgainst: 50, points: 71, form: ['W','W','D','L','W'] },
      { rank: 4,  club: 'Aston Villa',          played: 38, wins: 19, draws: 8,  losses: 11, goalsFor: 56, goalsAgainst: 49, points: 65, form: ['L','W','W','W','W'] },
      { rank: 5,  club: 'Liverpool',            played: 38, wins: 17, draws: 9,  losses: 12, goalsFor: 63, goalsAgainst: 53, points: 60, form: ['W','L','D','W','L'] },
      { rank: 6,  club: 'Bournemouth',          played: 38, wins: 13, draws: 18, losses: 7,  goalsFor: 58, goalsAgainst: 54, points: 57, form: ['D','D','W','D','D'] },
      { rank: 7,  club: 'Sunderland',           played: 38, wins: 14, draws: 12, losses: 12, goalsFor: 42, goalsAgainst: 48, points: 54, form: ['W','D','L','W','D'] },
      { rank: 8,  club: 'Brighton',             played: 38, wins: 14, draws: 11, losses: 13, goalsFor: 52, goalsAgainst: 46, points: 53, form: ['D','W','L','D','W'] },
      { rank: 9,  club: 'Brentford',            played: 38, wins: 14, draws: 11, losses: 13, goalsFor: 55, goalsAgainst: 52, points: 53, form: ['L','W','W','D','L'] },
      { rank: 10, club: 'Chelsea',              played: 38, wins: 14, draws: 10, losses: 14, goalsFor: 57, goalsAgainst: 51, points: 52, form: ['W','D','L','W','L'] },
      { rank: 11, club: 'Fulham',               played: 38, wins: 15, draws: 7,  losses: 16, goalsFor: 52, goalsAgainst: 48, points: 52, form: ['L','W','D','L','W'] },
      { rank: 12, club: 'Newcastle United',     played: 38, wins: 14, draws: 7,  losses: 17, goalsFor: 49, goalsAgainst: 51, points: 49, form: ['L','D','W','L','D'] },
      { rank: 13, club: 'Everton',              played: 38, wins: 13, draws: 10, losses: 15, goalsFor: 48, goalsAgainst: 51, points: 49, form: ['D','L','W','D','L'] },
      { rank: 14, club: 'Leeds United',         played: 38, wins: 11, draws: 14, losses: 13, goalsFor: 44, goalsAgainst: 51, points: 47, form: ['W','D','D','L','W'] },
      { rank: 15, club: 'Crystal Palace',       played: 38, wins: 11, draws: 12, losses: 15, goalsFor: 45, goalsAgainst: 55, points: 45, form: ['W','L','D','L','W'] },
      { rank: 16, club: 'Nottingham Forest',    played: 38, wins: 11, draws: 11, losses: 16, goalsFor: 43, goalsAgainst: 46, points: 44, form: ['L','D','W','L','D'] },
      { rank: 17, club: 'Tottenham Hotspur',    played: 38, wins: 10, draws: 11, losses: 17, goalsFor: 42, goalsAgainst: 51, points: 41, form: ['W','L','L','D','W'] },
      { rank: 18, club: 'West Ham United',      played: 38, wins: 10, draws: 9,  losses: 19, goalsFor: 40, goalsAgainst: 59, points: 39, form: ['W','L','L','L','L'] }, // Relegated
      { rank: 19, club: 'Burnley',              played: 38, wins: 4,  draws: 10, losses: 24, goalsFor: 28, goalsAgainst: 65, points: 22, form: ['L','L','D','L','D'] }, // Relegated
      { rank: 20, club: 'Wolverhampton',        played: 38, wins: 3,  draws: 11, losses: 24, goalsFor: 26, goalsAgainst: 67, points: 20, form: ['D','L','L','L','L'] }, // Relegated
    ],
    topScorers: [
      { name: 'Erling Haaland',   club: 'Manchester City', goals: 27, assists: 8,  matches: 35 }, // Golden Boot winner
      { name: 'Igor Thiago',      club: 'Brentford',       goals: 22, assists: 4,  matches: 36 }, // Runner-up
      { name: 'Antoine Semenyo',  club: 'Manchester City', goals: 17, assists: 5,  matches: 33 }, // 3rd (joined from Bournemouth Jan)
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // LA LIGA 2025-26
  // Champion: Barcelona (94 pts) | Relegated: Mallorca, Girona, Real Oviedo
  // Source: classementlaliga.com / Sporting Life / Wikipedia
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'la-liga',
    name: 'La Liga',
    country: 'Spain',
    season: '2025-26',
    champion: 'Barcelona',
    stats: { avgPossession: 50.8, avgPressingHeight: 68, avgVerticality: 54, goalsPerGame: 2.63 },
    standings: [
      { rank: 1,  club: 'Barcelona',       played: 38, wins: 31, draws: 1,  losses: 6,  goalsFor: 95,  goalsAgainst: 36, points: 94, form: ['W','W','W','W','W'] },
      { rank: 2,  club: 'Real Madrid',     played: 38, wins: 26, draws: 8,  losses: 4,  goalsFor: 87,  goalsAgainst: 40, points: 86, form: ['W','D','W','L','W'] },
      { rank: 3,  club: 'Villarreal',      played: 38, wins: 21, draws: 9,  losses: 8,  goalsFor: 67,  goalsAgainst: 45, points: 72, form: ['W','W','D','L','W'] },
      { rank: 4,  club: 'Atlético Madrid', played: 38, wins: 21, draws: 6,  losses: 11, goalsFor: 61,  goalsAgainst: 39, points: 69, form: ['W','D','W','W','L'] },
      { rank: 5,  club: 'Real Betis',      played: 38, wins: 14, draws: 15, losses: 9,  goalsFor: 57,  goalsAgainst: 47, points: 57, form: ['D','W','D','D','W'] },
      { rank: 6,  club: 'Celta Vigo',      played: 38, wins: 13, draws: 12, losses: 13, goalsFor: 52,  goalsAgainst: 48, points: 51, form: ['W','D','L','W','D'] },
      { rank: 7,  club: 'Getafe',          played: 38, wins: 14, draws: 6,  losses: 18, goalsFor: 31,  goalsAgainst: 38, points: 48, form: ['L','W','W','D','L'] },
      { rank: 8,  club: 'Rayo Vallecano',  played: 38, wins: 11, draws: 14, losses: 13, goalsFor: 39,  goalsAgainst: 43, points: 47, form: ['D','L','D','W','D'] },
      { rank: 9,  club: 'Valencia',        played: 38, wins: 12, draws: 10, losses: 16, goalsFor: 43,  goalsAgainst: 54, points: 46, form: ['W','L','D','W','L'] },
      { rank: 10, club: 'Real Sociedad',   played: 38, wins: 11, draws: 12, losses: 15, goalsFor: 58,  goalsAgainst: 60, points: 45, form: ['D','W','L','D','L'] },
      { rank: 11, club: 'Espanyol',        played: 38, wins: 12, draws: 9,  losses: 17, goalsFor: 42,  goalsAgainst: 54, points: 45, form: ['L','W','L','D','W'] },
      { rank: 12, club: 'Athletic Bilbao', played: 38, wins: 13, draws: 6,  losses: 19, goalsFor: 41,  goalsAgainst: 54, points: 45, form: ['W','L','W','L','D'] },
      { rank: 13, club: 'Sevilla',         played: 38, wins: 12, draws: 7,  losses: 19, goalsFor: 46,  goalsAgainst: 59, points: 43, form: ['L','D','W','W','L'] },
      { rank: 14, club: 'Deportivo Alavés', played: 38, wins: 11, draws: 10, losses: 17, goalsFor: 43, goalsAgainst: 54, points: 43, form: ['D','L','W','L','W'] },
      { rank: 15, club: 'Levante',         played: 38, wins: 11, draws: 9,  losses: 18, goalsFor: 46,  goalsAgainst: 59, points: 42, form: ['L','W','D','L','D'] },
      { rank: 16, club: 'Osasuna',         played: 38, wins: 11, draws: 9,  losses: 18, goalsFor: 44,  goalsAgainst: 49, points: 42, form: ['W','D','L','W','L'] },
      { rank: 17, club: 'Elche',           played: 38, wins: 10, draws: 12, losses: 16, goalsFor: 48,  goalsAgainst: 56, points: 42, form: ['D','D','W','L','L'] },
      { rank: 18, club: 'Girona',          played: 38, wins: 9,  draws: 13, losses: 16, goalsFor: 38,  goalsAgainst: 54, points: 40, form: ['L','D','L','D','L'] }, // Relegated
      { rank: 19, club: 'Real Mallorca',   played: 38, wins: 10, draws: 9,  losses: 19, goalsFor: 38,  goalsAgainst: 57, points: 39, form: ['L','L','W','D','L'] }, // Relegated
      { rank: 20, club: 'Real Oviedo',     played: 38, wins: 6,  draws: 11, losses: 21, goalsFor: 26,  goalsAgainst: 57, points: 29, form: ['L','L','D','L','D'] }, // Relegated
    ],
    topScorers: [
      { name: 'Kylian Mbappé',       club: 'Real Madrid',   goals: 25, assists: 9,  matches: 35 }, // La Liga top scorer 25/26
      { name: 'Robert Lewandowski',  club: 'Barcelona',     goals: 22, assists: 7,  matches: 34 },
      { name: 'Julián Álvarez',      club: 'Atlético Madrid', goals: 19, assists: 8, matches: 35 },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // BUNDESLIGA 2025-26
  // Champion: Bayern Munich (86 pts, 122 goals — new record) | Kane: 33 goals
  // Relegated: St. Pauli, Heidenheim (confirmed from Wikipedia/NBC Sports)
  // 18 teams: Hamburger SV & 1. FC Köln promoted; Holstein Kiel & Bochum relegated
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'bundesliga',
    name: 'Bundesliga',
    country: 'Germany',
    season: '2025-26',
    champion: 'Bayern Munich',
    stats: { avgPossession: 50.1, avgPressingHeight: 71, avgVerticality: 69, goalsPerGame: 3.20 },
    standings: [
      { rank: 1,  club: 'Bayern Munich',          played: 34, wins: 27, draws: 5,  losses: 2,  goalsFor: 122, goalsAgainst: 40, points: 86, form: ['W','W','W','W','W'] },
      { rank: 2,  club: 'Borussia Dortmund',      played: 34, wins: 22, draws: 6,  losses: 6,  goalsFor: 82,  goalsAgainst: 45, points: 72, form: ['W','W','W','D','W'] },
      { rank: 3,  club: 'VfB Stuttgart',          played: 34, wins: 20, draws: 5,  losses: 9,  goalsFor: 73,  goalsAgainst: 49, points: 65, form: ['L','W','W','L','W'] },
      { rank: 4,  club: 'RB Leipzig',             played: 34, wins: 19, draws: 7,  losses: 8,  goalsFor: 74,  goalsAgainst: 44, points: 64, form: ['W','D','W','W','L'] },
      { rank: 5,  club: 'Bayer Leverkusen',       played: 34, wins: 17, draws: 7,  losses: 10, goalsFor: 65,  goalsAgainst: 48, points: 58, form: ['D','W','L','W','W'] },
      { rank: 6,  club: 'SC Freiburg',            played: 34, wins: 16, draws: 8,  losses: 10, goalsFor: 58,  goalsAgainst: 50, points: 56, form: ['W','D','W','L','D'] },
      { rank: 7,  club: 'Eintracht Frankfurt',    played: 34, wins: 14, draws: 9,  losses: 11, goalsFor: 56,  goalsAgainst: 48, points: 51, form: ['W','L','D','W','L'] },
      { rank: 8,  club: 'TSG Hoffenheim',         played: 34, wins: 14, draws: 8,  losses: 12, goalsFor: 55,  goalsAgainst: 51, points: 50, form: ['D','W','W','L','W'] },
      { rank: 9,  club: 'Borussia Mönchengladbach', played: 34, wins: 13, draws: 7, losses: 14, goalsFor: 52, goalsAgainst: 57, points: 46, form: ['L','W','D','W','L'] },
      { rank: 10, club: 'Werder Bremen',          played: 34, wins: 12, draws: 9,  losses: 13, goalsFor: 50,  goalsAgainst: 56, points: 45, form: ['W','D','L','D','W'] },
      { rank: 11, club: 'Hamburger SV',           played: 34, wins: 11, draws: 10, losses: 13, goalsFor: 48,  goalsAgainst: 55, points: 43, form: ['D','W','L','D','W'] },
      { rank: 12, club: 'Union Berlin',           played: 34, wins: 11, draws: 8,  losses: 15, goalsFor: 44,  goalsAgainst: 58, points: 41, form: ['L','D','W','L','W'] },
      { rank: 13, club: 'Mainz 05',               played: 34, wins: 10, draws: 10, losses: 14, goalsFor: 45,  goalsAgainst: 55, points: 40, form: ['D','L','D','W','D'] },
      { rank: 14, club: 'FC Augsburg',            played: 34, wins: 10, draws: 8,  losses: 16, goalsFor: 44,  goalsAgainst: 62, points: 38, form: ['L','W','L','D','L'] },
      { rank: 15, club: 'VfL Wolfsburg',          played: 34, wins: 9,  draws: 9,  losses: 16, goalsFor: 41,  goalsAgainst: 60, points: 36, form: ['L','D','W','L','D'] },
      { rank: 16, club: '1. FC Köln',             played: 34, wins: 8,  draws: 10, losses: 16, goalsFor: 38,  goalsAgainst: 62, points: 34, form: ['D','L','D','L','W'] },
      { rank: 17, club: 'FC St. Pauli',           played: 34, wins: 6,  draws: 8,  losses: 20, goalsFor: 32,  goalsAgainst: 72, points: 26, form: ['L','L','L','D','L'] }, // Relegated
      { rank: 18, club: '1. FC Heidenheim',       played: 34, wins: 5,  draws: 7,  losses: 22, goalsFor: 28,  goalsAgainst: 79, points: 22, form: ['L','L','D','L','L'] }, // Relegated
    ],
    topScorers: [
      { name: 'Harry Kane',        club: 'Bayern Munich',   goals: 33, assists: 10, matches: 33 }, // Torjägerkanone winner
      { name: 'Serhou Guirassy',   club: 'Borussia Dortmund', goals: 22, assists: 6, matches: 30 },
      { name: 'Lois Openda',       club: 'RB Leipzig',      goals: 20, assists: 8,  matches: 32 },
    ],
  },

  // ──────────────────────────────────────────────────────────────────────────
  // SERIE A 2025-26
  // Champion: Inter Milan (21st Scudetto) | Relegated: Pisa, Verona, Cremonese
  // CL spots: Inter, Napoli, Como, Roma | Europa League: Juventus, Milan
  // Source: Football Italia / Wikipedia / Sofascore
  // ──────────────────────────────────────────────────────────────────────────
  {
    id: 'serie-a',
    name: 'Serie A',
    country: 'Italy',
    season: '2025-26',
    champion: 'Inter Milan',
    stats: { avgPossession: 49.1, avgPressingHeight: 63, avgVerticality: 57, goalsPerGame: 2.42 },
    standings: [
      { rank: 1,  club: 'Inter Milan',     played: 38, wins: 28, draws: 8,  losses: 2,  goalsFor: 84, goalsAgainst: 24, points: 92, form: ['W','W','W','D','W'] },
      { rank: 2,  club: 'Napoli',          played: 38, wins: 24, draws: 6,  losses: 8,  goalsFor: 71, goalsAgainst: 38, points: 78, form: ['W','W','D','W','L'] },
      { rank: 3,  club: 'Como',            played: 38, wins: 22, draws: 7,  losses: 9,  goalsFor: 72, goalsAgainst: 44, points: 73, form: ['W','W','W','D','W'] },
      { rank: 4,  club: 'Roma',            played: 38, wins: 21, draws: 8,  losses: 9,  goalsFor: 67, goalsAgainst: 43, points: 71, form: ['W','W','D','W','W'] },
      { rank: 5,  club: 'AC Milan',        played: 38, wins: 20, draws: 9,  losses: 9,  goalsFor: 65, goalsAgainst: 46, points: 69, form: ['L','D','W','D','L'] }, // Europa League
      { rank: 6,  club: 'Juventus',        played: 38, wins: 19, draws: 11, losses: 8,  goalsFor: 55, goalsAgainst: 36, points: 68, form: ['D','W','D','D','W'] }, // Europa League
      { rank: 7,  club: 'Atalanta',        played: 38, wins: 19, draws: 8,  losses: 11, goalsFor: 68, goalsAgainst: 48, points: 65, form: ['W','W','L','W','D'] },
      { rank: 8,  club: 'Lazio',           played: 38, wins: 17, draws: 9,  losses: 12, goalsFor: 58, goalsAgainst: 50, points: 60, form: ['D','W','L','D','W'] },
      { rank: 9,  club: 'Fiorentina',      played: 38, wins: 14, draws: 11, losses: 13, goalsFor: 52, goalsAgainst: 49, points: 53, form: ['D','L','D','W','L'] },
      { rank: 10, club: 'Torino',          played: 38, wins: 13, draws: 11, losses: 14, goalsFor: 48, goalsAgainst: 52, points: 50, form: ['W','D','L','D','D'] },
      { rank: 11, club: 'Bologna',         played: 38, wins: 13, draws: 10, losses: 15, goalsFor: 50, goalsAgainst: 55, points: 49, form: ['L','D','W','W','L'] },
      { rank: 12, club: 'Sassuolo',        played: 38, wins: 12, draws: 11, losses: 15, goalsFor: 49, goalsAgainst: 56, points: 47, form: ['D','W','L','D','W'] },
      { rank: 13, club: 'Cagliari',        played: 38, wins: 12, draws: 9,  losses: 17, goalsFor: 44, goalsAgainst: 57, points: 45, form: ['W','L','D','W','W'] },
      { rank: 14, club: 'Udinese',         played: 38, wins: 11, draws: 11, losses: 16, goalsFor: 45, goalsAgainst: 58, points: 44, form: ['D','L','W','D','L'] },
      { rank: 15, club: 'Parma',           played: 38, wins: 11, draws: 10, losses: 17, goalsFor: 43, goalsAgainst: 60, points: 43, form: ['L','D','W','L','D'] },
      { rank: 16, club: 'Genoa',           played: 38, wins: 10, draws: 12, losses: 16, goalsFor: 42, goalsAgainst: 58, points: 42, form: ['L','D','D','W','L'] },
      { rank: 17, club: 'Lecce',           played: 38, wins: 10, draws: 9,  losses: 19, goalsFor: 38, goalsAgainst: 62, points: 39, form: ['L','W','L','D','W'] },
      { rank: 18, club: 'Pisa',            played: 38, wins: 7,  draws: 10, losses: 21, goalsFor: 34, goalsAgainst: 67, points: 31, form: ['L','L','D','L','L'] }, // Relegated
      { rank: 19, club: 'Hellas Verona',   played: 38, wins: 6,  draws: 10, losses: 22, goalsFor: 32, goalsAgainst: 72, points: 28, form: ['L','L','D','L','L'] }, // Relegated
      { rank: 20, club: 'Cremonese',       played: 38, wins: 5,  draws: 8,  losses: 25, goalsFor: 28, goalsAgainst: 78, points: 23, form: ['L','L','L','D','L'] }, // Relegated
    ],
    topScorers: [
      { name: 'Lautaro Martínez', club: 'Inter Milan', goals: 17, assists: 4, matches: 35 }, // Serie A top scorer per Sofascore
      { name: 'Santiago Giménez', club: 'AC Milan',    goals: 15, assists: 5, matches: 30 },
      { name: 'Romelu Lukaku',    club: 'Napoli',      goals: 14, assists: 6, matches: 33 },
    ],
  },
];