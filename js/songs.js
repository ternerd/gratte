// Bibliothèque intégrée : grilles complètes relevées sur de vraies partitions d'accords (sources dans chaque morceau). Pas de paroles.
// beats = temps par mesure, sub = subdivisions par temps (2 = croches, 3 = ternaire 6/8).
// pattern = rythme de grattage sur une mesure : D bas, U haut, B note de basse, - silence.
// Une mesure « C F » = deux accords, une moitié de mesure chacun.

export const CATEGORIES = [
  { id: 'mx', label: 'Mexicain & Latino', emoji: '🇲🇽' },
  { id: 'tt', label: 'TikTok & viral', emoji: '📱' },
  { id: 'an', label: 'Anime & manga', emoji: '🎌' },
  { id: 'me', label: 'Mes morceaux', emoji: '⭐' },
];

export const PATTERNS = {
  pop:     { label: 'Pop (le plus courant)', beats: 4, sub: 2, pattern: 'D-DU-UDU' },
  simple:  { label: 'Débutant : 4 coups', beats: 4, sub: 2, pattern: 'D-D-D-D-' },
  ballade: { label: 'Ballade douce', beats: 4, sub: 2, pattern: 'D---D-DU' },
  rapide:  { label: 'Rapide / festif', beats: 4, sub: 2, pattern: 'D-DUDUDU' },
  reggaeton: { label: 'Reggaeton (3-3-2)', beats: 4, sub: 2, pattern: 'D--D--D-' },
  bolero:  { label: 'Boléro', beats: 4, sub: 2, pattern: 'B-DUD-DU' },
  ranchera:{ label: 'Ranchera / valse (3 temps)', beats: 3, sub: 2, pattern: 'B-D-D-' },
  sixhuit: { label: 'Ternaire 6/8 (corrido, ballade)', beats: 2, sub: 3, pattern: 'D-UD-U' },
};

