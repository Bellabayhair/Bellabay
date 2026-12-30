# 02 — Module 1 : « Santé, sécurité, hygiène » — checklist d'acceptation

Titre imposé par Samira, dans cet ordre, **partout** : **Santé, sécurité, hygiène**.
« Hygiène et sécurité » est rejeté (8 déc. 2026). État connu : le site affiche
encore l'ancien ordre au module 1 ; correction préparée, **non fusionnée**
(merge = autorisation Samira).

## Surfaces à vérifier une à une (cocher seulement avec preuve)
- [ ] Manuel tome concerné : couverture, sommaire, en-tête de chapitre, pied de page
- [ ] Fiche cours bellabay.ca (titre, URL/slug, meta title, alt des images)
- [ ] Liste des 21 modules (page Academy + toute page qui la recopie)
- [ ] Vidéo V01 : titre YouTube, miniature, titre à l'écran, description, chapitres
      *(0/21 vidéos validées : à appliquer à la production, pas après)*
- [ ] Exercices et évaluations du module 1 (en-têtes)
- [ ] Nom de fichier et nom de projet (ex. `V01-sante-securite-hygiene`)
- [ ] Playlists YouTube (Coiffure / Esthétique / Cosmétologie / Maquillage
      professionnel / Techniques pratiques / Révision et examens)
- [ ] Fiches Payhip/Ko-fi si le module y est vendu
- [ ] Réseaux : bio, publications épinglées, descriptions de chaînes

## Commandes de contrôle (repo site, lecture seule)
```bash
# Doit retourner 0 résultat hors archives/historique :
grep -rniE "hygiène et sécurité|hygiene et securite" --include="*.html" --include="*.md" --include="*.json" .
# Doit retourner le titre exact sur chaque surface listée ci-dessus :
grep -rn "Santé, sécurité, hygiène" --include="*.html" --include="*.md" --include="*.json" .
```

## Critère d'acceptation (tout ou rien)
1. Zéro occurrence de l'ancien ordre sur les surfaces publiques.
2. Titre exact présent sur chaque surface cochée, preuve = capture ou sortie grep datée.
3. Aucune autre promesse modifiée au passage (prix, certification, vidéos).
4. Merge/publication seulement après autorisation Samira, puis revérification
   sur bellabay.ca en navigation privée.

## Pièges connus
- Ne pas « corriger » en « Santé, hygiène, sécurité » : l'ordre est Santé → sécurité → hygiène.
- Penser aux accents dans les slugs/URLs : slug sans accents, titre affiché avec accents.
- Une correction dans le code ne vaut rien tant qu'elle n'est pas en ligne et revérifiée.
