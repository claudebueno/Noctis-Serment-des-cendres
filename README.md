# Noctis : Le Serment des cendres

> Un château sans aube. Un serment oublié. Votre fouet contre les ombres.

![Noctis : Le serment des cendres](Noctis-home.png)

**Valombre, 1476** : le matin ne vient plus. Vous êtes le **Veilleur**, et vous seul pouvez traverser la nuit pour le ramener. Noctis est une aventure solo d’action et de plateforme en 2D, dans une atmosphère gothique de pierres froides, de brasiers et de cloches.

## Votre quête

Retrouvez les quatre reliques cachées en hauteur. Chacune vous accorde un pouvoir et, réunies, elles ouvrent les portes du sanctuaire. Là vous attend le Gardien des cendres.

Mais la nuit n’a pas dit son dernier mot : au loin, un glas vous appelle vers le beffroi.

## Au programme

- **4 actes** : les Remparts, la Nef des murmures, le Sanctuaire et le Beffroi
- **2 boss** aux attaques à observer et à déjouer
- **4 reliques** qui transforment votre manière de combattre
- Fouet, dagues, double saut et esquive
- Un fouet qui devient grappin dans les hauteurs du Beffroi
- Squelettes, spectres, gargouilles, automates horlogers et corbeaux voleurs
- Un duel direct pour défier le Gardien des cendres
- Des brasiers pour reprendre votre progression et vos meilleurs temps à battre

## Jouer

Téléchargez tout le dossier, puis ouvrez `index.html` dans un navigateur récent. Le jeu se lance sans installation ni compte. Gardez les dossiers `style/`, `assets/` et `dist/` à côté d’`index.html`.

Depuis le titre, choisissez votre porte :

| Entrée | Ce qui vous attend |
|---|---|
| Entrer dans la nuit | L’aventure depuis les Remparts |
| Défier le gardien | Le duel direct contre le Gardien des cendres |
| Gravir le beffroi | L’acte IV |
| Continuer | La reprise au dernier brasier, proposée après une sauvegarde |

Le son est coupé au départ : activez-le avec le bouton **Son**.

## Commandes

### Clavier

| Touche | Action |
|---|---|
| ← → ou Q D | Se déplacer |
| Espace ou ↑ | Sauter, puis sauter une seconde fois en l’air |
| J | Fouet |
| K | Lancer une dague |
| Maj | Esquive : un élan qui vous rend intouchable un instant |
| Échap | Pause |
| R | Reprendre au dernier brasier (maintenir en jeu) |

### Écran tactile

Des boutons dédiés permettent de courir, sauter, frapper, lancer et esquiver, en mode portrait comme en paysage.

## Mettre le jeu en ligne

Copiez chez un hébergeur de sites statiques, en conservant leur arborescence :

- `index.html`
- `style/`
- `assets/`
- `dist/`

Le dépôt contient aussi un workflow GitHub Actions (`.github/workflows/static.yml`) qui publie le site sur GitHub Pages à chaque envoi sur la branche `main`.

## Développer

| Dossier | Contenu |
|---|---|
| `src/moteur/` | Boucle, caméra, entrées, son, sauvegarde |
| `src/gameplay/` | Héros, ennemis, boss, objets, mécanismes |
| `src/contenu/` | Actes, parcours, décors, quêtes et textes |
| `src/interface/` | Titre, affichage, commandes clavier et tactiles |
| `style/` | Feuilles de style |
| `assets/` | Icônes et polices |
| `dist/` | `noctis.js`, le fichier chargé par `index.html` |

`index.html` charge `dist/noctis.js` et non les fichiers de `src/`. Après une modification du code, régénérez-le depuis la racine du projet (Node.js requis) :

```bash
npx esbuild src/main.js --bundle --format=iife --charset=utf8 --outfile=dist/noctis.js
```

## Informations

| | |
|---|---|
| Version | 2.0 |
| Genre | Action et plateforme 2D, un joueur |
| Langue | Français |
| Publicité et achats intégrés | Aucun |
| Données | Aucune collecte ni envoi par le jeu |
| Sauvegarde | Progression et records conservés dans le navigateur de l’appareil |

La sauvegarde dépend de l’adresse et du navigateur utilisés : elle ne suit pas d’un appareil à l’autre.

## Crédits

Polices Bodoni Moda et Lato, sous licence SIL Open Font License 1.1 (voir [`assets/polices/LICENCES.txt`](assets/polices/LICENCES.txt)).

---

*Prenez votre fouet, entrez dans la nuit et rendez à Valombre son matin.*