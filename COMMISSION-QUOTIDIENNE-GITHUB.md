# Commission quotidienne GitHub — Bella Bay

**Dépôt :** `Bellabayhair/Bellabay`
**Branche de travail :** une branche par jour, nommée `AAAA-MM-JJ` (ex. `2026-12-08`)
**Principe :** `main` n'est jamais modifiée directement. Chaque jour : une branche, un commit, une PR. La PR n'est fusionnée qu'après vérification par Samira ou par l'agent.

## Tâche quotidienne (texte exact pour l'agent)

> Chaque jour, à 08 h 00 (America/Toronto), pousse sur GitHub `Bellabayhair/Bellabay` tous les fichiers Bella Bay créés ou modifiés la veille et le matin même dans `~/workspace/bella-bay/`, dans une nouvelle branche nommée avec la date du jour (`AAAA-MM-JJ`), sans toucher à `main`.
>
> 1. Vérifie l'état du dépôt en lecture seule : tête de `main` (dernier commit) et absence des chemins à pousser (aucun écrasement sans consigne).
> 2. Sélectionne uniquement les fichiers texte (`.md`, `.csv`, `.html`) créés ou modifiés. Exclus : les fichiers internes (`OBJECTIF-LONG-TERME-INTERNE.md`, `media-generation-*.json`, les photos et vidéos de Samira, les images, les fichiers de synchronisation `*.muse-github-snapshot-sync.json`).
> 3. Crée la branche du jour à partir de la tête de `main`, pousse les fichiers en un seul commit avec un message en français listant le contenu.
> 4. Crée une pull request vers `main`, titre en français, description listant les fichiers, sans prétendre qu'une vidéo complète existe et sans présenter un produit comme vendable s'il ne l'est pas.
> 5. Vérifie la PR après création (fichiers présents, nombre de lignes) et rapporte à Samira : lien de la branche, lien de la PR, SHA du commit, nombre de fichiers poussés.
> 6. Ne dépense aucun argent, ne publie rien sur YouTube, ne modifie pas bellabay.ca en direct.

## Vérification que c'est fait (chaque jour)

- [ ] Branche `AAAA-MM-JJ` visible sur https://github.com/Bellabayhair/Bellabay/branches
- [ ] PR ouverte vers `main`, avec la liste des fichiers
- [ ] SHA du commit noté dans le rapport du jour
- [ ] Aucun fichier interne poussé (vérifier la liste des fichiers de la PR)
- [ ] `main` inchangée tant que la PR n'est pas fusionnée

## Historique

- **2026-12-08** — Branche `2026-12-08`, PR n° 7 : contrôle ministère, ventes du jour, promotion coupe + brushing 60 $ Laval (8–13 déc. 2026), corrections site C-01 à C-10, catalogue, comptes à ouvrir, sourcing débloqué, plans de tournage, ouvrages V05 et V18, manuels complets 21 modules, téléversement, YouTube, production HeyGen, résultat final, CapCut V05, intégration bellabay.ca. Aucune vidéo complète n'existe à ce jour — les vidéos ne sont pas dans ce dépôt.
