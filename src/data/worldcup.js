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
    })
    GROUP_MATCHES.push({
      id: `G${globalMatchCounter++}`,
      group: groupKey,
      matchday,
      home: teams[pairing[2]],
      away: teams[pairing[3]],
      phase: 'Groupes',
    })
  })
})

export const KNOCKOUT_MATCHES = [
  { id: 'H1',  phase: 'Huitièmes de finale', label: 'H1',  home: 'TBD', away: 'TBD' },
  { id: 'H2',  phase: 'Huitièmes de finale', label: 'H2',  home: 'TBD', away: 'TBD' },
  { id: 'H3',  phase: 'Huitièmes de finale', label: 'H3',  home: 'TBD', away: 'TBD' },
  { id: 'H4',  phase: 'Huitièmes de finale', label: 'H4',  home: 'TBD', away: 'TBD' },
  { id: 'H5',  phase: 'Huitièmes de finale', label: 'H5',  home: 'TBD', away: 'TBD' },
  { id: 'H6',  phase: 'Huitièmes de finale', label: 'H6',  home: 'TBD', away: 'TBD' },
  { id: 'H7',  phase: 'Huitièmes de finale', label: 'H7',  home: 'TBD', away: 'TBD' },
  { id: 'H8',  phase: 'Huitièmes de finale', label: 'H8',  home: 'TBD', away: 'TBD' },
  { id: 'H9',  phase: 'Huitièmes de finale', label: 'H9',  home: 'TBD', away: 'TBD' },
  { id: 'H10', phase: 'Huitièmes de finale', label: 'H10', home: 'TBD', away: 'TBD' },
  { id: 'H11', phase: 'Huitièmes de finale', label: 'H11', home: 'TBD', away: 'TBD' },
  { id: 'H12', phase: 'Huitièmes de finale', label: 'H12', home: 'TBD', away: 'TBD' },
  { id: 'H13', phase: 'Huitièmes de finale', label: 'H13', home: 'TBD', away: 'TBD' },
  { id: 'H14', phase: 'Huitièmes de finale', label: 'H14', home: 'TBD', away: 'TBD' },
  { id: 'H15', phase: 'Huitièmes de finale', label: 'H15', home: 'TBD', away: 'TBD' },
  { id: 'H16', phase: 'Huitièmes de finale', label: 'H16', home: 'TBD', away: 'TBD' },
  { id: 'Q1',  phase: 'Quarts de finale',    label: 'Q1',  home: 'TBD', away: 'TBD' },
  { id: 'Q2',  phase: 'Quarts de finale',    label: 'Q2',  home: 'TBD', away: 'TBD' },
  { id: 'Q3',  phase: 'Quarts de finale',    label: 'Q3',  home: 'TBD', away: 'TBD' },
  { id: 'Q4',  phase: 'Quarts de finale',    label: 'Q4',  home: 'TBD', away: 'TBD' },
  { id: 'Q5',  phase: 'Quarts de finale',    label: 'Q5',  home: 'TBD', away: 'TBD' },
  { id: 'Q6',  phase: 'Quarts de finale',    label: 'Q6',  home: 'TBD', away: 'TBD' },
  { id: 'Q7',  phase: 'Quarts de finale',    label: 'Q7',  home: 'TBD', away: 'TBD' },
  { id: 'Q8',  phase: 'Quarts de finale',    label: 'Q8',  home: 'TBD', away: 'TBD' },
  { id: 'S1',  phase: 'Demi-finales',        label: 'S1',  home: 'TBD', away: 'TBD' },
  { id: 'S2',  phase: 'Demi-finales',        label: 'S2',  home: 'TBD', away: 'TBD' },
  { id: 'S3',  phase: 'Demi-finales',        label: 'S3',  home: 'TBD', away: 'TBD' },
  { id: 'S4',  phase: 'Demi-finales',        label: 'S4',  home: 'TBD', away: 'TBD' },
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
