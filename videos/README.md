# Vidéos — à téléverser (fichiers MP4, ~22 Mo au total)

Les lecteurs vidéo des nouvelles pages pointent vers ces 5 fichiers, dans le
dossier `videos/` du dépôt. Ils ne sont PAS dans cette branche : le connecteur
GitHub de Muse ne peut pousser que des fichiers texte (UTF-8, 16 Mo maximum),
pas de vidéos binaires.

## Comment les ajouter (2 minutes, sans outil)

1. Sur GitHub, ouvrir le dépôt Bellabayhair/Bellabay, branche
   `bella-bay-machine-ventes-noel-2026` (ou `main` après fusion de la PR).
2. Ouvrir le dossier `videos/` (créé par cette branche, avec ce README).
3. Cliquer sur « Add file » → « Upload files », puis glisser les 5 fichiers
   MP4 ci-dessous, renommés exactement comme indiqué.
4. Valider (« Commit changes »). Les lecteurs vidéo fonctionneront aussitôt.

## Fichiers à téléverser (renommer exactement comme ceci)

| Fichier dans le dépôt | Fichier d'origine (dans le dossier de travail Bella Bay) |
|---|---|
| `videos/shampooing-daily-repair.mp4` | `media-generation-bella-bay-shampooing-daily-rep-0-df08f9a5-0292-45d2-9898-2598ff25b1f9.mp4` |
| `videos/seche-cheveux-portofino.mp4` | `media-generation-bella-bay-seche-cheveux-portof-0-02d39c36-63e2-4545-bad0-d2ab55ec1afd.mp4` |
| `videos/rouge-a-levres-au-naturel.mp4` | `media-generation-bella-bay-rouge-levres-au-natu-0-f7902904-38ce-44a6-bf08-ab3b9ad30840.mp4` |
| `videos/serum-niacinamide.mp4` | `media-generation-bella-bay-serum-niacinamide-0-406f2117-8348-4a4c-8e87-1306b1b05631.mp4` |
| `videos/extension-body-wave-22.mp4` | `media-generation-bella-bay-extension-body-wave-0-94147a22-cbe1-459f-a53a-3f3f43ce895b.mp4` |

## Où les vidéos apparaissent

- Accueil (`index.html`, section « Nos produits vedettes ») : les 5 vidéos.
- Pages Hair et Beauty : les vidéos de leurs produits vedettes.
- Fiches produits : Shampooing Daily Repair, Portofino, Rouge Au Naturel,
  Sérum niacinamide, Extension Body Wave 22 pouces.

## Vidéos non disponibles

- Coffret Trio Capillaire : la génération a échoué (erreur fournisseur 502).
  Son script vidéo complet (30–45 s) est dans
  `Scripts-video-produits-vedettes.md`. Aucune mention « vidéo à ajouter »
  n'apparaît sur le site : là où il n'y a pas encore de vidéo, on n'écrit rien.
- Beurre corporel karité et Bracelet Cubain Doré : scripts prêts, pas de vidéo
  IA générée. Même règle : rien d'écrit à la place de la vidéo.
