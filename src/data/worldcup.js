// ISO 3166-1 alpha-2 codes for flagcdn.com images
export const TEAM_CODES = {
  'Mexique':            'mx',
  'Afrique du Sud':     'za',
  'Corée du Sud':       'kr',
  'Tchéquie':           'cz',
  'Canada':             'ca',
  'Bosnie-Herzégovine': 'ba',
  'Qatar':              'qa',
  'Suisse':             'ch',
  'Brésil':             'br',
  'Maroc':              'ma',
  'Haïti':              'ht',
  'Écosse':             'gb-sct',
  'États-Unis':         'us',
  'Paraguay':           'py',
  'Australie':          'au',
  'Turquie':            'tr',
  'Allemagne':          'de',
  'Curaçao':            'cw',
  "Côte d'Ivoire":      'ci',
  'Équateur':           'ec',
  'Pays-Bas':           'nl',
  'Japon':              'jp',
  'Suède':              'se',
  'Tunisie':            'tn',
  'Belgique':           'be',
  'Égypte':             'eg',
  'Iran':               'ir',
  'Nouvelle-Zélande':   'nz',
  'Espagne':            'es',
  'Cap-Vert':           'cv',
  'Arabie saoudite':    'sa',
  'Uruguay':            'uy',
  'France':             'fr',
  'Sénégal':            'sn',
  'Irak':               'iq',
  'Norvège':            'no',
  'Argentine':          'ar',
  'Algérie':            'dz',
  'Autriche':           'at',
  'Jordanie':           'jo',
  'Portugal':           'pt',
  'RD Congo':           'cd',
  'Ouzbékistan':        'uz',
  'Colombie':           'co',
  'Angleterre':         'gb-eng',
  'Croatie':            'hr',
  'Ghana':              'gh',
  'Panama':             'pa',
}

export const GROUPS = {
  A: { name: 'Groupe A', teams: ['Mexique', 'Afrique du Sud', 'Corée du Sud', 'Tchéquie'] },
  B: { name: 'Groupe B', teams: ['Canada', 'Bosnie-Herzégovine', 'Qatar', 'Suisse'] },
  C: { name: 'Groupe C', teams: ['Brésil', 'Maroc', 'Haïti', 'Écosse'] },
  D: { name: 'Groupe D', teams: ['États-Unis', 'Paraguay', 'Australie', 'Turquie'] },
  E: { name: 'Groupe E', teams: ['Allemagne', 'Curaçao', "Côte d'Ivoire", 'Équateur'] },
  F: { name: 'Groupe F', teams: ['Pays-Bas', 'Japon', 'Suède', 'Tunisie'] },
  G: { name: 'Groupe G', teams: ['Belgique', 'Égypte', 'Iran', 'Nouvelle-Zélande'] },
  H: { name: 'Groupe H', teams: ['Espagne', 'Cap-Vert', 'Arabie saoudite', 'Uruguay'] },
  I: { name: 'Groupe I', teams: ['France', 'Sénégal', 'Irak', 'Norvège'] },
  J: { name: 'Groupe J', teams: ['Argentine', 'Algérie', 'Autriche', 'Jordanie'] },
  K: { name: 'Groupe K', teams: ['Portugal', 'RD Congo', 'Ouzbékistan', 'Colombie'] },
  L: { name: 'Groupe L', teams: ['Angleterre', 'Croatie', 'Ghana', 'Panama'] },
}

// Matchday pairings: [0v1,2v3], [0v2,1v3], [0v3,1v2]
const MATCHDAY_PAIRINGS = [
  [0, 1, 2, 3],
  [0, 2, 1, 3],
  [0, 3, 1, 2],
]

