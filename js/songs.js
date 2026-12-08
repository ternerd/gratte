// Bibliothèque intégrée. Les grilles d'accords sont simplifiées pour débuter (pas de paroles).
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
  // ——— Mexicain & Latino ———
  {
    id: 'la-bamba', cat: 'mx', title: 'La Bamba', artist: 'Traditionnel (Veracruz)', level: 1,
    bpm: 140, capo: 0, ...PATTERNS.rapide,
    tip: '3 accords seulement, qui tournent en boucle : parfait pour commencer.',
    sections: [{ name: 'Boucle', bars: ['C', 'F', 'G', 'G'], repeat: 4 }],
  },
  {
    id: 'cielito-lindo', cat: 'mx', title: 'Cielito Lindo', artist: 'Traditionnel (Quirino Mendoza)', level: 1,
    bpm: 150, capo: 0, ...PATTERNS.ranchera,
    tip: 'Rythme de valse : une basse puis deux coups (BOUM-tchac-tchac).',
    sections: [
      { name: 'Couplet', bars: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'G', 'G', 'G', 'C', 'C', 'G', 'D7', 'G', 'G'] },
      { name: '« Ay ay ay ay »', bars: ['D7', 'D7', 'G', 'G', 'D7', 'D7', 'G', 'G'], repeat: 2 },
    ],
  },
  {
    id: 'las-mananitas', cat: 'mx', title: 'Las Mañanitas', artist: 'Traditionnel', level: 1,
    bpm: 120, capo: 0, ...PATTERNS.ranchera,
    tip: 'La chanson d’anniversaire mexicaine. 3 accords : G, C, D7.',
    sections: [{ name: 'Couplet', bars: ['G', 'G', 'D7', 'D7', 'D7', 'D7', 'G', 'G', 'G', 'G', 'C', 'C', 'G', 'D7', 'G', 'G'], repeat: 2 }],
  },
  {
    id: 'la-cucaracha', cat: 'mx', title: 'La Cucaracha', artist: 'Traditionnel', level: 1,
    bpm: 160, capo: 0, ...PATTERNS.ranchera,
    tip: '2 accords pour le début (C et G7), puis F arrive.',
    sections: [
      { name: 'Partie 1', bars: ['C', 'C', 'C', 'G7', 'G7', 'G7', 'G7', 'C'] },
      { name: 'Partie 2', bars: ['C', 'C', 'C', 'F', 'F', 'C', 'G7', 'C'] },
    ],
  },
  {
    id: 'la-llorona', cat: 'mx', title: 'La Llorona', artist: 'Traditionnel (Oaxaca)', level: 2,
    bpm: 100, capo: 0, ...PATTERNS.ranchera,
    tip: 'Mélancolique, en La mineur. Joue doucement.',
    sections: [{ name: 'Couplet', bars: ['Am', 'Am', 'E7', 'E7', 'E7', 'E7', 'Am', 'Am', 'Am', 'Dm', 'G7', 'C', 'Am', 'E7', 'Am', 'Am'], repeat: 2 }],
  },
  {
    id: 'el-rey', cat: 'mx', title: 'El Rey', artist: 'José Alfredo Jiménez', level: 1, simplified: true,
    bpm: 110, capo: 0, ...PATTERNS.ranchera,
    tip: 'Le grand classique de mariachi. Version simplifiée.',
    sections: [
      { name: 'Couplet', bars: ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'C'], repeat: 2 },
      { name: 'Refrain', bars: ['C7', 'C7', 'F', 'F', 'C', 'G7', 'C', 'C'], repeat: 2 },
    ],
  },
  {
    id: 'besame-mucho', cat: 'mx', title: 'Bésame Mucho', artist: 'Consuelo Velázquez', level: 2, simplified: true,
    bpm: 76, capo: 0, ...PATTERNS.bolero,
    tip: 'Boléro : une basse, puis des coups légers.',
    sections: [
      { name: 'Partie A', bars: ['Am', 'Am', 'Dm', 'Dm', 'Am', 'Am', 'E7', 'E7', 'Dm', 'Dm', 'Am', 'Am', 'B7', 'B7', 'E7', 'E7'] },
      { name: 'Partie B', bars: ['Am', 'Am', 'Dm', 'Dm', 'Am', 'Am', 'E7', 'E7', 'Dm', 'Dm', 'Am', 'Am', 'E7', 'E7', 'Am', 'Am'] },
    ],
  },
  {
    id: 'ella-baila-sola', cat: 'mx', title: 'Ella Baila Sola', artist: 'Eslabón Armado ft. Peso Pluma', level: 2, simplified: true,
    bpm: 72, capo: 1, ...PATTERNS.sixhuit,
    tip: 'Boucle simplifiée façon corrido tumbado (capo case 1). Monte la vitesse petit à petit.',
    sections: [{ name: 'Boucle', bars: ['Em', 'D', 'C', 'B'], repeat: 6 }],
  },
  {
    id: 'guantanamera', cat: 'mx', title: 'Guantanamera', artist: 'Joseíto Fernández (Cuba)', level: 1,
    bpm: 110, capo: 0, ...PATTERNS.pop,
    tip: 'Boucle facile : C et F dans la même mesure, puis G7.',
    sections: [{ name: 'Boucle', bars: ['C F', 'G7', 'C F', 'G7'], repeat: 6 }],
  },
  {
    id: 'despacito', cat: 'mx', title: 'Despacito', artist: 'Luis Fonsi ft. Daddy Yankee', level: 2,
    bpm: 89, capo: 0, ...PATTERNS.reggaeton,
    tip: '4 accords pour toute la chanson. Le Bm est un barré : remplace-le par Bm7 si c’est trop dur.',
    sections: [{ name: 'Boucle', bars: ['Bm', 'G', 'D', 'A'], repeat: 8 }],
  },

  // ——— TikTok & viral ———
  {
    id: 'someone-you-loved', cat: 'tt', title: 'Someone You Loved', artist: 'Lewis Capaldi', level: 1,
    bpm: 110, capo: 1, ...PATTERNS.ballade,
    tip: 'Capo case 1. Les 4 accords de la chanson, en boucle.',
    sections: [{ name: 'Boucle', bars: ['C', 'G', 'Am', 'F'], repeat: 8 }],
  },
  {
    id: 'riptide', cat: 'tt', title: 'Riptide', artist: 'Vance Joy', level: 1,
    bpm: 102, capo: 1, ...PATTERNS.pop,
    tip: 'Capo case 1. Am, G, C : trois accords et c’est parti.',
    sections: [{ name: 'Boucle', bars: ['Am', 'G', 'C', 'C'], repeat: 8 }],
  },
  {
    id: 'perfect', cat: 'tt', title: 'Perfect', artist: 'Ed Sheeran', level: 1,
    bpm: 63, capo: 1, ...PATTERNS.sixhuit,
    tip: 'Capo case 1, rythme ternaire lent.',
    sections: [{ name: 'Couplet', bars: ['G', 'Em', 'C', 'D'], repeat: 6 }],
  },
  {
    id: 'another-love', cat: 'tt', title: 'Another Love', artist: 'Tom Odell', level: 2, simplified: true,
    bpm: 123, capo: 0, ...PATTERNS.ballade,
    tip: 'Version simplifiée, sans capo.',
    sections: [{ name: 'Boucle', bars: ['Em', 'G', 'C', 'C', 'Em', 'Bm', 'C', 'Am'], repeat: 4 }],
  },
  {
    id: 'zombie', cat: 'tt', title: 'Zombie', artist: 'The Cranberries', level: 1,
    bpm: 84, capo: 0, ...PATTERNS.pop,
    tip: 'Em, C, G, D pour toute la chanson.',
    sections: [{ name: 'Boucle', bars: ['Em', 'C', 'G', 'D'], repeat: 8 }],
  },
  {
    id: 'creep', cat: 'tt', title: 'Creep', artist: 'Radiohead', level: 3,
    bpm: 92, capo: 0, ...PATTERNS.pop,
    tip: 'Deux barrés (B et Cm) : bon exercice une fois les accords ouverts maîtrisés.',
    sections: [{ name: 'Boucle', bars: ['G', 'B', 'C', 'Cm'], repeat: 8 }],
  },
  {
    id: 'stand-by-me', cat: 'tt', title: 'Stand By Me', artist: 'Ben E. King', level: 1,
    bpm: 118, capo: 0, ...PATTERNS.pop,
    tip: 'La grille la plus célèbre de la pop : G, Em, C, D.',
    sections: [{ name: 'Boucle', bars: ['G', 'G', 'Em', 'Em', 'C', 'D', 'G', 'G'], repeat: 4 }],
  },
  {
    id: 'hallelujah', cat: 'tt', title: 'Hallelujah', artist: 'Leonard Cohen', level: 1,
    bpm: 60, capo: 0, ...PATTERNS.sixhuit,
    tip: 'Lent et doux. Le refrain alterne F et Am.',
    sections: [
      { name: 'Couplet', bars: ['C', 'Am', 'C', 'Am', 'F', 'G', 'C', 'G'], repeat: 2 },
      { name: 'Refrain', bars: ['F', 'Am', 'F', 'C', 'G', 'C', 'G', 'C'] },
    ],
  },
  {
    id: 'wonderwall', cat: 'tt', title: 'Wonderwall', artist: 'Oasis', level: 2,
    bpm: 87, capo: 2, ...PATTERNS.pop,
    tip: 'Capo case 2. Garde l’annulaire et l’auriculaire en place sur tous les accords.',
    sections: [{ name: 'Boucle', bars: ['Em7', 'G', 'Dsus4', 'A7sus4'], repeat: 8 }],
  },
  {
    id: 'bella-ciao', cat: 'tt', title: 'Bella Ciao', artist: 'Traditionnel (Italie)', level: 1,
    bpm: 120, capo: 0, ...PATTERNS.pop,
    tip: 'Am, Dm, E : trois accords.',
    sections: [{ name: 'Couplet', bars: ['Am', 'Am', 'Am', 'Am', 'Am', 'Am', 'Dm', 'Dm', 'Dm', 'Am', 'E', 'Am'], repeat: 3 }],
  },

  // ——— Anime & manga ———
  {
    id: 'fly-me-to-the-moon', cat: 'an', title: 'Fly Me to the Moon', artist: 'Générique de fin d’Evangelion (Bart Howard)', level: 3,
    bpm: 120, capo: 0, ...PATTERNS.pop,
    tip: 'Accords jazz (septièmes). Le Bm7b5 se joue sans la corde de Mi grave.',
    sections: [
      { name: 'Partie A', bars: ['Am7', 'Dm7', 'G7', 'Cmaj7', 'Fmaj7', 'Bm7b5', 'E7', 'Am7 A7'] },
      { name: 'Partie B', bars: ['Dm7', 'G7', 'Cmaj7 Am7', 'Dm7', 'G7', 'Cmaj7', 'Bm7b5', 'E7'] },
    ],
  },
  {
    id: 'royal-road', cat: 'an', title: 'Style opening J-pop', artist: 'Progression « Royal Road » (IV-V-iii-vi)', level: 2, style: true,
    bpm: 140, capo: 0, ...PATTERNS.rapide,
    tip: 'La suite d’accords la plus utilisée dans les openings d’anime. Énergique !',
    sections: [{ name: 'Boucle', bars: ['Fmaj7', 'G', 'Em', 'Am'], repeat: 8 }],
  },
  {
    id: 'kanon', cat: 'an', title: 'Style ending émouvant', artist: 'Progression de Pachelbel (« Canon »)', level: 1, style: true,
    bpm: 80, capo: 0, ...PATTERNS.ballade,
    tip: 'Grille de beaucoup de génériques de fin. Lente et touchante.',
    sections: [{ name: 'Boucle', bars: ['C', 'G', 'Am', 'Em', 'F', 'C', 'F', 'G'], repeat: 4 }],
  },
  {
    id: 'city-pop', cat: 'an', title: 'Style city-pop / lo-fi', artist: 'Progression « Just the Two of Us »', level: 3, style: true,
    bpm: 96, capo: 0, ...PATTERNS.ballade,
    tip: 'Très utilisée dans la J-pop et les ambiances lo-fi.',
    sections: [{ name: 'Boucle', bars: ['Fmaj7', 'E7', 'Am7', 'Gm7 C7'], repeat: 8 }],
  },
  {
    id: 'sad-anime', cat: 'an', title: 'Style scène triste', artist: 'Progression vi-IV-I-V', level: 1, style: true,
    bpm: 70, capo: 0, ...PATTERNS.ballade,
    tip: 'Am, F, C, G joués lentement : l’ambiance des moments tristes.',
    sections: [{ name: 'Boucle', bars: ['Am', 'F', 'C', 'G'], repeat: 8 }],
  },
  {
    id: 'shonen', cat: 'an', title: 'Style combat shōnen', artist: 'Progression mineure épique', level: 2, style: true,
    bpm: 150, capo: 0, ...PATTERNS.rapide,
    tip: 'Gratte fort, avec énergie. Le Bb (A#) est un petit barré.',
    sections: [{ name: 'Boucle', bars: ['Dm', 'Bb', 'C', 'Am'], repeat: 8 }],
  },
];