export const SONGS = [
 {
  "id": "ella-baila-sola",
  "cat": "mx",
  "title": "Ella Baila Sola",
  "artist": "Eslabon Armado & Peso Pluma",
  "level": 2,
  "bpm": 99,
  "capo": 1,
  "beats": 2,
  "sub": 3,
  "pattern": "B-DUDU",
  "tip": "Capo case 1. Rythme ternaire de corrido : pouce sur la basse puis grattage. Commence à 70 %.",
  "source": "https://tabs.ultimate-guitar.com/tab/eslabon-armado/ella-baila-sola-chords-4735628",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Em",
     "Em",
     "B7",
     "B7",
     "Em",
     "Em",
     "D",
     "Db"
    ]
   },
   {
    "name": "Intro",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D"
    ],
    "repeat": 3
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D",
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "Em",
     "D",
     "D"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "Em",
     "D",
     "D"
    ],
    "repeat": 2
   },
   {
    "name": "Outro",
    "bars": [
     "C",
     "C",
     "D",
     "D",
     "B7",
     "B7",
     "Em",
     "D"
    ],
    "repeat": 3
   },
   {
    "name": "Final",
    "bars": [
     "C",
     "C",
     "D",
     "Dsus2",
     "D",
     "Db",
     "C",
     "B7",
     "Em"
    ]
   }
  ]
 },
 {
  "id": "lady-gaga",
  "cat": "mx",
  "title": "Lady Gaga",
  "artist": "Peso Pluma, Junior H, Gabito Ballesteros",
  "level": 1,
  "bpm": 93,
  "capo": 1,
  "beats": 2,
  "sub": 3,
  "pattern": "B-DUDU",
  "tip": "Une seule boucle (Em D C Am) pendant tout le morceau. Capo 1 pour sonner comme le disque.",
  "source": "https://tabs.ultimate-guitar.com/tab/peso-pluma/lady-gaga-chords-4950832",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 4
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 8
   },
   {
    "name": "Pont",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 4
   },
   {
    "name": "Couplet 3",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 4
   },
   {
    "name": "Couplet 4",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 4
   },
   {
    "name": "Final",
    "bars": [
     "Em",
     "D",
     "C",
     "Am"
    ],
    "repeat": 2
   }
  ]
 },
 {
  "id": "beretta-el-de-las-rs",
  "cat": "mx",
  "title": "Beretta (De Los Cerros La Escuela)",
  "artist": "El De Las R's",
  "level": 2,
  "bpm": 124,
  "capo": 0,
  "beats": 2,
  "sub": 3,
  "pattern": "B-DUDU",
  "tip": "Version d’El De Las R’s, en Do mineur comme le disque. Le Fm, le Cm et le Gm sont des barrés. Au refrain, le C+ et le F#dim sont des accords « de passage » très courts qui donnent la couleur corrido : touche-les pour voir les doigts.",
  "source": "https://tabs.ultimate-guitar.com/tab/es-de-las-rs/beretta-chords-6517814",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Fm",
     "G",
     "Cm",
     "Cm",
     "Fm",
     "G",
     "G",
     "Cm"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Fm",
     "Fm",
     "G",
     "Cm"
    ],
    "repeat": 4
   },
   {
    "name": "Refrain",
    "bars": [
     "Cm",
     "C+",
     "Fm",
     "F#dim",
     "G7",
     "G7",
     "Cm",
     "Cm"
    ],
    "repeat": 2
   },
   {
    "name": "Solo",
    "bars": [
     "Cm",
     "Fm",
     "G",
     "Cm",
     "Gm",
     "Cm",
     "Fm",
     "G"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Fm",
     "Fm",
     "G",
     "Cm"
    ],
    "repeat": 4
   },
   {
    "name": "Refrain",
    "bars": [
     "Cm",
     "C+",
     "Fm",
     "F#dim",
     "G7",
     "G7",
     "Cm",
     "Cm"
    ],
    "repeat": 2
   },
   {
    "name": "Final",
    "bars": [
     "Fm",
     "G",
     "Cm",
     "Cm"
    ]
   }
  ]
 },
 {
  "id": "tu-falta-de-querer",
  "cat": "mx",
  "title": "Tu Falta de Querer",
  "artist": "Mon Laferte",
  "level": 2,
  "bpm": 86,
  "capo": 1,
  "beats": 2,
  "sub": 3,
  "pattern": "DDDDDD",
  "tip": "Capo case 1. Rythme ternaire lent, tous les coups vers le bas.",
  "source": "https://tabs.ultimate-guitar.com/tab/mon-laferte/tu-falta-de-querer-chords-1827085",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "E",
     "E",
     "A",
     "A",
     "E",
     "E"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "A",
     "A",
     "A",
     "A",
     "F#",
     "F#",
     "F#",
     "F#",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "Bm",
     "E",
     "A",
     "A",
     "A",
     "A",
     "F#",
     "F#",
     "F#",
     "F#",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "Bm",
     "E"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "E",
     "E",
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "E",
     "A"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "A",
     "A",
     "A",
     "A",
     "F#",
     "F#",
     "F#",
     "F#",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "Bm",
     "E",
     "A",
     "A",
     "A",
     "A",
     "F#",
     "F#",
     "F#",
     "F#",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "Bm",
     "E"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "E",
     "E",
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "E",
     "A"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "A",
     "A",
     "A",
     "A",
     "F#",
     "F#",
     "F#",
     "F#",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "Bm",
     "E"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "D",
     "D",
     "Dm",
     "Dm",
     "E",
     "E",
     "A",
     "A",
     "C#7",
     "C#7",
     "D",
     "D",
     "E",
     "A"
    ]
   }
  ]
 },
 {
  "id": "despacito",
  "cat": "mx",
  "title": "Despacito",
  "artist": "Luis Fonsi ft. Daddy Yankee",
  "level": 1,
  "bpm": 89,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DDDDDD",
  "tip": "Bm G D A pendant toute la chanson. Le Bm est un barré.",
  "source": "https://tabs.ultimate-guitar.com/tab/luis-fonsi/despacito-chords-1932541",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Post-refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Post-refrain",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Bm",
     "G",
     "D",
     "A",
     "Bm",
     "G",
     "D",
     "A"
    ]
   },
   {
    "name": "Final",
    "bars": [
     "Bm"
    ]
   }
  ]
 },
 {
  "id": "la-bamba",
  "cat": "mx",
  "title": "La Bamba",
  "artist": "Ritchie Valens",
  "level": 1,
  "bpm": 150,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "C F G F en boucle, rapide. Deux accords par mesure.",
  "source": "https://tabs.ultimate-guitar.com/tab/ritchie-valens/la-bamba-chords-1048599",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G"
    ]
   },
   {
    "name": "Couplet 3",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "C F",
     "G F"
    ],
    "repeat": 8
   },
   {
    "name": "Couplet 4",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C F",
     "G F",
     "C F",
     "G F",
     "C F",
     "G F"
    ]
   },
   {
    "name": "Final",
    "bars": [
     "C"
    ]
   }
  ]
 },
 {
  "id": "el-rey",
  "cat": "mx",
  "title": "El Rey",
  "artist": "José Alfredo Jiménez",
  "level": 1,
  "bpm": 183,
  "capo": 0,
  "beats": 3,
  "sub": 2,
  "pattern": "B-D-D-",
  "tip": "Ranchera à 3 temps : BOUM-tchac-tchac. Seulement A, E7, D et A7.",
  "source": "https://acordes.lacuerda.net/jose_alfredo/el_rey.shtml",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 1",
    "bars": [
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A",
     "A",
     "A7"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A",
     "A",
     "A"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 2",
    "bars": [
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "A",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A",
     "A",
     "A7"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "E7",
     "A",
     "A",
     "A",
     "A"
    ]
   },
   {
    "name": "Final",
    "bars": [
     "E7",
     "A"
    ]
   }
  ]
 },
 {
  "id": "amor-eterno",
  "cat": "mx",
  "title": "Amor Eterno",
  "artist": "Rocío Dúrcal (Juan Gabriel)",
  "level": 2,
  "bpm": 89,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "B-DUB-DU",
  "tip": "Boléro ranchero. Le A/C# est un La avec le majeur sur la 5e corde, case 4.",
  "source": "https://tabs.ultimate-guitar.com/tab/1623986",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "Em",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C",
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "Em",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C",
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "G7",
     "C",
     "C",
     "A/C#",
     "Dm",
     "Dm7 F",
     "G7",
     "C",
     "C",
     "C",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "G7",
     "C",
     "C",
     "A/C#",
     "Dm",
     "Dm7",
     "F",
     "G7",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 3",
    "bars": [
     "C",
     "Em",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C",
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 4",
    "bars": [
     "C",
     "Em",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C",
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "G7",
     "C",
     "C",
     "A/C#",
     "Dm",
     "Dm7 F",
     "G7",
     "C",
     "C",
     "C",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "G7",
     "C",
     "C",
     "A/C#",
     "Dm",
     "Dm7",
     "F",
     "G7",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "C",
     "A/C#",
     "Dm",
     "G7",
     "Dm",
     "G7",
     "C",
     "C"
    ]
   }
  ]
 },
 {
  "id": "si-nos-dejan",
  "cat": "mx",
  "title": "Si Nos Dejan",
  "artist": "José Alfredo Jiménez",
  "level": 3,
  "bpm": 109,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "B-DUB-DU",
  "tip": "Boléro ranchero. Beaucoup de changements Am D7 : entraîne ce passage au ralenti.",
  "source": "https://tabs.ultimate-guitar.com/tab/2458632",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "G Em",
     "Am D7",
     "G Em",
     "Am D7"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "G",
     "E7",
     "Am D7",
     "Am D7",
     "Am",
     "Am",
     "D7",
     "G",
     "G",
     "G",
     "Am D7",
     "Am D7",
     "Am",
     "Am",
     "D7",
     "G Em",
     "Am D7"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "E7",
     "Am D7",
     "Am D7",
     "Am",
     "Am",
     "B7 Em",
     "Dm G",
     "C",
     "C",
     "C",
     "C",
     "Bm",
     "E7",
     "Am",
     "Am",
     "D7",
     "Am D7",
     "G",
     "G7",
     "C",
     "C",
     "Am D7",
     "G Em",
     "Am D7"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "G Em",
     "Am D7",
     "G Em",
     "Am D7"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "E7",
     "Am D7",
     "Am D7",
     "Am",
     "Am",
     "B7 Em",
     "Dm G",
     "C",
     "C",
     "C",
     "C",
     "Bm",
     "E7",
     "Am",
     "Am",
     "D7",
     "Am D7",
     "G",
     "G7",
     "C",
     "C",
     "Am D7",
     "G Em",
     "Am D7"
    ]
   },
   {
    "name": "Final",
    "bars": [
     "G Em",
     "Am D7",
     "G Em",
     "Am D7",
     "G"
    ]
   }
  ]
 },
 {
  "id": "besame-mucho",
  "cat": "mx",
  "title": "Bésame Mucho",
  "artist": "Trío Los Panchos (Consuelo Velázquez)",
  "level": 2,
  "bpm": 126,
  "capo": 4,
  "beats": 4,
  "sub": 2,
  "pattern": "B-DUD-DU",
  "tip": "Capo case 4. Boléro : une basse puis des coups légers.",
  "source": "https://acordes.lacuerda.net/panchos/besame_mucho.shtml",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Gm",
     "Dm",
     "Gm",
     "Dm",
     "Gm",
     "Dm",
     "G7",
     "C",
     "Gm",
     "Dm",
     "A7",
     "Dm"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Dm",
     "Dm",
     "Gm",
     "Gm",
     "A",
     "A",
     "A7",
     "Dm",
     "Dm",
     "Dm",
     "Gm",
     "Gm",
     "Dm",
     "E",
     "A7",
     "A7",
     "A7",
     "A7",
     "A7 Dm",
     "Dm"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Gm",
     "Gm",
     "Dm",
     "Dm",
     "A7",
     "A7",
     "Dm",
     "Dm",
     "Gm",
     "Gm",
     "Dm",
     "Dm",
     "E",
     "E",
     "A7",
     "A7"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Dm",
     "Dm",
     "Gm",
     "Gm",
     "A",
     "A",
     "A7",
     "Dm",
     "Dm",
     "Dm",
     "Gm",
     "Gm",
     "Dm",
     "E",
     "A7",
     "Dm"
    ]
   },
   {
    "name": "Final",
    "bars": [
     "Gm",
     "Dm",
     "Gm",
     "Dm",
     "Gm",
     "Dm",
     "G7",
     "C",
     "Gm",
     "Dm",
     "A7",
     "Dm"
    ]
   }
  ]
 },
 {
  "id": "cielito-lindo",
  "cat": "mx",
  "title": "Cielito Lindo",
  "artist": "Mariachi Vargas de Tecalitlán (traditional, Quirino Mendoza)",
  "level": 2,
  "bpm": 186,
  "capo": 0,
  "beats": 3,
  "sub": 2,
  "pattern": "B-D-D-",
  "tip": "Valse mariachi à 3 temps, en Do.",
  "source": "https://acordes.lacuerda.net/mariachi_vargas_de_tecalitlan/cielito_lindo.shtml",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C",
     "F",
     "A7",
     "Dm",
     "G",
     "C",
     "A7",
     "Dm",
     "G",
     "C",
     "G7",
     "C"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "G7",
     "C",
     "C",
     "G7",
     "C",
     "G",
     "G",
     "F",
     "F",
     "G",
     "G",
     "C",
     "C",
     "C",
     "C"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "C",
     "F",
     "A7",
     "Dm",
     "G",
     "C",
     "C",
     "A7",
     "A7",
     "Dm",
     "Dm",
     "G7",
     "G7",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "G7",
     "C",
     "C",
     "G7",
     "C",
     "G",
     "G",
     "F",
     "F",
     "G",
     "G",
     "C",
     "C",
     "C",
     "C"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "C",
     "F",
     "A7",
     "Dm",
     "G",
     "C",
     "C",
     "A7",
     "A7",
     "Dm",
     "Dm",
     "G7",
     "G7",
     "C",
     "C"
    ]
   }
  ]
 },
 {
  "id": "la-llorona",
  "cat": "mx",
  "title": "La Llorona",
  "artist": "Ángela Aguilar (traditional; Chavela Vargas style)",
  "level": 2,
  "bpm": 123,
  "capo": 0,
  "beats": 3,
  "sub": 2,
  "pattern": "B-D-D-",
  "tip": "Valse lente en La mineur, 3 temps.",
  "source": "https://tabs.ultimate-guitar.com/tab/2639025",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Couplet 1",
    "bars": [
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Am",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "E",
     "E",
     "Am",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Am",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "E",
     "E",
     "Am",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E"
    ]
   },
   {
    "name": "Couplet 3",
    "bars": [
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "Dm",
     "Dm",
     "Am",
     "Am",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E",
     "Am",
     "Am",
     "G",
     "G",
     "F",
     "F",
     "E",
     "E"
    ]
   }
  ]
 },
 {
  "id": "arles-romance",
  "cat": "tt",
  "title": "Arles Romance",
  "artist": "LucasGitanoFamily",
  "level": 2,
  "bpm": 80,
  "capo": 0,
  "beats": 4,
  "sub": 4,
  "pattern": "DUDUD--UDUDUD--U",
  "tip": "Rumba gitane (flamenco), d’après la partition officielle. Rythme en doubles croches : 4 coups rapides, puis 2 coups (temps 2), 4 coups, 2 coups (temps 4). Em9 = Mi mineur à 4 doigts : touche-le pour voir les doigts. Commence à 60 %.",
  "source": "https://tabs.ultimate-guitar.com/tab/lucasgitanofamily/arles-romance-chords-5503632",
  "notes": "Partition officielle (page 1 : tempo 80, sans capo, intro, Em9, Am7, rythme) + grille complète d’Ultimate Guitar, qui donne les mêmes accords dans le même ordre. J’ai gardé les noms de la partition officielle (Em9, D7, G). La partition joue quelques variantes en plus (C/A, B7b9, Cmaj7/A) que l’app simplifie en C, B7…",
  "sections": [
   {
    "name": "Intro (arpège)",
    "bars": [
     "Em9",
     "Em9"
    ]
   },
   {
    "name": "Thème",
    "bars": [
     "Em9",
     "Am7",
     "D7",
     "G",
     "B7"
    ]
   },
   {
    "name": "Thème (reprise)",
    "bars": [
     "Em9",
     "Am7",
     "D7",
     "G"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "G",
     "C",
     "Am7",
     "B7"
    ]
   },
   {
    "name": "Thème",
    "bars": [
     "Em9",
     "Am7",
     "D7",
     "G",
     "B7"
    ]
   },
   {
    "name": "Fin",
    "bars": [
     "Em9",
     "Am7",
     "D7"
    ]
   }
  ]
 },
 {
  "id": "someone-you-loved",
  "cat": "tt",
  "title": "Someone You Loved",
  "artist": "Lewis Capaldi",
  "level": 2,
  "bpm": 110,
  "capo": 1,
  "beats": 4,
  "sub": 2,
  "pattern": "DUDUDUDU",
  "tip": "Capo case 1. C G Am F, un accord par mesure, presque toute la chanson.",
  "source": "https://tabs.ultimate-guitar.com/tab/lewis-capaldi/someone-you-loved-chords-2512737",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Dm",
     "Am",
     "G",
     "G",
     "Dm7",
     "Am7",
     "G",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C",
     "G",
     "Am",
     "F"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "C",
     "G",
     "Am",
     "F",
     "C"
    ]
   }
  ]
 },
 {
  "id": "riptide",
  "cat": "tt",
  "title": "Riptide",
  "artist": "Vance Joy",
  "level": 1,
  "bpm": 102,
  "capo": 1,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 1. Am et G partagent une mesure, puis C une mesure entière.",
  "source": "https://tabs.ultimate-guitar.com/tab/vance-joy/riptide-chords-1237247",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C",
     "C"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Am",
     "G",
     "C",
     "Fmaj7",
     "Am",
     "G",
     "C",
     "Fmaj7",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C",
     "Am G",
     "C"
    ]
   }
  ]
 },
 {
  "id": "perfect",
  "cat": "tt",
  "title": "Perfect",
  "artist": "Ed Sheeran",
  "level": 2,
  "bpm": 63,
  "capo": 1,
  "beats": 2,
  "sub": 3,
  "pattern": "DDDDDD",
  "tip": "Capo case 1. Ternaire lent : 6 coups vers le bas par mesure.",
  "source": "https://tabs.ultimate-guitar.com/tab/ed-sheeran/perfect-chords-1956589",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "G",
     "G",
     "G",
     "G"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D",
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "G",
     "D",
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "G D/F#",
     "Em D",
     "C",
     "D"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D",
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "G",
     "D",
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "C",
     "D",
     "D"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D",
     "Em",
     "C",
     "G",
     "D"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "G/B",
     "C",
     "Dsus4",
     "D",
     "G D/F#",
     "Em D",
     "C",
     "D",
     "G",
     "G",
     "G",
     "G"
    ]
   }
  ]
 },
 {
  "id": "another-love",
  "cat": "tt",
  "title": "Another Love",
  "artist": "Tom Odell",
  "level": 2,
  "bpm": 123,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Sans capo. Em Am | Em | Bm | C : la boucle de base.",
  "source": "https://tabs.ultimate-guitar.com/tab/tom-odell/another-love-chords-1198980",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Em",
     "G C",
     "Em",
     "Bm",
     "C",
     "Em Am",
     "Em",
     "Bm",
     "C",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em Am",
     "Em",
     "Bm",
     "C",
     "Em Am",
     "Em",
     "Bm",
     "C",
     "C",
     "C",
     "Em Am",
     "Em",
     "Bm",
     "C",
     "Em Am",
     "Em",
     "Bm",
     "C",
     "C",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "Em"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "G C",
     "Em",
     "Bm",
     "C D",
     "Em Am",
     "Em",
     "Bm",
     "C",
     "C",
     "C"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em Am",
     "Em",
     "Bm",
     "C D",
     "Em Am",
     "Em",
     "Bm",
     "C D",
     "Em Am",
     "Em",
     "Bm",
     "C D",
     "Em Am",
     "Em",
     "Bm",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C D"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Em Am",
     "Em",
     "Bm",
     "C D",
     "Em Am",
     "Em",
     "Bm",
     "C D"
    ]
   },
   {
    "name": "Couplet 3",
    "bars": [
     "Em Am",
     "Em",
     "Bm",
     "C",
     "Em Am",
     "Em",
     "Bm",
     "C"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm",
     "C",
     "G",
     "Em",
     "Bm"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Bm",
     "Bm",
     "Bm",
     "Bm"
    ]
   }
  ]
 },
 {
  "id": "die-with-a-smile",
  "cat": "tt",
  "title": "Die With A Smile",
  "artist": "Lady Gaga & Bruno Mars",
  "level": 3,
  "bpm": 53,
  "capo": 0,
  "beats": 2,
  "sub": 3,
  "pattern": "D-DUDU",
  "tip": "Sans capo, accords jazzy (maj7, m7). Valse lente en 6/8.",
  "source": "https://tabs.ultimate-guitar.com/tab/lady-gaga/die-with-a-smile-chords-5389398",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7",
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7",
     "Dmaj7",
     "Dmaj7"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Amaj7",
     "Amaj7",
     "C#m7",
     "C#m7",
     "F#sus4",
     "F#"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "A E/G#",
     "F#m C#m7",
     "Bm7",
     "E9sus4",
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7",
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7",
     "Dmaj7",
     "Dmaj7"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Amaj7",
     "Amaj7",
     "C#m7",
     "C#m7",
     "F#sus4",
     "F#"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "A E/G#",
     "F#m C#m7",
     "Bm7",
     "E9sus4",
     "Bm",
     "Bm/E"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "Bm9",
     "E13",
     "C#m7",
     "F#m",
     "Bm9",
     "E13",
     "C#m7",
     "F#m"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "C#m7",
     "F#m",
     "Bm7",
     "Bm7/E",
     "A E/G#",
     "F#m C#m7",
     "Bm7",
     "C#7",
     "F#m",
     "B7",
     "Bm7",
     "E9sus4",
     "Amaj7",
     "Amaj7",
     "Dmaj7",
     "Dmaj7"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Amaj7",
     "Amaj7",
     "Amaj7",
     "Amaj7"
    ]
   }
  ]
 },
 {
  "id": "sweater-weather",
  "cat": "tt",
  "title": "Sweater Weather",
  "artist": "The Neighbourhood",
  "level": 2,
  "bpm": 124,
  "capo": 3,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 3. C Am Em G en boucle, un par mesure.",
  "source": "https://tabs.ultimate-guitar.com/tab/the-neighbourhood/sweater-weather-chords-1447523",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "D",
     "D"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "G",
     "D",
     "D"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G",
     "C",
     "Am",
     "Em",
     "G"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "C",
     "Am",
     "Em",
     "G",
     "G"
    ]
   }
  ]
 },
 {
  "id": "let-her-go",
  "cat": "tt",
  "title": "Let Her Go",
  "artist": "Passenger",
  "level": 2,
  "bpm": 75,
  "capo": 7,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DUD-DU",
  "tip": "Capo case 7. Deux accords par mesure la plupart du temps.",
  "source": "https://tabs.ultimate-guitar.com/tab/passenger/let-her-go-chords-1137467",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Fmaj7 G6",
     "Am G6",
     "Fmaj7 G6",
     "Am G6"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F C",
     "G Am",
     "F C",
     "G",
     "F C",
     "G Am",
     "F C",
     "G"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Am F",
     "G Em",
     "Am F",
     "G"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Am F",
     "G Em",
     "Am F",
     "G",
     "Am F",
     "G Em",
     "Am F",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F C",
     "G Am",
     "F C",
     "G",
     "F C",
     "G Am",
     "F C",
     "G"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Am F",
     "G Em",
     "Am F",
     "G",
     "Am F",
     "G Em",
     "Am F",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F C",
     "G Am",
     "F C",
     "G",
     "F C",
     "G Am",
     "F C",
     "G"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Am",
     "F G",
     "Am",
     "F G",
     "Am F",
     "G Em"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Am F",
     "G"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F C",
     "G Am",
     "F C",
     "G",
     "F C",
     "G Am",
     "F C",
     "G"
    ],
    "repeat": 2
   }
  ]
 },
 {
  "id": "zombie",
  "cat": "tt",
  "title": "Zombie",
  "artist": "The Cranberries",
  "level": 1,
  "bpm": 84,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "DDDDDDDD",
  "tip": "Em C G D/F# pendant tout le morceau. Gratte fort, que des coups vers le bas.",
  "source": "https://tabs.ultimate-guitar.com/tab/the-cranberries/zombie-chords-844902",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#"
    ],
    "repeat": 4
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#",
     "Em",
     "C",
     "G",
     "D/F#"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#"
    ],
    "repeat": 2
   },
   {
    "name": "Pont",
    "bars": [
     "Em",
     "C",
     "Em",
     "C"
    ],
    "repeat": 2
   },
   {
    "name": "Solo",
    "bars": [
     "Em",
     "C",
     "G",
     "D/F#"
    ],
    "repeat": 3
   },
   {
    "name": "Outro",
    "bars": [
     "Em",
     "C",
     "Em",
     "C",
     "Em",
     "C",
     "Em"
    ]
   }
  ]
 },
 {
  "id": "creep",
  "cat": "tt",
  "title": "Creep",
  "artist": "Radiohead",
  "level": 1,
  "bpm": 92,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DUDD-D",
  "tip": "G B C Cm, deux mesures chacun. B et Cm sont des barrés.",
  "source": "https://tabs.ultimate-guitar.com/tab/radiohead/creep-chords-4169",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ],
    "repeat": 2
   },
   {
    "name": "Couplet 3",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "B",
     "B",
     "C",
     "C",
     "Cm",
     "Cm"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "G",
     "G"
    ]
   }
  ]
 },
 {
  "id": "stand-by-me",
  "cat": "tt",
  "title": "Stand By Me",
  "artist": "Ben E. King",
  "level": 1,
  "bpm": 119,
  "capo": 2,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 2. La grille est notée mesure par mesure : la plus fiable.",
  "source": "https://tabs.ultimate-guitar.com/tab/ben-e-king/stand-by-me-chords-1724608",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ],
    "repeat": 2
   },
   {
    "name": "Refrain",
    "bars": [
     "G",
     "G",
     "Em",
     "Em",
     "C",
     "D",
     "G",
     "G"
    ],
    "repeat": 2
   }
  ]
 },
 {
  "id": "hallelujah",
  "cat": "tt",
  "title": "Hallelujah",
  "artist": "Jeff Buckley (Leonard Cohen)",
  "level": 2,
  "bpm": 65,
  "capo": 1,
  "beats": 2,
  "sub": 3,
  "pattern": "D-DUDU",
  "tip": "Capo case 1, version Jeff Buckley. Très lent, ternaire.",
  "source": "https://tabs.ultimate-guitar.com/tab/jeff-buckley/hallelujah-chords-198052",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "G",
     "C",
     "C",
     "F",
     "G",
     "Am",
     "Am",
     "F",
     "F",
     "G",
     "E7",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "G",
     "C",
     "C",
     "F",
     "G",
     "Am",
     "Am",
     "F",
     "F",
     "G",
     "E7",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Couplet 3",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "G",
     "C",
     "C",
     "F",
     "G",
     "Am",
     "Am",
     "F",
     "F",
     "G",
     "E7",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Couplet 4",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "G",
     "C",
     "C",
     "F",
     "G",
     "Am",
     "Am",
     "F",
     "F",
     "G",
     "E7",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Couplet 5",
    "bars": [
     "C",
     "C",
     "Am",
     "Am",
     "C",
     "C",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "G",
     "C",
     "C",
     "F",
     "G",
     "Am",
     "Am",
     "F",
     "F",
     "G",
     "E7",
     "Am",
     "Am"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G",
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G",
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "C",
     "G",
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "F",
     "Am",
     "Am",
     "F",
     "G",
     "C",
     "C"
    ]
   }
  ]
 },
 {
  "id": "wonderwall",
  "cat": "tt",
  "title": "Wonderwall",
  "artist": "Oasis",
  "level": 2,
  "bpm": 88,
  "capo": 2,
  "beats": 4,
  "sub": 2,
  "pattern": "DDDUDDDU",
  "tip": "Capo case 2. Annulaire et auriculaire restent posés sur les cordes 1 et 2 pour presque tous les accords.",
  "source": "https://tabs.ultimate-guitar.com/tab/oasis/wonderwall-chords-39144",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Em7 G",
     "Dsus4 A7sus4"
    ],
    "repeat": 4
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Cadd9 Dsus4",
     "A7sus4"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Cadd9 Dsus4",
     "Em7",
     "Cadd9 Dsus4",
     "Em7",
     "Cadd9 Dsus4",
     "G G/F# Em7 Em7",
     "G",
     "A7sus4"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Cadd9 Em7",
     "G Em7"
    ],
    "repeat": 4
   },
   {
    "name": "Couplet 3",
    "bars": [
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4",
     "Em7 G",
     "Dsus4 A7sus4"
    ]
   },
   {
    "name": "Pré-refrain",
    "bars": [
     "Cadd9 Dsus4",
     "Em7",
     "Cadd9 Dsus4",
     "Em7",
     "Cadd9 Dsus4",
     "G G/F# Em7 Em7",
     "G",
     "A7sus4"
    ]
   },
   {
    "name": "Refrain",
    "bars": [
     "Cadd9 Em7",
     "G Em7"
    ],
    "repeat": 4
   },
   {
    "name": "Refrain",
    "bars": [
     "Cadd9 Em7",
     "G Em7"
    ],
    "repeat": 4
   },
   {
    "name": "Refrain",
    "bars": [
     "Cadd9 Em7",
     "G Em7"
    ],
    "repeat": 4
   },
   {
    "name": "Outro",
    "bars": [
     "Cadd9 Em7",
     "G Em7"
    ],
    "repeat": 4
   }
  ]
 },
 {
  "id": "blue-bird",
  "cat": "an",
  "title": "Blue Bird",
  "artist": "Ikimono-gakari (Naruto Shippuden)",
  "level": 3,
  "bpm": 152,
  "capo": 2,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 2. Version complète, chronométrée sur le clip officiel.",
  "source": "https://www.ufret.jp/song.php?data=192351",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro (refrain)",
    "bars": [
     "Cmaj7 Bm7",
     "Em",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em",
     "Am7 Am7/D",
     "Em7"
    ]
   },
   {
    "name": "Intro",
    "bars": [
     "Cmaj7 D/C",
     "Bm7 Em",
     "Am7",
     "F#m7b5 B7",
     "Cmaj7 D/C",
     "Bm7 Em",
     "Am7",
     "Cmaj7 B7"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em7 D",
     "Cmaj7 G/B",
     "Am7 G",
     "F#m7b5 B7",
     "Em7 D",
     "Cmaj7 G/B",
     "Am7 Am7/D",
     "Em7"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "Cmaj7",
     "D/C",
     "Bm7",
     "Em7",
     "Am7",
     "Am7",
     "B7",
     "B7"
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "Cmaj7 Bm7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "Em7",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 D",
     "Em7",
     "Am7 D",
     "Em7",
     "Am7 B7",
     "Em7"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Cmaj7 D/C",
     "Bm7 Em",
     "Am7",
     "B7"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em7 D",
     "Cmaj7 G/B",
     "Am7 G",
     "F#m7b5 B7",
     "Em7 D",
     "Cmaj7 G/B",
     "Am7 Am7/D",
     "Em7"
    ]
   },
   {
    "name": "Pré-refrain 2",
    "bars": [
     "Cmaj7",
     "D/C",
     "Bm7",
     "Em7",
     "Am7",
     "Am7",
     "B7",
     "B7"
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "Cmaj7 Bm7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "Em7",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 B7",
     "Em7"
    ]
   },
   {
    "name": "Interlude 2",
    "bars": [
     "C#m7b5",
     "Cmaj7",
     "Bm7",
     "Bbmaj7",
     "Am7",
     "Am7",
     "D",
     "D"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Cmaj7",
     "Cmaj7",
     "Bm7",
     "Bm7",
     "Am7",
     "Bm7",
     "Cmaj7",
     "B7",
     "B7"
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "Cmaj7 Bm7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "Em7",
     "Cmaj7 B7",
     "Em7",
     "Am7 Am7/D",
     "G",
     "Cmaj7 B7",
     "Em7",
     "Am7 D",
     "Em7",
     "Am7 D",
     "Em7",
     "Am7 B7",
     "Em7"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Cmaj7 D/C",
     "Bm7 Em",
     "Am7",
     "B7",
     "D",
     "Em",
     "Em",
     "Em",
     "Em"
    ]
   }
  ]
 },
 {
  "id": "silhouette",
  "cat": "an",
  "title": "Silhouette",
  "artist": "KANA-BOON (Naruto Shippuden)",
  "level": 3,
  "bpm": 183,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-D-D-DU",
  "tip": "Sans capo, très rapide (183) : commence à 60 %.",
  "source": "https://www.ufret.jp/song.php?data=49988",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "D",
     "G6",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "G",
     "A"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "D",
     "G",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "G",
     "A",
     "D",
     "G",
     "A",
     "A#dim",
     "Bm7",
     "Cadd9",
     "G",
     "A"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "Bm",
     "A#dim",
     "D",
     "Eadd9",
     "G",
     "G",
     "A",
     "A N.C."
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "F#m7 Gmaj7 A7",
     "A7 Bm7"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "D",
     "G",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "G",
     "A",
     "D",
     "G",
     "A",
     "A#dim",
     "Bm7",
     "Cadd9",
     "G",
     "A"
    ]
   },
   {
    "name": "Pré-refrain 2",
    "bars": [
     "Bm",
     "A#dim",
     "D",
     "Eadd9",
     "G",
     "G",
     "A6 A7",
     "Amaj7 A"
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "G",
     "A#dim",
     "Bsus4",
     "Dadd9 D",
     "Em",
     "F#m",
     "G",
     "G",
     "A",
     "A"
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "N.C.",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "D",
     "Gmaj7",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "Gmaj7",
     "A",
     "G",
     "A#dim",
     "Bsus4",
     "Dsus4 D",
     "G",
     "A",
     "D"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "G",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "G",
     "A",
     "D",
     "G",
     "A",
     "A#dim",
     "Bm7",
     "F#m7",
     "G",
     "A",
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A",
     "Bm A",
     "G A"
    ]
   }
  ]
 },
 {
  "id": "gurenge",
  "cat": "an",
  "title": "Gurenge",
  "artist": "LiSA (Demon Slayer)",
  "level": 2,
  "bpm": 135,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DUDUDU",
  "tip": "Sans capo. Les mesures « Em D Em D » = un accord par temps (le riff).",
  "source": "https://www.ufret.jp/song.php?data=51057",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em D Em D",
     "Em D Em D",
     "Em D Em D",
     "Em D Em D"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em",
     "D",
     "C",
     "D",
     "Em",
     "D",
     "C",
     "D",
     "Em",
     "D",
     "C",
     "D",
     "Em",
     "D",
     "C",
     "D"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Em"
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D#dim",
     "Em D Em D",
     "Bm A Bm A",
     "C",
     "D",
     "D#dim",
     "Em",
     "C",
     "D"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Em D Em D",
     "Em D Em D",
     "Em D Em D",
     "Em D Em D"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em",
     "D",
     "C",
     "D",
     "Em",
     "D",
     "C",
     "D"
    ]
   },
   {
    "name": "Pré-refrain 2",
    "bars": [
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D"
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D#dim",
     "Em D Em D",
     "Bm A Bm A",
     "C",
     "D",
     "D#dim",
     "Em",
     "C",
     "D"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Bm"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D",
     "Em",
     "Em"
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "Em C",
     "D",
     "Em",
     "Bm",
     "C",
     "D#dim",
     "Em D Em D",
     "Bm A Bm A",
     "C",
     "D",
     "D#dim",
     "Em",
     "C",
     "D",
     "C",
     "D",
     "Em",
     "Bm",
     "C",
     "D"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Em D Em D",
     "Em D Em D",
     "Em D Em D",
     "Em D Em D",
     "Em"
    ]
   }
  ]
 },
 {
  "id": "unravel",
  "cat": "an",
  "title": "Unravel",
  "artist": "TK from Ling tosite sigure (Tokyo Ghoul)",
  "level": 3,
  "bpm": 135,
  "capo": 3,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 3. Commence par 4 mesures a cappella (pause).",
  "source": "https://www.ufret.jp/song.php?data=52101",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "Cmaj7",
     "Am7",
     "D",
     "Em7",
     "Cmaj7",
     "Em7",
     "D",
     "Em7",
     "Cmaj7",
     "Em7",
     "D",
     "Em7",
     "Em7",
     "Em7"
    ]
   },
   {
    "name": "Intro (riff)",
    "bars": [
     "Em D",
     "C Bm",
     "Em D",
     "C Bm",
     "Em"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em",
     "Cmaj7",
     "D",
     "G",
     "Em",
     "Cmaj7",
     "D",
     "G",
     "Em7",
     "Em7",
     "Em7",
     "N.C."
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "G",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "Cmaj7",
     "Em",
     "D",
     "Em",
     "Cmaj7",
     "Em",
     "D",
     "Em"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Cmaj7",
     "Em7",
     "D",
     "Em7",
     "Cmaj7",
     "Em7",
     "D",
     "D/F#",
     "Cmaj7"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "D",
     "Em7",
     "G",
     "Cmaj7",
     "D",
     "Em",
     "Em",
     "Cmaj7",
     "D",
     "Em7",
     "G",
     "Cmaj7",
     "D",
     "Em",
     "G"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Em",
     "Cmaj7",
     "D",
     "Em",
     "Em",
     "Cmaj7",
     "D",
     "Em N.C."
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D",
     "Em",
     "Bm7",
     "Cmaj7",
     "Dsus4 D"
    ]
   },
   {
    "name": "Interlude 2",
    "bars": [
     "Cmaj7",
     "Em",
     "D",
     "Em"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Cmaj7",
     "Em",
     "D",
     "Em",
     "Cmaj7",
     "Em",
     "N.C.",
     "Em",
     "Em",
     "Em",
     "Em"
    ]
   }
  ]
 },
 {
  "id": "we-are",
  "cat": "an",
  "title": "We Are!",
  "artist": "Hiroshi Kitadani (One Piece)",
  "level": 3,
  "bpm": 168,
  "capo": 1,
  "beats": 4,
  "sub": 2,
  "pattern": "D-DU-UDU",
  "tip": "Capo case 1. Version complète de 1999.",
  "source": "https://www.ufret.jp/song.php?data=173584",
  "notes": "grille vérifiée",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "C",
     "C",
     "D",
     "D",
     "C",
     "C",
     "G Bb C#",
     "C# C Bb",
     "A",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D Bm",
     "C A"
    ]
   },
   {
    "name": "Refrain (ouverture)",
    "bars": [
     "D",
     "A/C#",
     "C",
     "G A",
     "D",
     "C#m7b5 F#7",
     "Bm7",
     "G#m7b5 G/A",
     "D"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "D",
     "D",
     "D"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "D",
     "D",
     "F",
     "F",
     "D",
     "D",
     "Gm7",
     "C7",
     "D",
     "D",
     "G F#7",
     "Bm7",
     "G A/G",
     "F#m7 B",
     "Em7 A7",
     "D",
     "D"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "B7",
     "Em7",
     "C D",
     "E",
     "F G A"
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "D",
     "A/C#",
     "C",
     "G A",
     "D",
     "C#m7b5 F#7",
     "Bm7",
     "D/A",
     "Gmaj7",
     "A7",
     "F#m7",
     "B7",
     "Em7",
     "F#m7",
     "Bb",
     "C N.C.",
     "D"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "D7",
     "G",
     "Gm C7",
     "D",
     "D7",
     "G",
     "Gm7",
     "Am",
     "G",
     "F",
     "G",
     "A",
     "G7",
     "Eb",
     "C#",
     "C#",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D",
     "D"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "D",
     "D",
     "F",
     "F",
     "D",
     "D",
     "Gm7",
     "C7",
     "D",
     "D",
     "G F#7",
     "Bm7",
     "G A/G",
     "F#m7 B",
     "Em7 A7",
     "D",
     "D"
    ]
   },
   {
    "name": "Pré-refrain 2",
    "bars": [
     "Am",
     "G",
     "D",
     "D",
     "Am",
     "B7",
     "Em7",
     "C D",
     "E",
     "F G A"
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "D",
     "A/C#",
     "C",
     "G A",
     "D",
     "C#m7b5 F#7",
     "Bm7",
     "D/A",
     "Gmaj7",
     "A7",
     "F#m7",
     "B7",
     "Em7",
     "F#m7",
     "Bb",
     "C",
     "D",
     "G/A"
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "D",
     "A/C#",
     "C",
     "G A",
     "D",
     "C#m7b5 F#7",
     "Bm7",
     "D/A",
     "Gmaj7",
     "A7",
     "F#m7",
     "B7",
     "Em7",
     "F#m7",
     "Bb",
     "C N.C.",
     "D",
     "C/D",
     "G/D",
     "Csus4",
     "N.C."
    ]
   }
  ]
 },
 {
  "id": "kaikai-kitan",
  "cat": "an",
  "title": "Kaikai Kitan",
  "artist": "Eve (Jujutsu Kaisen)",
  "level": 3,
  "bpm": 185,
  "capo": 3,
  "beats": 4,
  "sub": 2,
  "pattern": "D-D-D-DU",
  "tip": "Capo case 3. Beaucoup de coups syncopés : commence lentement.",
  "source": "https://www.ufret.jp/song.php?data=72001",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "N.C.",
     "N.C.",
     "Cmaj7",
     "Cmaj7 F#m7 Fm7",
     "Fm7 N.C. Em7",
     "Em7",
     "Em7 Cmaj7",
     "Cmaj7 D",
     "D Em7",
     "Em7",
     "Em7 Cmaj7",
     "Cmaj7 D",
     "D Cmaj7",
     "Cmaj7"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "Em7",
     "Em7",
     "Em7",
     "Cmaj7 D",
     "Em7",
     "Em7",
     "Em7",
     "Cmaj7 D N.C.",
     "Em7",
     "Em7",
     "Em7",
     "Cmaj7 D",
     "Em7",
     "Em7",
     "Em7",
     "Cmaj7 D"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "Cmaj7",
     "Cmaj7",
     "G/B",
     "G/B",
     "Bbmaj7",
     "Bbmaj7",
     "C",
     "B7 N.C."
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "Bsus4",
     "B",
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "B",
     "B",
     "Em7 D/F#",
     "D/F#",
     "G",
     "A",
     "Am7 Bm7 Cmaj7",
     "Cmaj7",
     "Bbmaj7"
    ]
   },
   {
    "name": "Interlude",
    "bars": [
     "C D",
     "Em7",
     "Em7",
     "Cmaj7",
     "D",
     "Cmaj7"
    ]
   },
   {
    "name": "Couplet 2",
    "bars": [
     "Em7",
     "Em7",
     "Am7",
     "Bm7",
     "Em7",
     "Em7",
     "Am7",
     "Bm7 N.C.",
     "Em7",
     "Em7",
     "Am7",
     "Bm7",
     "Em7",
     "Em7",
     "Am7 N.C.",
     "N.C."
    ]
   },
   {
    "name": "Pré-refrain 2",
    "bars": [
     "Cmaj7",
     "Cmaj7",
     "G/B",
     "G/B",
     "Bbmaj7",
     "Bbmaj7",
     "C",
     "B7 N.C."
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "Bsus4",
     "B",
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "Bsus4 B",
     "B"
    ]
   },
   {
    "name": "Solo",
    "bars": [
     "N.C. Am7",
     "Am7",
     "Bm7",
     "Bm7",
     "Cmaj7",
     "Cmaj7",
     "Bm7",
     "Bm7",
     "Am7",
     "Am7",
     "Dsus4 D",
     "D",
     "B",
     "B"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "Am7",
     "Am7",
     "Cmaj7",
     "Cmaj7",
     "Em7",
     "Em7",
     "Bm7",
     "Bm7",
     "Cmaj7",
     "Cmaj7",
     "Dadd9",
     "Dadd9",
     "Em7",
     "Em7",
     "C",
     "B N.C."
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "Bsus4",
     "B",
     "Em7",
     "Em7",
     "Dm7",
     "G7",
     "Cmaj7",
     "Cmaj7",
     "B",
     "B",
     "Em7 D/F#",
     "D/F#",
     "G",
     "A",
     "Am7 Bm7 Cmaj7",
     "Cmaj7",
     "Bbmaj7",
     "C D"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "Em7",
     "Em7",
     "Cmaj7",
     "D",
     "Cmaj7",
     "Cmaj7"
    ]
   }
  ]
 },
 {
  "id": "idol-yoasobi",
  "cat": "an",
  "title": "Idol (アイドル)",
  "artist": "YOASOBI (Oshi no Ko)",
  "level": 3,
  "bpm": 166,
  "capo": 0,
  "beats": 4,
  "sub": 2,
  "pattern": "D--D--DU",
  "tip": "Sans capo, change de tonalité deux fois. Le rap est sans accords (pause). Difficile !",
  "source": "https://www.ufret.jp/song.php?data=136031",
  "notes": "durées des mesures estimées",
  "sections": [
   {
    "name": "Intro",
    "bars": [
     "G#",
     "G# A F#",
     "G#",
     "G# A C#",
     "G#",
     "G# A F#",
     "G#",
     "G# A C#",
     "G#",
     "G# F# G#",
     "G#",
     "A"
    ]
   },
   {
    "name": "Couplet 1",
    "bars": [
     "G#m",
     "G#m",
     "E",
     "D#",
     "G#m",
     "G#m",
     "E",
     "D#",
     "G#m G#mMaj7",
     "G#m7 Fm7b5",
     "E D#",
     "A#7 D#",
     "G#m G#mMaj7",
     "G#m7 Fm7b5",
     "E D#",
     "A#7 D#"
    ]
   },
   {
    "name": "Pré-refrain 1",
    "bars": [
     "Emaj7 D#7",
     "G#m F#m B",
     "C#m7 D#7",
     "G#m G#mMaj7 G#m7",
     "Emaj7 D#7",
     "G#m F#m B",
     "C#m7",
     "C#m7",
     "D# E D#",
     "D# N.C."
    ]
   },
   {
    "name": "Refrain 1",
    "bars": [
     "Fmaj7 E7",
     "Am C",
     "Dm7 E7",
     "Am",
     "Fmaj7 E7",
     "Am C",
     "Dm7 E7",
     "Am",
     "Fmaj7 E7",
     "Am",
     "Dm7 E7",
     "Am G#m Gm C",
     "Fmaj7 E7",
     "Am G#m Gm C",
     "Dm7 E7",
     "A"
    ]
   },
   {
    "name": "Couplet 2 (rap)",
    "bars": [
     "A N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "A N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C.",
     "N.C."
    ]
   },
   {
    "name": "Refrain 2",
    "bars": [
     "Fmaj7 E7",
     "Am C",
     "Dm7 E7",
     "Am",
     "Fmaj7 E7",
     "Am C",
     "Fmaj7 E7",
     "Am",
     "Fmaj7 E7",
     "Am",
     "Dm7 E7",
     "Am G#m Gm C",
     "Fmaj7 E7",
     "Am G#m Gm C",
     "Dm7 E7",
     "A"
    ]
   },
   {
    "name": "Pont",
    "bars": [
     "A N.C.",
     "N.C. A# G",
     "A N.C.",
     "N.C. A# G",
     "A N.C.",
     "N.C. A# G",
     "A N.C.",
     "N.C. A# G",
     "A",
     "A A# G",
     "A",
     "A A# G",
     "A",
     "A A# G",
     "A",
     "A N.C."
    ]
   },
   {
    "name": "Pré-refrain 3",
    "bars": [
     "E7 Am N.C.",
     "Fmaj7 E7",
     "Am Gm C",
     "Dm7 E7",
     "Am G#m Gm N.C.",
     "Emaj7 D#7",
     "G#m F#m B",
     "C#m7 D#7",
     "G#",
     "G# N.C."
    ]
   },
   {
    "name": "Refrain 3",
    "bars": [
     "F#maj7 G#",
     "G# A#m",
     "F#maj7 G#",
     "A#m G#m",
     "F#maj7 F7",
     "A#m C#",
     "D#m7 F7",
     "A#m",
     "F#maj7 F7",
     "A#m",
     "D#m7 F7",
     "A#m Am G#m C#",
     "F#maj7 F7",
     "A#m Am G#m C#",
     "D#m7 F7",
     "A#",
     "F#maj7 F7",
     "A#m G#m C#",
     "D#m7 F7",
     "A#"
    ]
   },
   {
    "name": "Outro",
    "bars": [
     "F#maj7 F7",
     "A#m",
     "D#m7 F7",
     "A#m G#m C#",
     "F#maj7 F7",
     "A#m",
     "D#m7 F7",
     "A#m",
     "A#",
     "B",
     "A#",
     "A#"
    ]
   }
  ]
 }
];