// All times in UTC (user-facing display converts to local/Paris time)
// Generation order: Group A MD1-2-3, Group B MD1-2-3, ... Group L MD1-2-3
const GROUP_MATCH_KICKOFFS = [
  '2026-06-11T19:00:00Z', // G1  Mexique - Afrique du Sud          (11 juin 21h)
  '2026-06-12T02:00:00Z', // G2  Corée du Sud - Tchéquie           (12 juin 04h)
  '2026-06-19T01:00:00Z', // G3  Mexique - Corée du Sud            (19 juin 03h)
  '2026-06-18T16:00:00Z', // G4  Afrique du Sud - Tchéquie         (18 juin 18h)
  '2026-06-25T01:00:00Z', // G5  Mexique - Tchéquie                (25 juin 03h)
  '2026-06-25T01:00:00Z', // G6  Afrique du Sud - Corée du Sud     (25 juin 03h)
  '2026-06-12T19:00:00Z', // G7  Canada - Bosnie-Herzégovine       (12 juin 21h)
  '2026-06-13T19:00:00Z', // G8  Qatar - Suisse                    (13 juin 21h)
  '2026-06-18T22:00:00Z', // G9  Canada - Qatar                    (19 juin 00h)
  '2026-06-18T19:00:00Z', // G10 Bosnie-Herzégovine - Suisse       (18 juin 21h)
  '2026-06-24T19:00:00Z', // G11 Canada - Suisse                   (24 juin 21h)
  '2026-06-24T19:00:00Z', // G12 Bosnie-Herzégovine - Qatar        (24 juin 21h)
  '2026-06-13T22:00:00Z', // G13 Brésil - Maroc                    (14 juin 00h)
  '2026-06-14T01:00:00Z', // G14 Haïti - Écosse                   (14 juin 03h)
  '2026-06-20T00:30:00Z', // G15 Brésil - Haïti                   (20 juin 02h30)
  '2026-06-19T22:00:00Z', // G16 Maroc - Écosse                   (20 juin 00h)
  '2026-06-24T22:00:00Z', // G17 Brésil - Écosse                  (25 juin 00h)
  '2026-06-24T22:00:00Z', // G18 Maroc - Haïti                    (25 juin 00h)
  '2026-06-13T01:00:00Z', // G19 États-Unis - Paraguay             (13 juin 03h)
  '2026-06-14T04:00:00Z', // G20 Australie - Turquie               (14 juin 06h)
  '2026-06-19T19:00:00Z', // G21 États-Unis - Australie            (19 juin 21h)
  '2026-06-20T03:00:00Z', // G22 Paraguay - Turquie                (20 juin 05h)
  '2026-06-26T02:00:00Z', // G23 États-Unis - Turquie              (26 juin 04h)
  '2026-06-26T02:00:00Z', // G24 Paraguay - Australie              (26 juin 04h)
  '2026-06-14T17:00:00Z', // G25 Allemagne - Curaçao               (14 juin 19h)
  '2026-06-14T23:00:00Z', // G26 Côte d\'Ivoire - Équateur         (15 juin 01h)
  '2026-06-20T20:00:00Z', // G27 Allemagne - Côte d\'Ivoire        (20 juin 22h)
  '2026-06-21T00:00:00Z', // G28 Curaçao - Équateur                (21 juin 02h)
  '2026-06-25T20:00:00Z', // G29 Allemagne - Équateur              (25 juin 22h)
  '2026-06-25T20:00:00Z', // G30 Curaçao - Côte d\'Ivoire          (25 juin 22h)
  '2026-06-14T20:00:00Z', // G31 Pays-Bas - Japon                  (14 juin 22h)
  '2026-06-15T02:00:00Z', // G32 Suède - Tunisie                   (15 juin 04h)
  '2026-06-20T17:00:00Z', // G33 Pays-Bas - Suède                  (20 juin 19h)
  '2026-06-21T04:00:00Z', // G34 Japon - Tunisie                   (21 juin 06h)
  '2026-06-25T23:00:00Z', // G35 Pays-Bas - Tunisie                (26 juin 01h)
  '2026-06-25T23:00:00Z', // G36 Japon - Suède                     (26 juin 01h)
  '2026-06-15T19:00:00Z', // G37 Belgique - Égypte                 (15 juin 21h)
  '2026-06-16T01:00:00Z', // G38 Iran - Nouvelle-Zélande           (16 juin 03h)
  '2026-06-21T19:00:00Z', // G39 Belgique - Iran                   (21 juin 21h)
  '2026-06-22T01:00:00Z', // G40 Égypte - Nouvelle-Zélande         (22 juin 03h)
  '2026-06-27T03:00:00Z', // G41 Belgique - Nouvelle-Zélande       (27 juin 05h)
  '2026-06-27T03:00:00Z', // G42 Égypte - Iran                     (27 juin 05h)
  '2026-06-15T16:00:00Z', // G43 Espagne - Cap-Vert                (15 juin 18h)
  '2026-06-15T22:00:00Z', // G44 Arabie saoudite - Uruguay         (16 juin 00h)
  '2026-06-21T16:00:00Z', // G45 Espagne - Arabie saoudite         (21 juin 18h)
  '2026-06-21T22:00:00Z', // G46 Cap-Vert - Uruguay                (22 juin 00h)
  '2026-06-27T00:00:00Z', // G47 Espagne - Uruguay                 (27 juin 02h)
  '2026-06-27T00:00:00Z', // G48 Cap-Vert - Arabie saoudite        (27 juin 02h)
  '2026-06-16T19:00:00Z', // G49 France - Sénégal                  (16 juin 21h)
  '2026-06-16T22:00:00Z', // G50 Irak - Norvège                    (17 juin 00h)
  '2026-06-22T21:00:00Z', // G51 France - Irak                     (22 juin 23h)
  '2026-06-23T00:00:00Z', // G52 Sénégal - Norvège                 (23 juin 02h)
  '2026-06-26T19:00:00Z', // G53 France - Norvège                  (26 juin 21h)
  '2026-06-26T19:00:00Z', // G54 Sénégal - Irak                    (26 juin 21h)
  '2026-06-17T01:00:00Z', // G55 Argentine - Algérie               (17 juin 03h)
  '2026-06-17T04:00:00Z', // G56 Autriche - Jordanie               (17 juin 06h)
  '2026-06-22T17:00:00Z', // G57 Argentine - Autriche              (22 juin 19h)
  '2026-06-23T03:00:00Z', // G58 Algérie - Jordanie                (23 juin 05h)
  '2026-06-28T02:00:00Z', // G59 Argentine - Jordanie              (28 juin 04h)
  '2026-06-28T02:00:00Z', // G60 Algérie - Autriche                (28 juin 04h)
  '2026-06-17T17:00:00Z', // G61 Portugal - RD Congo               (17 juin 19h)
  '2026-06-18T02:00:00Z', // G62 Ouzbékistan - Colombie            (18 juin 04h)
  '2026-06-23T17:00:00Z', // G63 Portugal - Ouzbékistan            (23 juin 19h)
  '2026-06-24T02:00:00Z', // G64 RD Congo - Colombie               (24 juin 04h)
  '2026-06-27T23:30:00Z', // G65 Portugal - Colombie               (28 juin 01h30)
  '2026-06-27T23:30:00Z', // G66 RD Congo - Ouzbékistan            (28 juin 01h30)
  '2026-06-17T20:00:00Z', // G67 Angleterre - Croatie              (17 juin 22h)
  '2026-06-17T23:00:00Z', // G68 Ghana - Panama                    (18 juin 01h)
  '2026-06-23T20:00:00Z', // G69 Angleterre - Ghana                (23 juin 22h)
  '2026-06-23T23:00:00Z', // G70 Croatie - Panama                  (24 juin 01h)
  '2026-06-27T21:00:00Z', // G71 Angleterre - Panama               (27 juin 23h)
  '2026-06-27T21:00:00Z', // G72 Croatie - Ghana                   (27 juin 23h)
]

