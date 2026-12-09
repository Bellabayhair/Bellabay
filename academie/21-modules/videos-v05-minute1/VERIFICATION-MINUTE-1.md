# V05 — Première minute complète — vérification

## Fichier livré

- `V05-COUPE-FEMME-MINUTE-1.mp4` — 60,07 s, 1280×720, H.264 + AAC, 21 Mo
- 6 clips sources distincts, 10,00 s chacun, dans `videos-v05-minute1/`

## Vérification (règle verify_training_video_completeness)

| Segment | Temps | Étape du manuel (§ 11) | Ce qu'on voit = ce qu'on dit |
|---|---|---|---|
| Clip 1 | 0:00–0:10 | Étape 1 — consultation | Longueur montrée avec les doigts, accord |
| Clip 2 | 0:10–0:20 | Étape 2 — sectionnement | Croix tracée au peigne, 4 sections attachées |
| Clip 3 | 0:20–0:30 | Étape 3 — mèche guide | Mèche de 2 cm à la nuque, tension régulière |
| Clip 4 | 0:30–0:40 | Étape 4 — ligne de base 0° | Ciseaux pouce/annulaire, doigts parallèles au sol |
| Clip 5 | 0:40–0:50 | Étapes 5–6 — mèche par mèche, jonction | Chaque mèche comparée à la mèche guide |
| Clip 6 | 0:50–1:00 | Étapes 7–8 — dégradé 45°, couches 90° | Mèche élevée à 45°, puis à 90° |

- Aucun clip répété : chaque fichier source est utilisé une seule fois.
- Son : piste AAC présente sur toute la durée, volume moyen −17,0 dB, max −0,2 dB.
- Texte à l'écran en français, accent français dans les libellés, une étape par segment.
- Cadrage : visage, épaules, mains manucurées ; enseignante professionnelle générique, pas Samira.
- Contenu original Bella Bay, style Saint-Laurent / Pierre Dupuy en inspiration seulement, rien copié.
- Rien publié sur YouTube.

## Limites honnêtes — à ne pas sur-déclarer

- **Ce n'est pas une leçon complète de 5 à 10 minutes : c'est la première minute complète, étape par étape.**
- **Pas de narration parlée en français** : les clips générés ont un son d'ambiance, pas une voix qui explique. Le français est porté par le texte à l'écran. Une narration française continue reste impossible avec les outils disponibles sur cette machine (aucun TTS français vérifié).
- Continuité visuelle imparfaite : l'enseignante du clip 1 est blonde, les autres plans montrent une autre coiffeuse / d'autres mains. Les gestes sont précis, mais ce n'est pas une seule prise longue avec la même personne.
- Les étapes 6 (jonction), 9 (symétrie) et 10 (vérification à sec) ne sont pas dans cette minute : elles sont dans les minutes suivantes.

## Comment passer à 5 puis 10 minutes

- Limite de l'outil vidéo : **6 vidéos maximum par message, 10 s chacune = 60 s par passage**.
- 5 minutes = 30 clips distincts = 5 passages de 6 clips.
- 10 minutes = 60 clips distincts = 10 passages de 6 clips.
- Pour chaque passage : 6 nouvelles consignes, une étape différente du manuel par clip, dans l'ordre, sans répéter un clip déjà utilisé, puis assemblage ffmpeg identique (concat + texte français par segment de 10 s), puis vérification ffprobe + volumedetect + 3 images de contrôle.
- Pour V05, minutes suivantes (plan) :
  - Minute 2 (clips 7–12) : jonction (étape 6), dégradé 45° suite, couches 90° suite, fondu 135°, vérification 180°.
  - Minute 3 (clips 13–18) : symétrie gauche/droite (étape 9), séchage et vérification à sec (étape 10), finition, contour oreilles et nuque.
  - Minutes 4–5 (clips 19–30) : effilé, frange, reprise des erreurs fréquentes et corrections, résultat final.
  - Minutes 6–10 (clips 31–60) : deuxième démonstration complète, plus lente, avec les mêmes 10 étapes, pour atteindre 10 minutes.
- Coût de chaque passage : 6 générations vidéo + 2 encodages ffmpeg (~3 minutes).
