# ⚠️ Anciens flux — ne pas brancher de canal ici

Ce dossier `feeds/` contient d'**anciens** catalogues, périmés :

| Fichier | Contenu | Dernier changement |
|---|---|---|
| `feeds/google-shopping-feed.csv` | 106 produits | 2026-12-10 |
| `feeds/meta-catalog-feed.csv` | 106 produits | 2026-12-10 |
| `feeds/chatgpt-feed.jsonl` | 106 produits | 2026-12-10 |

## Les flux à jour sont dans `feed/` (sans « s »)

| Fichier | Contenu | Dernier changement |
|---|---|---|
| `feed/google-shopping-feed.csv` | 259 lignes | 2026-12-15 |
| `feed/meta-catalogue-bella-bay.csv` | 259 lignes | 2026-12-15 |
| `feed/catalogue-whatsapp-bella-bay.csv` | 259 lignes | 2026-12-15 |
| `feed/pinterest-catalogue-254.csv` | 254 produits | 2026-12-15 |

Google, Meta, WhatsApp et Pinterest doivent pointer sur **`feed/`**.
Si un canal pointe encore sur `feeds/`, il affiche 106 produits avec des
prix possiblement périmés : le rebrancher sur `feed/` tout de suite.

## Pourquoi ce dossier n'est pas encore supprimé

Aucun code du site ne référence `feeds/` (vérifié par recherche dans le
dépôt le 2026-12-16), mais les canaux externes (Google Merchant Center,
Meta Commerce, Pinterest, WhatsApp, ChatGPT) lisent ces fichiers par URL
depuis **leurs** réglages, invisibles depuis le dépôt. Supprimer avant
d'avoir vérifié chaque canal pourrait casser un catalogue en silence.

## Avant de supprimer `feeds/` (liste de contrôle)

1. Google Merchant Center : l'URL du flux pointe sur `feed/google-shopping-feed.csv`.
2. Meta Commerce Manager : l'URL pointe sur `feed/meta-catalogue-bella-bay.csv`.
3. WhatsApp Business : le catalogue pointe sur `feed/catalogue-whatsapp-bella-bay.csv`.
4. Pinterest : l'URL pointe sur `feed/pinterest-catalogue-254.csv`.
5. ChatGPT / OpenAI (si un flux y est branché) : vérifier où il pointe;
   `feeds/chatgpt-feed.jsonl` n'a pas d'équivalent dans `feed/` — décider
   de le régénérer dans `feed/` ou de fermer ce canal avant suppression.
6. Laisser passer un cycle de lecture complet de chaque canal, vérifier
   qu'aucun canal n'affiche d'erreur ni l'ancien nombre de produits.
7. Alors seulement : supprimer `feeds/` en entier, dans un commit séparé
   et nommé clairement, pour pouvoir revenir en arrière facilement.

*Note rédigée le 2026-12-16. Ne rien supprimer tant que la liste ci-dessus
n'est pas cochée au complet.*
