/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TacticalFormation } from '../types/tactical';

export const FORMATIONS: TacticalFormation[] = [
  {
    id: '4-3-3-attacking',
    name: '4-3-3 Attacking',
    style: 'Juego de Posición (Positional Play)',
    description: 'A style popularized by Pep Guardiola and Johan Cruyff. It prioritizes creating numerical and qualitative superiorities, particularly in the half-spaces, with dynamic rotations and high pressing lines to dominate possession and recover the ball instantly upon loss.',
    pros: [
      'High overload capability in the half-spaces',
      'Instant counter-pressing (Gegenpressing) positions',
      'Wide wingers create isolation 1v1 situations'
    ],
    cons: [
      'Vulnerable to rapid, direct counter-attacks behind full-backs',
      'Requires elite tactical discipline and physical work-rate',
      'The single pivot can be isolated if central midfielders over-commit'
    ],
    teamStats: {
      compactness: 65,
      width: 88,
      pressingHeight: 90,
      verticality: 45
    },
    keyConcepts: [
      {
        title: 'Half-Space Penetration',
        content: 'The LCM and RCM push high into the "half-spaces" while wingers hold maximum width. This stretches the opposition defense and opens passing lanes between full-backs and center-backs.'
      },
      {
        title: 'Rest Defense Structure',
        content: 'While attacking, the single DM (Deep Playmaker) and two CBs maintain a compact triangle, ready to intercept counter-attacks immediately in the transitional phase.'
      },
      {
        title: 'Inverted Wingers',
        content: 'The LW and RW are inverted, cut inside on their stronger feet, opening up overlapping channels for high-pushing fullbacks or underlapping central midfielders.'
      }
    ],
    players: [
      {
        id: 'p1',
        number: 1,
        name: 'Ederson',
        role: 'Sweeper Keeper',
        category: 'GK',
        x: 50,
        y: 8,
        description: 'Acts as the first line of build-up. Plays short under pressure or long diagonals to stretch defenses.',
        keyAttributes: ['Passing', 'Composure', 'Rushing Out'],
        instructions: 'Distribute short, act as eleventh outfield player in possession, sweep space behind high defensive line.'
      },
      {
        id: 'p2',
        number: 2,
        name: 'Kyle Walker',
        role: 'Inverted Full-Back',
        category: 'DF',
        x: 82,
        y: 30,
        description: 'Tucks inward alongside the center backs in possession, forming a back three to prevent counters.',
        keyAttributes: ['Pace', 'Defensive 1v1', 'Stamina'],
        instructions: 'Stay deep in build-up, shift inward to form back 3, use pace to sweep up counter-attacks.'
      },
      {
        id: 'p3',
        number: 3,
        name: 'Rúben Dias',
        role: 'Ball-Playing Defender',
        category: 'DF',
        x: 62,
        y: 20,
        description: 'The defensive anchor. Distributes with safety, manages defense line height and aggressiveness.',
        keyAttributes: ['Strength', 'Tackling', 'Leadership'],
        instructions: 'Anchor defensive line, dictate height of offside line, supply simple ground passes to midfield.'
      },
      {
        id: 'p4',
        number: 4,
        name: 'John Stones',
        role: 'Libero / Hybrid CB',
        category: 'DF',
        x: 38,
        y: 20,
        description: 'Steps into midfield alongside the pivot in possession, creating a 3-2 structure for stable build-up.',
        keyAttributes: ['Ball Control', 'Vision', 'Tactical Reading'],
        instructions: 'Step into midfield pivot during sustained possession, create numerical overload in phase one.'
      },
      {
        id: 'p5',
        number: 5,
        name: 'Josko Gvardiol',
        role: 'Attacking Full-Back',
        category: 'DF',
        x: 18,
        y: 38,
        description: 'Provides overlap on left wing. Possesses physical presence to defend and offensive vision to cross.',
        keyAttributes: ['Crossing', 'Dribbling', 'Interceptions'],
        instructions: 'Push high into wide left channel, support possession underlap, cross from deep or byline.'
      },
      {
        id: 'p6',
        number: 16,
        name: 'Rodri',
        role: 'Deep Lying Playmaker',
        category: 'MF',
        x: 50,
        y: 38,
        description: 'The heartbeat of the team. Controls tempo, recycles possession, and anchors rest defense.',
        keyAttributes: ['Interceptions', 'Short Passing', 'Tactical Awareness'],
        instructions: 'Hold central anchor zone, break up counter attacks, transition ball to attacking midfielders.'
      },
      {
        id: 'p7',
        number: 17,
        name: 'Kevin De Bruyne',
        role: 'Mezzala / Half-Space Operator',
        category: 'MF',
        x: 70,
        y: 56,
        description: 'Exploits the right half-space, delivering world-class crosses, through balls, and shots.',
        keyAttributes: ['Vision', 'Crossing', 'Long Shots'],
        instructions: 'Drift wide-right to deliver early whipped crosses, execute vertical killer passes behind defense.'
      },
      {
        id: 'p8',
        number: 20,
        name: 'Bernardo Silva',
        role: 'Box-to-Box / Controller',
        category: 'MF',
        x: 30,
        y: 56,
        description: 'Manages rhythm on the left. Retains ball under intense pressure and coordinates pressing.',
        keyAttributes: ['Ball Retention', 'Work Rate', 'Agility'],
        instructions: 'Retain ball under press, rotate with left winger, trigger high pressing triggers when ball is lost.'
      },
      {
        id: 'p9',
        number: 47,
        name: 'Phil Foden',
        role: 'Inverted Winger (Right)',
        category: 'FW',
        x: 82,
        y: 76,
        description: 'Starts wide, cuts inside onto left foot to shoot or combine, creating space for Walker/De Bruyne.',
        keyAttributes: ['Dribbling', 'Agility', 'Finishing'],
        instructions: 'Cut inside onto left foot, look to shoot from edge of box, create combinations in half space.'
      },
      {
        id: 'p10',
        number: 11,
        name: 'Jérémy Doku',
        role: 'Inside Forward (Left)',
        category: 'FW',
        x: 18,
        y: 76,
        description: 'Maintains extreme width to isolate defenders in 1v1 duels, exploding into the box with direct dribbling.',
        keyAttributes: ['Acceleration', 'Dribbling 1v1', 'Flair'],
        instructions: 'Stay wide on left touchline, run directly at full-back 1v1, look for cutbacks to central forward.'
      },
      {
        id: 'p11',
        number: 9,
        name: 'Erling Haaland',
        role: 'Poacher / Target Man',
        category: 'FW',
        x: 50,
        y: 86,
        description: 'The ultimate spearhead. Pinpoints gaps in the defensive line, stretching center-backs deep.',
        keyAttributes: ['Off the Ball', 'Finishing', 'Acceleration'],
        instructions: 'Pin center backs deep, make runs behind lines, finish crosses at near/far post.'
      }
    ]
  },
  {
    id: '4-4-2-midblock',
    name: '4-4-2 Mid-Block',
    style: 'Simeone Low/Mid Compact Block',
    description: 'A masterclass in spatial denial. The block is highly disciplined and horizontally/vertically compact, forcing the opponents wide and setting traps to intercept passes, launching blistering transitions.',
    pros: [
      'Almost impenetrable through the center',
      'Highly stable and reduces physical space in final third',
      'Direct, lethal dual-striker transitions'
    ],
    cons: [
      'Sacrifices sustained possession dominance',
      'Physically grueling for the wide midfielders',
      'Can become too passive and invite heavy pressure'
    ],
    teamStats: {
      compactness: 92,
      width: 48,
      pressingHeight: 35,
      verticality: 82
    },
    keyConcepts: [
      {
        title: 'Two Banks of Four',
        content: 'The defensive and midfield lines act in absolute synchronization. The gap between these lines is kept under 12 meters to prevent the opponent playing "between the lines".'
      },
      {
        title: 'Shifting to the Ball Side',
        content: 'The entire block slides in unison toward the side of the pitch where the ball is, squeezing the space and trapping the player against the touchline.'
      },
      {
        title: 'Strike Duo Partnership',
        content: 'One striker drops deep to screen the opponent pivot, while the second striker pins the CBs and prepares for immediate vertical outlets upon turnover.'
      }
    ],
    players: [
      {
        id: 'p1',
        number: 13,
        name: 'Jan Oblak',
        role: 'Traditional Goalkeeper',
        category: 'GK',
        x: 50,
        y: 8,
        description: 'Unmatched shot-stopper. Commands his box, claims aerial crosses, and plays direct long balls to outlet strikers.',
        keyAttributes: ['Reflexes', 'Positioning', 'Aerial Claims'],
        instructions: 'Focus on clean handling, command penalty area on set pieces, play safe long clearances to target men.'
      },
      {
        id: 'p2',
        number: 16,
        name: 'Nahuel Molina',
        role: 'Full-Back / Wing-Back',
        category: 'DF',
        x: 80,
        y: 22,
        description: 'Maintains tight line with RCB. Explosive bursts forward only when counter-pressing opportunities arise.',
        keyAttributes: ['Pace', 'Tackling', 'Stamina'],
        instructions: 'Stay horizontally compact with RCB, prioritize defensive shape, overlap on transition when triggered.'
      },
      {
        id: 'p3',
        number: 15,
        name: 'Stefan Savic',
        role: 'No-Nonsense Defender',
        category: 'DF',
        x: 62,
        y: 18,
        description: 'Aggressive in the duel, blocks shots, clears low-crosses, and organizes the low-line block.',
        keyAttributes: ['Aggression', 'Blocking', 'Marking'],
        instructions: 'Aggressively mark the primary striker, clear aerial threads, maintain visual contact with LCB.'
      },
      {
        id: 'p4',
        number: 2,
        name: 'José Giménez',
        role: 'Stopper / Organizer',
        category: 'DF',
        x: 38,
        y: 18,
        description: 'The physical powerhouse of the backline. Wins first-contact headers and commands standard spacing.',
        keyAttributes: ['Heading', 'Tackling', 'Bravery'],
        instructions: 'Defend central box, win physical duels, cover space behind Savic when he steps out to challenge.'
      },
      {
        id: 'p5',
        number: 23,
        name: 'Reinildo Mandava',
        role: 'Defensive Full-Back',
        category: 'DF',
        x: 20,
        y: 22,
        description: 'Stays extremely solid. Rarely ventures high, effectively forming an asymmetrical back-3 on attack.',
        keyAttributes: ['Interceptions', '1v1 Defense', 'Strength'],
        instructions: 'Do not overlap unless absolutely necessary, secure left side against opponent winger isolation.'
      },
      {
        id: 'p6',
        number: 6,
        name: 'Koke',
        role: 'Ball-Winning / Anchor',
        category: 'MF',
        x: 42,
        y: 38,
        description: 'The tactical conductor. Screens center backs, reads passing lanes, and triggers block shifts.',
        keyAttributes: ['Tackling', 'Positioning', 'Passing'],
        instructions: 'Anchor midfield bank, prevent diagonal balls into pocket, trigger the collective block slide.'
      },
      {
        id: 'p7',
        number: 5,
        name: 'Rodrigo De Paul',
        role: 'Box-to-Box Destroyer',
        category: 'MF',
        x: 58,
        y: 38,
        description: 'Provides relentless energy, transitions, and physical aggression to win second balls.',
        keyAttributes: ['Aggression', 'Stamina', 'Work Rate'],
        instructions: 'Squeeze opposition pivot, make late vertical runs to support transitions, win second balls.'
      },
      {
        id: 'p8',
        number: 14,
        name: 'Marcos Llorente',
        role: 'Wide Midfielder / Runner',
        category: 'MF',
        x: 82,
        y: 42,
        description: 'Provides blistering pace on the right. Covers incredible distance tracking back and supporting.',
        keyAttributes: ['Sprint Speed', 'Work Rate', 'Stamina'],
        instructions: 'Track opponent LB back to corner, carry ball long-distance on right side upon counter-attack.'
      },
      {
        id: 'p9',
        number: 12,
        name: 'Samuel Lino',
        role: 'Wide Playmaker / Inside Left',
        category: 'MF',
        x: 18,
        y: 42,
        description: 'Tucks inside from the left to create midfield overloads, launching quick combinations on transition.',
        keyAttributes: ['Dribbling', 'Agility', 'Creativity'],
        instructions: 'Tuck inside in defensive phase to narrow the block, dribble dynamically inside upon winning the ball.'
      },
      {
        id: 'p10',
        number: 7,
        name: 'Antoine Griezmann',
        role: 'Second Striker / Playmaker',
        category: 'FW',
        x: 44,
        y: 56,
        description: 'The creative link. Drops deep out of possession to form a 4-5-1, then directs transitions on recovery.',
        keyAttributes: ['Vision', 'Tactical Reading', 'First Touch'],
        instructions: 'Drop deep into midfield block to mark opposition playmaker, link midfield and main striker on turnover.'
      },
      {
        id: 'p11',
        number: 19,
        name: 'Alvaro Morata',
        role: 'Pressing Forward / Outlet',
        category: 'FW',
        x: 56,
        y: 65,
        description: 'The focal point. Presses opponent center-backs to make their build-up predictable, makes runs into channels.',
        keyAttributes: ['Pace', 'Heading', 'Work Rate'],
        instructions: 'Pin center backs, press goalkeeper/CBs on triggers, hold up long balls to buy time for the team.'
      }
    ]
  },
  {
    id: '3-2-4-1-box',
    name: '3-2-4-1 Pep Box',
    style: 'Inverted Overload & Midfield Box',
    description: 'The modern evolution of structural dominance. It uses three center-backs and a double midfield pivot (often featuring an inverted defender) to establish a box shape (3-2-4-1) in midfield, entirely paralyzing opponent central blocks.',
    pros: [
      'Incredible central overload (4 midfielders vs standard 3)',
      'Excellent counter-pressing rest defense structure',
      'Constant short-passing triangles and diamond angles'
    ],
    cons: [
      'Extreme defensive demands on the wide center-backs (LCB, RCB)',
      'Enormous running required by wide wingers to hold whole flanks alone',
      'Catastrophic if the midfield box loses possession in central areas'
    ],
    teamStats: {
      compactness: 82,
      width: 78,
      pressingHeight: 95,
      verticality: 38
    },
    keyConcepts: [
      {
        title: 'The Midfield Box',
        content: 'Formed by two deeper pivots and two higher attacking midfielders (half-space operators). This creates a 4-man numerical box that overloads any traditional opponent midfield.'
      },
      {
        title: 'Flank Isolation',
        content: 'Only one player occupies each wing (LW and RW). Their role is to stretch the opponent wide, creating massive space inside for the dual AMs.'
      },
      {
        title: 'Aggressive Counterpress',
        content: 'With five players situated centrally high up (Box + CF), any lost ball is immediately hunted by multiple players within a 5-meter radius.'
      }
    ],
    players: [
      {
        id: 'p1',
        number: 31,
        name: 'Ederson',
        role: 'Sweeper Keeper',
        category: 'GK',
        x: 50,
        y: 8,
        description: 'Essential in the 3-man build-up, stepping into the back line to form a temporary back-4.',
        keyAttributes: ['Kicking Accuracy', 'Bravery', 'Composure'],
        instructions: 'Act as the deep apex for back-pass relief, play laser-passes directly to the midfield box pivots.'
      },
      {
        id: 'p2',
        number: 25,
        name: 'Manuel Akanji',
        role: 'Wide Stopper / RCB',
        category: 'DF',
        x: 75,
        y: 22,
        description: 'Defends wide right spaces in transition, requiring exceptional pace and physical strength.',
        keyAttributes: ['Pace', '1v1 Defending', 'Ball Playing'],
        instructions: 'Secure the wide right channel, play safe passes to DM2 or RM, shift central if CB steps up.'
      },
      {
        id: 'p3',
        number: 3,
        name: 'Rúben Dias',
        role: 'Central Cover / CB',
        category: 'DF',
        x: 50,
        y: 20,
        description: 'The anchor of the back three. Sweeps up behind LCB and RCB and controls the physical penalty zone.',
        keyAttributes: ['Heading', 'Positioning', 'Composure'],
        instructions: 'Stay strictly central, dominate aerial duels, organize the defensive lines during high-press sequences.'
      },
      {
        id: 'p4',
        number: 6,
        name: 'Nathan Aké',
        role: 'Wide Stopper / LCB',
        category: 'DF',
        x: 25,
        y: 22,
        description: 'Exceptional 1v1 defender. Shuts down fast right wingers and initiates clean left-side progressions.',
        keyAttributes: ['Tackling', 'Jumping Reach', 'Pace'],
        instructions: 'Secure the wide left channel, win aerial challenges at back post, feed simple passes to LCM.'
      },
      {
        id: 'p5',
        number: 5,
        name: 'John Stones',
        role: 'Inverted Pivot / DM1',
        category: 'MF',
        x: 38,
        y: 38,
        description: 'The hybrid genius. Starts in backline on paper, but moves into double pivot next to Rodri in build-up.',
        keyAttributes: ['Dribbling', 'Vision', 'Tactical Reading'],
        instructions: 'Step into midfield double pivot alongside Rodri during possession, slide back to CB on deep defensive block.'
      },
      {
        id: 'p6',
        number: 16,
        name: 'Rodri',
        role: 'Deep-Lying Controller / DM2',
        category: 'MF',
        x: 62,
        y: 38,
        description: 'The focal distributor. Orchestrates passing lines, switches play, and commands rest defense height.',
        keyAttributes: ['Interceptions', 'Passing Tempo', 'Strength'],
        instructions: 'Pivot centrally, lock down midfield transition lanes, cycle play to the higher half-space AMs.'
      },
      {
        id: 'p7',
        number: 17,
        name: 'Kevin De Bruyne',
        role: 'Half-Space Driver / AM2',
        category: 'MF',
        x: 65,
        y: 58,
        description: 'Operates in the right half-space, exploring gaps to launch strikes or assist Erling Haaland.',
        keyAttributes: ['Key Passes', 'Crossing', 'Shooting'],
        instructions: 'Position in right half-space, look to cross into corridor of uncertainty, make late runs into box.'
      },
      {
        id: 'p8',
        number: 19,
        name: 'Julián Álvarez',
        role: 'Shadow Striker / AM1',
        category: 'MF',
        x: 35,
        y: 58,
        description: 'Plays in the left half-space. Acts as an extra striker making vertical box-penetration runs.',
        keyAttributes: ['Off the ball', 'Work Rate', 'Agile Shooting'],
        instructions: 'Position in left half-space, run beyond opposition backline when CF drops deep, press aggressively.'
      },
      {
        id: 'p9',
        number: 20,
        name: 'Bernardo Silva',
        role: 'Wide Winger / RW',
        category: 'FW',
        x: 88,
        y: 75,
        description: 'Stretches the right flank. Isolates left-backs, slows tempo, and controls the right side of the attack.',
        keyAttributes: ['Ball Retention', 'Agility', 'Defensive Tracking'],
        instructions: 'Stay maximum wide, isolate full-back, recycle ball to De Bruyne, track opponent wide-mid back.'
      },
      {
        id: 'p10',
        number: 10,
        name: 'Jack Grealish',
        role: 'Control Winger / LW',
        category: 'FW',
        x: 12,
        y: 75,
        description: 'Stretches left flank, draws multiple defenders to him, and retains possession under heavy load.',
        keyAttributes: ['Foul Won', 'Tight Control', 'Ball Retention'],
        instructions: 'Stay wide on left, hold onto ball to draw out opponent defenders, play secure inward passes.'
      },
      {
        id: 'p11',
        number: 9,
        name: 'Erling Haaland',
        role: 'Target Spearhead / CF',
        category: 'FW',
        x: 50,
        y: 86,
        description: 'The physical powerhouse. Drives opponent center-backs deep, creating immense space for the AMs.',
        keyAttributes: ['Finishing', 'Physicality', 'Speed'],
        instructions: 'Pin opposition central defenders, exploit back shoulder, crash goal on wide whipped balls.'
      }
    ]
  },
  {
    id: '5-3-2-lowblock',
    name: '5-3-2 Low Block',
    style: 'Deep Italian Catenaccio / Wing-Back Counter',
    description: 'A classic reactive defensive structure designed to deny space in the defensive third completely. It utilizes 3 center-backs and 2 deep wing-backs to create a horizontal wall of 5, supported by 3 compact central midfielders and a quick dual counter-attacking strike force.',
    pros: [
      'Almost completely nullifies winger crosses and overloads',
      'Provides excellent backup depth in case a defender gets beaten',
      'Lethal, lightning-fast diagonal counters to vertical runners'
    ],
    cons: [
      'Extremely passive; surrenders complete control of the midfield',
      'Wing-backs can get pinned back easily, turning into a flat 5-man defense',
      'Isolated forward line if transitions are delayed or inaccurate'
    ],
    teamStats: {
      compactness: 98,
      width: 52,
      pressingHeight: 20,
      verticality: 88
    },
    keyConcepts: [
      {
        title: '5-Man Horizontal Wall',
        content: 'The wing-backs drop level with the three center-backs, blocking outer channels and forcing the opponent into a frustrating cycle of U-shaped sideways passing.'
      },
      {
        title: 'The Midfield Blockade',
        content: 'The three central midfielders slide horizontally, forming an iron screen right in front of the center-backs to cut off diagonal vertical ground passes.'
      },
      {
        title: 'The Vertical Spring',
        content: 'Upon interception, the team immediately plays direct diagonal balls into the channels for the mobile striker, or holds up the ball for late-arriving wing-backs.'
      }
    ],
    players: [
      {
        id: 'p1',
        number: 1,
        name: 'Gianluigi Donnarumma',
        role: 'Line Keeper',
        category: 'GK',
        x: 50,
        y: 8,
        description: 'Stays glued to his line, excels in shot-stopping inside a crowded box, and acts as ultimate last wall.',
        keyAttributes: ['Reflexes', 'Height', 'Handling'],
        instructions: 'Stay close to line, dominate high crosses inside box, release ball quickly to wingbacks on interception.'
      },
      {
        id: 'p2',
        number: 2,
        name: 'Denzel Dumfries',
        role: 'Wing-Back (Right)',
        category: 'DF',
        x: 88,
        y: 26,
        description: 'Covers the entire right flank. Drops deep to defend opponent wingers and explodes forward on transition.',
        keyAttributes: ['Stamina', 'Physicality', 'Heading'],
        instructions: 'Cover entire right flank, tuck into defensive line out of possession, sprint up wing on counter.'
      },
      {
        id: 'p3',
        number: 15,
        name: 'Alessandro Bastoni',
        role: 'Left Wide Center-Back',
        category: 'DF',
        x: 32,
        y: 18,
        description: 'Comfortable defending in wide channels, possesses outstanding vertical distribution skills on recovery.',
        keyAttributes: ['Passing Depth', 'Composure', 'Tackling'],
        instructions: 'Secure left-central zone, slide left to cover if LWB pushes out, launch long diagonals on turnover.'
      },
      {
        id: 'p4',
        number: 6,
        name: 'Francesco Acerbi',
        role: 'Central Sweeper / CB',
        category: 'DF',
        x: 50,
        y: 15,
        description: 'The central anchor of the low block. Highly experienced, master of positioning, cleans up loose balls.',
        keyAttributes: ['Defensive Reading', 'Positioning', 'Blocking'],
        instructions: 'Command the central back-line, sweep up any loose balls in front of keeper, avoid leaving central post.'
      },
      {
        id: 'p5',
        number: 36,
        name: 'Matteo Darmian',
        role: 'Right Wide Center-Back',
        category: 'DF',
        x: 68,
        y: 18,
        description: 'Provides tactical versatility and stability, focuses heavily on man-marking and covering wide gaps.',
        keyAttributes: ['Marking', 'Composure', '1v1 Tactics'],
        instructions: 'Secure right-central zone, cover space behind RWB when he advances, block inward cross attempts.'
      },
      {
        id: 'p6',
        number: 3,
        name: 'Federico Dimarco',
        role: 'Wing-Back (Left)',
        category: 'DF',
        x: 12,
        y: 26,
        description: 'Possesses sensational crossing technique and tactical awareness. Key outlet to escape intense opponent presses.',
        keyAttributes: ['Crossing Accuracy', 'Vision', 'Pace'],
        instructions: 'Hold deep position out of possession, push up on transition, deliver whipped crosses to strike duo.'
      },
      {
        id: 'p7',
        number: 23,
        name: 'Nicolò Barella',
        role: 'Mezzala / Transition Engine',
        category: 'MF',
        x: 66,
        y: 35,
        description: 'A dynamic engine in the midfield block. Wins tackles, carries the ball forward, and supports the strikers.',
        keyAttributes: ['Stamina', 'Tackling', 'Ball Carrying'],
        instructions: 'Screen right-half-space, carry ball aggressively on recovery, support strike duo with runs.'
      },
      {
        id: 'p8',
        number: 20,
        name: 'Hakan Çalhanoglu',
        role: 'Deep-Lying Regista',
        category: 'MF',
        x: 50,
        y: 32,
        description: 'Sits deep in front of CBs, cleans up loose balls and executes pinpoint long transitions to outlets.',
        keyAttributes: ['Long Passing', 'Vision', 'Interceptions'],
        instructions: 'Squeeze passing lanes through center, receive ball from CBs, launch direct counters to outlet strikers.'
      },
      {
        id: 'p9',
        number: 22,
        name: 'Henrikh Mkhitaryan',
        role: 'Tactical Midfielder',
        category: 'MF',
        x: 34,
        y: 35,
        description: 'Provides experience, positional control, and combines quickly to relieve pressure under deep block.',
        keyAttributes: ['First Touch', 'Short Passing', 'Reading Game'],
        instructions: 'Screen left-half-space, link up with Dimarco/Bastoni, carry ball to escape counter-presses.'
      },
      {
        id: 'p10',
        number: 9,
        name: 'Marcus Thuram',
        role: 'Mobile Striker / Channel Runner',
        category: 'FW',
        x: 40,
        y: 62,
        description: 'Possesses elite speed and physical carrying power. Runs into wide channels to drag out opponent CBs.',
        keyAttributes: ['Speed', 'Dribbling Space', 'Strength'],
        instructions: 'Drift left or right on transition to find spaces, run at center-backs, combine with Lautaro.'
      },
      {
        id: 'p11',
        number: 10,
        name: 'Lautaro Martínez',
        role: 'Target / Fox-in-the-Box',
        category: 'FW',
        x: 60,
        y: 58,
        description: 'Lethal inside the penalty area. Holds up the ball, commits defenders, and finishes with high efficiency.',
        keyAttributes: ['Finishing', 'Heading', 'Ball Shielding'],
        instructions: 'Hold up direct long balls, link up with advancing midfielders, maintain high position to shoot on first-touch.'
      }
    ]
  }
];