let globalMatchCounter = 1

export const GROUP_MATCHES = []

Object.entries(GROUPS).forEach(([groupKey, groupData]) => {
  const teams = groupData.teams
  MATCHDAY_PAIRINGS.forEach((pairing, mdIdx) => {
    const matchday = mdIdx + 1
    GROUP_MATCHES.push({
      id: `G${globalMatchCounter++}`,
      group: groupKey,
      matchday,
      home: teams[pairing[0]],
      away: teams[pairing[1]],
      phase: 'Groupes',
      kickoff: GROUP_MATCH_KICKOFFS[GROUP_MATCHES.length],
    })
    GROUP_MATCHES.push({
      id: `G${globalMatchCounter++}`,
      group: groupKey,
      matchday,
      home: teams[pairing[2]],
      away: teams[pairing[3]],
      phase: 'Groupes',
      kickoff: GROUP_MATCH_KICKOFFS[GROUP_MATCHES.length],
    })
  })
})

export const KNOCKOUT_MATCHES = [
  // 16e de finale — kickoffs in UTC (Paris = UTC+2 in summer)
  { id: 'H1',  phase: '16e de finale', label: 'H1',  home: 'Afrique du Sud',     away: 'Canada',             kickoff: '2026-06-28T18:00:00Z' },
  { id: 'H2',  phase: '16e de finale', label: 'H2',  home: 'Brésil',             away: 'Japon',              kickoff: '2026-06-29T18:00:00Z' },
  { id: 'H3',  phase: '16e de finale', label: 'H3',  home: 'Allemagne',          away: 'Paraguay',           kickoff: '2026-06-29T20:00:00Z' },
  { id: 'H4',  phase: '16e de finale', label: 'H4',  home: 'Pays-Bas',           away: 'Maroc',              kickoff: '2026-06-30T13:00:00Z' },
  { id: 'H5',  phase: '16e de finale', label: 'H5',  home: "Côte d'Ivoire",      away: 'Norvège',            kickoff: '2026-06-30T17:00:00Z' },
  { id: 'H6',  phase: '16e de finale', label: 'H6',  home: 'France',             away: 'Suède',              kickoff: '2026-06-30T21:00:00Z' },
  { id: 'H7',  phase: '16e de finale', label: 'H7',  home: 'Mexique',            away: 'Équateur',           kickoff: '2026-07-01T01:00:00Z' },
  { id: 'H8',  phase: '16e de finale', label: 'H8',  home: 'Angleterre',         away: 'RD Congo',           kickoff: '2026-07-01T16:00:00Z' },
  { id: 'H9',  phase: '16e de finale', label: 'H9',  home: 'Belgique',           away: 'Sénégal',            kickoff: '2026-07-01T20:00:00Z' },
  { id: 'H10', phase: '16e de finale', label: 'H10', home: 'États-Unis',         away: 'Bosnie-Herzégovine', kickoff: '2026-07-02T00:00:00Z' },
  { id: 'H11', phase: '16e de finale', label: 'H11', home: 'Espagne',            away: 'Autriche',           kickoff: '2026-07-02T19:00:00Z' },
  { id: 'H12', phase: '16e de finale', label: 'H12', home: 'Portugal',           away: 'Croatie',            kickoff: '2026-07-02T23:00:00Z' },
  { id: 'H13', phase: '16e de finale', label: 'H13', home: 'Suisse',             away: 'Algérie',            kickoff: '2026-07-03T03:00:00Z' },
  { id: 'H14', phase: '16e de finale', label: 'H14', home: 'Australie',          away: 'Égypte',             kickoff: '2026-07-03T18:00:00Z' },
  { id: 'H15', phase: '16e de finale', label: 'H15', home: 'Argentine',          away: 'Cap-Vert',           kickoff: '2026-07-03T22:00:00Z' },
  { id: 'H16', phase: '16e de finale', label: 'H16', home: 'Colombie',           away: 'Ghana',              kickoff: '2026-07-04T01:30:00Z' },
  // Huitièmes de finale
  { id: 'Q1',  phase: 'Huitièmes de finale', label: 'Q1',  home: 'Canada',      away: 'Maroc',      kickoff: '2026-07-04T19:00:00Z' },
  { id: 'Q2',  phase: 'Huitièmes de finale', label: 'Q2',  home: 'Paraguay',    away: 'France',     kickoff: '2026-07-04T23:00:00Z' },
  { id: 'Q3',  phase: 'Huitièmes de finale', label: 'Q3',  home: 'Brésil',      away: 'Norvège',    kickoff: '2026-07-05T19:00:00Z' },
  { id: 'Q4',  phase: 'Huitièmes de finale', label: 'Q4',  home: 'Mexique',     away: 'Angleterre', kickoff: '2026-07-06T16:00:00Z' },
  { id: 'Q5',  phase: 'Huitièmes de finale', label: 'Q5',  home: 'Portugal',    away: 'Espagne',    kickoff: '2026-07-06T20:00:00Z' },
  { id: 'Q6',  phase: 'Huitièmes de finale', label: 'Q6',  home: 'États-Unis',  away: 'Belgique',   kickoff: '2026-07-07T13:00:00Z' },
  { id: 'Q7',  phase: 'Huitièmes de finale', label: 'Q7',  home: 'Argentine',   away: 'Égypte',     kickoff: '2026-07-07T16:00:00Z' },
  { id: 'Q8',  phase: 'Huitièmes de finale', label: 'Q8',  home: 'Suisse',      away: 'Colombie',   kickoff: '2026-07-07T20:00:00Z' },
  // Quarts de finale
  { id: 'S1',  phase: 'Quarts de finale',    label: 'S1',  home: 'France',    away: 'Maroc',      kickoff: '2026-07-09T20:00:00Z' },
  { id: 'S2',  phase: 'Quarts de finale',    label: 'S2',  home: 'Espagne',   away: 'Belgique',   kickoff: '2026-07-10T19:00:00Z' },
  { id: 'S3',  phase: 'Quarts de finale',    label: 'S3',  home: 'Norvège',   away: 'Angleterre', kickoff: '2026-07-11T21:00:00Z' },
  { id: 'S4',  phase: 'Quarts de finale',    label: 'S4',  home: 'Argentine', away: 'Suisse',     kickoff: '2026-07-12T01:00:00Z' },
  // Demi-finales
  { id: 'D1',  phase: 'Demi-finales',        label: 'D1',  home: 'France',      away: 'Espagne',   kickoff: '2026-07-14T19:00:00Z' },
  { id: 'D2',  phase: 'Demi-finales',        label: 'D2',  home: 'Angleterre',  away: 'Argentine', kickoff: '2026-07-15T19:00:00Z' },
  { id: 'P1',  phase: 'Petite finale',       label: 'P1',  home: 'TBD', away: 'TBD' },
  { id: 'F1',  phase: 'Finale',              label: 'F1',  home: 'TBD', away: 'TBD' },
]

export const ALL_MATCHES = [...GROUP_MATCHES, ...KNOCKOUT_MATCHES]

export const SPECIAL_BETS = [
  { id: 'meilleur_buteur',  label: "Soulier d'Or (Meilleur buteur)" },
  { id: 'meilleur_gardien', label: "Gant d'Or (Meilleur gardien)" },
  { id: 'meilleur_passeur', label: 'Meilleur passeur' },
  { id: 'meilleur_joueur',  label: "Ballon d'Or (Meilleur joueur)" },
]
