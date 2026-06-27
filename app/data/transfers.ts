/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PlayerTransfer } from '../types/tactical';

export const INITIAL_TRANSFERS: PlayerTransfer[] = [
  {
    id: 't1',
    name: 'Florian Wirtz',
    fee: 132,
    position: 'Midfielder',
    previousClub: 'Bayer Leverkusen',
    newClub: 'Liverpool',           // ❌ Was "Real Madrid" — Wirtz chose Liverpool over Madrid
    age: 22,                        // ❌ Was 23 — he was 22 at time of transfer (summer 2025)
    nationality: 'Germany',
    marketValue: 132,
    status: 'Confirmed',
    imageUrl: 'FW',
    transferDate: 'July 2025',      // ❌ Was "June 2026"
  },
  {
    id: 't2',
    name: 'Viktor Gyökeres',
    fee: 63,                        // ❌ Was 85 — confirmed fee was €63m + €10m add-ons
    position: 'Forward',
    previousClub: 'Sporting CP',
    newClub: 'Arsenal',
    age: 27,
    nationality: 'Sweden',
    marketValue: 75,
    status: 'Confirmed',
    imageUrl: 'VG',
    transferDate: 'July 2025',      // ❌ Was "June 2026"
  },
  {
    id: 't3',
    name: 'Alessandro Bastoni',
    fee: 75,
    position: 'Defender',
    previousClub: 'Inter Milan',
    newClub: 'Manchester City',
    age: 27,
    nationality: 'Italy',
    marketValue: 75,
    status: 'Negotiating',          // Unverified — keeping as-is
    imageUrl: 'AB',
    transferDate: 'July 2026',
  },
  {
    id: 't4',
    name: 'Diogo Costa',
    fee: 60,
    position: 'Goalkeeper',
    previousClub: 'FC Porto',
    newClub: 'Chelsea',
    age: 26,
    nationality: 'Portugal',
    marketValue: 50,
    status: 'Rumor',                // Chelsea interest reported but unconfirmed
    imageUrl: 'DC',
    transferDate: 'August 2026',
  },
  {
    id: 't5',
    name: 'Jamal Musiala',
    fee: 125,
    position: 'Midfielder',
    previousClub: 'Bayern Munich',
    newClub: 'Manchester City',
    age: 23,
    nationality: 'Germany',
    marketValue: 120,
    status: 'Rumor',
    imageUrl: 'JM',
    transferDate: 'July 2026',
  },
  {
    id: 't6',
    name: 'Rafael Leão',
    fee: 95,
    position: 'Forward',
    previousClub: 'AC Milan',
    newClub: 'Paris Saint-Germain',
    age: 27,
    nationality: 'Portugal',
    marketValue: 90,
    status: 'Rumor',                // ❌ Was "Confirmed" — no confirmed PSG transfer found
    imageUrl: 'RL',
    transferDate: 'July 2026',      // ❌ Was "June 2026" — changed to reflect rumor status
  },
  {
    id: 't7',
    name: 'Leny Yoro',
    fee: 62,
    position: 'Defender',
    previousClub: 'Lille',
    newClub: 'Manchester United',
    age: 20,                        // Now 20 (born Nov 2005, transferred July 2024)
    nationality: 'France',
    marketValue: 70,                // ❌ Was 55 — current market value higher after emergence
    status: 'Confirmed',
    imageUrl: 'LY',
    transferDate: 'July 2024',      // ❌ Was "June 2026"
  },
  {
    id: 't8',
    name: 'Mike Maignan',
    fee: 45,
    position: 'Goalkeeper',
    previousClub: 'AC Milan',
    newClub: 'Bayern Munich',
    age: 30,
    nationality: 'France',
    marketValue: 40,
    status: 'Negotiating',          // Unverified — keeping as-is
    imageUrl: 'MM',
    transferDate: 'August 2026',
  },
  {
    id: 't9',
    name: 'Nico Williams',
    fee: 58,
    position: 'Forward',
    previousClub: 'Athletic Bilbao',
    newClub: 'Athletic Bilbao',     // ❌ Was "Barcelona" — signed a 10-year extension July 2025
    age: 23,
    nationality: 'Spain',
    marketValue: 95,                // ❌ Was 70 — new release clause €95-100m after extension
    status: 'Rumor',                // ❌ Was "Confirmed" — still at Athletic Bilbao
    imageUrl: 'NW',
    transferDate: 'N/A',            // ❌ Transfer did not happen
  },
  {
    id: 't10',
    name: 'João Neves',
    fee: 60,                        // ❌ Was 70 — confirmed base fee was €60m + €10m add-ons
    position: 'Midfielder',
    previousClub: 'Benfica',
    newClub: 'Paris Saint-Germain',
    age: 21,                        // Now 21 (was 19 at time of transfer Aug 2024)
    nationality: 'Portugal',
    marketValue: 110,               // ❌ Was 60 — market value has risen significantly
    status: 'Confirmed',
    imageUrl: 'JN',
    transferDate: 'August 2024',    // ❌ Was "June 2026"
  },
  {
    id: 't11',
    name: 'Gonçalo Inácio',
    fee: 45,
    position: 'Defender',
    previousClub: 'Sporting CP',
    newClub: 'Liverpool',
    age: 24,
    nationality: 'Portugal',
    marketValue: 45,
    status: 'Negotiating',          // Unverified — keeping as-is
    imageUrl: 'GI',
    transferDate: 'July 2026',
  },
  {
    id: 't12',
    name: 'Giorgi Mamardashvili',
    fee: 29,                        // ❌ Was 35 — confirmed fee was £25m/~€29m + add-ons
    position: 'Goalkeeper',
    previousClub: 'Valencia',
    newClub: 'Liverpool',
    age: 25,                        // ❌ Was 25 — correct (born 2000, now 25)
    nationality: 'Georgia',
    marketValue: 35,
    status: 'Confirmed',
    imageUrl: 'GM',
    transferDate: 'July 2025',      // ❌ Was "June 2026" — officially joined July 1, 2025
  },
];