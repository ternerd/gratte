import json, glob, sys
order = {'mx': ['ella-baila-sola','lady-gaga','beretta-el-de-las-rs','tu-falta-de-querer','despacito','la-bamba','el-rey','amor-eterno','si-nos-dejan','besame-mucho','cielito-lindo','la-llorona'],
         'tt': ['arles-romance','someone-you-loved','riptide','perfect','another-love','die-with-a-smile','sweater-weather','let-her-go','zombie','creep','stand-by-me','hallelujah','wonderwall'],
         'an': ['blue-bird','silhouette','gurenge','unravel','we-are','kaikai-kitan','idol-yoasobi']}
TIPS = {
 'ella-baila-sola': 'Capo case 1. Rythme ternaire de corrido : pouce sur la basse puis grattage. Commence à 70 %.',
 'lady-gaga': 'Une seule boucle (Em D C Am) pendant tout le morceau. Capo 1 pour sonner comme le disque.',
 'beretta-el-de-las-rs': 'Version d’El De Las R’s, en Do mineur comme le disque. Le Fm, le Cm et le Gm sont des barrés. Au refrain, le C+ et le F#dim sont des accords « de passage » très courts qui donnent la couleur corrido : touche-les pour voir les doigts.',
 'tu-falta-de-querer': 'Capo case 1. Rythme ternaire lent, tous les coups vers le bas.',
 'despacito': 'Bm G D A pendant toute la chanson. Le Bm est un barré.',
 'la-bamba': 'C F G F en boucle, rapide. Deux accords par mesure.',
 'el-rey': 'Ranchera à 3 temps : BOUM-tchac-tchac. Seulement A, E7, D et A7.',
 'amor-eterno': 'Boléro ranchero. Le A/C# est un La avec le majeur sur la 5e corde, case 4.',
 'si-nos-dejan': 'Boléro ranchero. Beaucoup de changements Am D7 : entraîne ce passage au ralenti.',
 'besame-mucho': 'Capo case 4. Boléro : une basse puis des coups légers.',
 'cielito-lindo': 'Valse mariachi à 3 temps, en Do.',
 'la-llorona': 'Valse lente en La mineur, 3 temps.',
 'arles-romance': 'Rumba gitane (flamenco), d’après la partition officielle. Rythme en doubles croches : 4 coups rapides, puis 2 coups (temps 2), 4 coups, 2 coups (temps 4). Em9 = Mi mineur à 4 doigts : touche-le pour voir les doigts. Commence à 60 %.',
 'someone-you-loved': 'Capo case 1. C G Am F, un accord par mesure, presque toute la chanson.',
 'riptide': 'Capo case 1. Am et G partagent une mesure, puis C une mesure entière.',
 'perfect': 'Capo case 1. Ternaire lent : 6 coups vers le bas par mesure.',
 'another-love': 'Sans capo. Em Am | Em | Bm | C : la boucle de base.',
 'die-with-a-smile': 'Sans capo, accords jazzy (maj7, m7). Valse lente en 6/8.',
 'sweater-weather': 'Capo case 3. C Am Em G en boucle, un par mesure.',
 'zombie': 'Em C G D/F# pendant tout le morceau. Gratte fort, que des coups vers le bas.',
 'creep': 'G B C Cm, deux mesures chacun. B et Cm sont des barrés.',
 'stand-by-me': 'Capo case 2. La grille est notée mesure par mesure : la plus fiable.',
 'hallelujah': 'Capo case 1, version Jeff Buckley. Très lent, ternaire.',
 'wonderwall': 'Capo case 2. Annulaire et auriculaire restent posés sur les cordes 1 et 2 pour presque tous les accords.',
 'let-her-go': 'Capo case 7. Deux accords par mesure la plupart du temps.',
 'blue-bird': 'Capo case 2. Version complète, chronométrée sur le clip officiel.',
 'silhouette': 'Sans capo, très rapide (183) : commence à 60 %.',
 'gurenge': 'Sans capo. Les mesures « Em D Em D » = un accord par temps (le riff).',
 'unravel': 'Capo case 3. Commence par 4 mesures a cappella (pause).',
 'we-are': 'Capo case 1. Version complète de 1999.',
 'kaikai-kitan': 'Capo case 3. Beaucoup de coups syncopés : commence lentement.',
 'idol-yoasobi': 'Sans capo, change de tonalité deux fois. Le rap est sans accords (pause). Difficile !',
}
NOTE = {'high': 'grille vérifiée', 'medium': 'durées des mesures estimées', 'low': 'grille peu notée, à vérifier à l’oreille'}
songs = {}
for f in glob.glob('real/*.json'):
    for s in json.load(open(f, encoding='utf-8')):
        if not s.get('sections'): continue
        songs[s['id']] = s
out = []
for cat, ids in order.items():
    for i in ids:
        if i not in songs: continue
        s = songs[i]
        chords = {c for sec in s['sections'] for b in sec['bars'] for c in b.split()}
        hard = len([c for c in chords if c != 'N.C.'])
        level = 1 if hard <= 4 else 2 if hard <= 8 else 3
        out.append({k: v for k, v in {
            'id': i, 'cat': cat, 'title': s['title'], 'artist': s['artist'], 'level': level,
            'bpm': s['bpm'], 'capo': s.get('capo', 0), 'beats': s['beats'], 'sub': s['sub'], 'pattern': s['pattern'],
            'tip': TIPS.get(i, ''), 'source': s.get('source', ''), 'notes': s.get('notes_fr') or NOTE.get(s.get('confidence', ''), ''),
            'sections': s['sections']}.items()})
        assert len(s['pattern']) == s['beats'] * s['sub'], (i, s['pattern'])
missing = [i for ids in order.values() for i in ids if i not in songs]
print('songs', len(out), 'missing', missing, file=sys.stderr)
src = open('C:/Users/OMEN/gratte-app/js/songs.js', encoding='utf-8').read()
head = src[:src.index('export const SONGS')]
head = head.replace("// Bibliothèque intégrée. Les grilles d'accords sont simplifiées pour débuter (pas de paroles).", "// Bibliothèque intégrée : grilles complètes relevées sur de vraies partitions d'accords (sources dans chaque morceau). Pas de paroles.")
open('C:/Users/OMEN/gratte-app/js/songs.js', 'w', encoding='utf-8').write(head + 'export const SONGS = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
