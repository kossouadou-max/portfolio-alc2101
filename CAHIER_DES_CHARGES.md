# Cahier des charges : Portfolio évolutif ALC2101

**UE :** ALC2101 · Algorithmique et complexité (Dr ATTA Amanvon Ferdinand)
**Étudiant :** ASSAMOI Arthur Neville · Master 1 BDA · UVCI 2026-2027
**Version :** 1.0 · décembre 2026

---

## 1. Contexte

Le cours demande un portfolio évolutif sous forme de site web. Chaque leçon a son onglet, et chaque page de leçon suit le même canevas en quatre parties. Un bilan final se remplit en fin de semestre.

Le portfolio compte dans la note de participation. Il est mis à jour chaque semaine, après chaque leçon.

## 2. Ce que le TAF impose

| Exigence du prof | Traduction dans le site |
| --- | --- |
| Un site web | Site statique, consultable dans un navigateur |
| Un onglet par leçon, intitulé du nom de la leçon | Barre d'onglets en haut : une entrée par leçon |
| Le même canevas pour chaque leçon | Un modèle de page unique, copié pour chaque leçon |
| Technologie auto-hébergeable | Fichiers statiques, hébergeables n'importe où, sans base de données ni service payant |
| Priorité au contenu, pas à l'apparence (« comme Google Sites ») | Le contenu s'écrit en Markdown, le thème gère seul la mise en page |
| Bilan final en fin de semestre | Page dédiée, dernier onglet |

## 3. Choix technique

**Outil retenu : MkDocs avec le thème Material for MkDocs.**

Pourquoi ce choix :
- on écrit chaque page dans un simple fichier `.md`, sans HTML ni CSS ;
- l'option `navigation.tabs` du thème transforme chaque section en onglet, ce que demande le TAF ;
- `mkdocs build` génère un dossier `site/` de fichiers HTML statiques : on peut l'héberger sur GitHub Pages, Netlify ou un serveur personnel ;
- la recherche, l'affichage sur téléphone et le mode sombre sont fournis par le thème, sans code à écrire ;
- les formules comme O(n log n) ou n² s'affichent proprement grâce à une extension.

**Hébergement prévu :** GitHub Pages (gratuit), avec une publication automatique par GitHub Actions : chaque `git push` sur la branche `main` reconstruit et remet en ligne le site (`.github/workflows/publier.yml`). Netlify reste possible en solution de secours.

**Prérequis sur le PC (Windows) :**
- Python 3.10 ou plus récent (`python --version`) ;
- Git (déjà installé) ;
- VS Code (déjà installé) ;
- un compte GitHub.

## 4. Arborescence du site

| Onglet | Fichier | Contenu |
| --- | --- | --- |
| Accueil | `docs/index.md` | Présentation de l'étudiant et du portfolio, mode d'emploi |
| Leçon 1 : Preuve et complexité algorithmique | `docs/lecons/lecon-01.md` | Canevas en 4 parties |
| Leçon 2 : Algorithmes de tri | `docs/lecons/lecon-02.md` | Canevas en 4 parties |
| Leçon 3 : Structures de données séquentielles de base | `docs/lecons/lecon-03.md` | Canevas en 4 parties |
| Leçon 4 : Structures de données hiérarchiques | `docs/lecons/lecon-04.md` | Canevas en 4 parties |
| Leçon 5 : Tables de hachage | `docs/lecons/lecon-05.md` | Canevas en 4 parties |
| Leçon 6 : Graphes | `docs/lecons/lecon-06.md` | Canevas en 4 parties |
| Leçon 7 : Techniques classiques de conception d'algorithmes | `docs/lecons/lecon-07.md` | Canevas en 4 parties |
| Leçon 8 : Techniques de conception d'algorithmes approchées | `docs/lecons/lecon-08.md` | Canevas en 4 parties |
| Bilan final | `docs/bilan-final.md` | Les 4 questions du bilan de fin de semestre |

Les titres d'onglets peuvent être raccourcis à l'affichage (par exemple « L1 · Preuve et complexité »), mais le titre complet de la leçon reste en titre de page.

Une leçon pas encore traitée affiche une page avec le canevas vide et la mention « À compléter après la leçon ».

## 5. Canevas d'une page de leçon

Chaque page de leçon contient exactement ces parties, dans cet ordre.

```markdown
# Leçon N : Titre complet de la leçon

**Semaine du :** jj/mm/aaaa · **Dernière mise à jour :** jj/mm/aaaa

## 1. Journal d'apprentissage réflexif

(5 à 10 lignes : ce que j'ai appris cette semaine, mes réussites,
mes difficultés, mes ressentis.)

## 2. Synthèse personnelle des concepts clés

(Résumé clair, avec mes propres mots, des notions principales de la leçon.)

## 3. Application pratique dans mon contexte

(Comment j'applique ces notions à un problème réel : études,
travail, quotidien.)

## 4. Auto-évaluation et métacognition

- **Ce que je maîtrise bien :** ...
- **Ce que je dois améliorer :** ...
- **Stratégie pour progresser :** ...

## Déclaration d'usage de l'IA

- **Outil :** ...
- **Pour quoi faire :** ...
- **Ce que j'ai vérifié ou modifié :** ...
- **Ce qui est entièrement de moi :** ...
```

La déclaration d'usage de l'IA n'est pas dans le canevas du TAF, mais le syllabus l'exige dans chaque rendu. Si aucune IA n'a servi, on écrit simplement : « Aucun outil d'IA utilisé ».

**Règle de contenu :** les quatre parties sont rédigées par l'étudiant lui-même, avec ses propres mots. Le site fournit uniquement la structure. Le développeur (ou l'assistant de code) ne remplit jamais le contenu personnel à la place de l'étudiant : il laisse les zones à compléter.

## 6. Page Bilan final

```markdown
# Bilan final

*À remplir en fin de semestre.*

## 1. Ce que j'ai le plus appris dans ce cours
...

## 2. Les compétences que je peux réutiliser ailleurs
...

## 3. Mon plus grand défi
...

## 4. Mes prochaines étapes d'apprentissage
...
```

## 7. Page d'accueil

Contenu prévu :
- nom, prénoms, spécialité (Master 1 BDA), année ;
- une phrase sur l'objectif du portfolio ;
- un tableau d'avancement : leçon, date, statut (« À faire », « En cours », « Complété ») ;
- un lien vers chaque leçon.

## 8. Structure du projet

```
portfolio-alc2101/
├── CAHIER_DES_CHARGES.md
├── README.md
├── mkdocs.yml
├── requirements.txt
├── .gitignore
└── docs/
    ├── index.md
    ├── bilan-final.md
    ├── lecons/
    │   ├── lecon-01.md
    │   ├── ...
    │   └── lecon-08.md
    ├── modeles/
    │   └── modele-lecon.md
    └── assets/
        └── images/
```

- `requirements.txt` fixe les versions : `mkdocs>=1.6,<2` et `mkdocs-material==9.7.7`. MkDocs 2.0 casse la compatibilité avec le thème Material : il ne faut pas laisser pip l'installer.
- `.gitignore` exclut `site/` et l'environnement virtuel `.venv/`.
- `docs/modeles/modele-lecon.md` garde une copie vierge du canevas et n'apparaît pas dans la navigation.
- `README.md` explique en quelques lignes comment lancer le site en local et le publier.

## 9. Configuration attendue (`mkdocs.yml`)

```yaml
site_name: Portfolio ALC2101 · Algorithmique et complexité
site_author: ASSAMOI Arthur Neville
site_description: Portfolio évolutif de l'UE ALC2101, Master 1 UVCI 2026-2027
docs_dir: docs

theme:
  name: material
  language: fr
  logo: assets/images/logo.png
  favicon: assets/images/logo.png
  features:
    - navigation.tabs
    - navigation.top
    - search.highlight
  palette:
    - scheme: default
      primary: custom
      accent: custom
      toggle:
        icon: material/weather-night
        name: Passer en mode sombre
    - scheme: slate
      primary: custom
      accent: custom
      toggle:
        icon: material/weather-sunny
        name: Passer en mode clair

nav:
  - Accueil: index.md
  - "L1 · Preuve et complexité": lecons/lecon-01.md
  - "L2 · Algorithmes de tri": lecons/lecon-02.md
  - "L3 · Structures séquentielles": lecons/lecon-03.md
  - "L4 · Structures hiérarchiques": lecons/lecon-04.md
  - "L5 · Tables de hachage": lecons/lecon-05.md
  - "L6 · Graphes": lecons/lecon-06.md
  - "L7 · Conception classique": lecons/lecon-07.md
  - "L8 · Méthodes approchées": lecons/lecon-08.md
  - Bilan final: bilan-final.md

markdown_extensions:
  - admonition
  - tables
  - toc:
      permalink: true
  - pymdownx.arithmatex:
      generic: true

extra_css:
  - stylesheets/extra.css

extra_javascript:
  - javascripts/theme-curtain.js
  - https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js

not_in_nav: |
  modeles/*
```

**Logo.** Le fichier `docs/assets/images/logo.png` sert de logo dans la barre du haut (`theme.logo`) et de favicon (`theme.favicon`). C'est le logo transparent, recadré, mis au carré et réduit à 512 px. La version sur fond blanc n'est pas utilisée. La page d'accueil affiche le logo en haut, centré, sur 120 px de large.

Dans la barre marine, le marine du logo disparaîtrait : le logo est donc posé sur une pastille aux coins arrondis, en dégradé de bleu très pâle (`#F5F8FD` vers `#E3EBF7`), entourée d'un fin liseré orange (`#FD800F`). En mode sombre, le logo de l'accueil reçoit la même pastille. Le marine du logo y garde un contraste de plus de 12:1.

**Palette tirée du logo.** Deux couleurs sont relevées dans le logo : le bleu marine `#05285B` et l'orange `#FD800F`. `mkdocs.yml` déclare `primary: custom` et `accent: custom`, et `extra.css` définit les couleurs. Chaque couleur de texte atteint au moins le niveau WCAG AA (4,5:1).

| Rôle | Mode clair | Mode sombre |
| --- | --- | --- |
| Barre du haut et onglets | marine `#05285B`, texte blanc (14,4:1) | marine `#05285B`, texte blanc (14,4:1) |
| Fond de page | blanc | gris-bleu `#1E2229` (teinte du marine) |
| Titres | marine `#05285B` (14,4:1) | bleu clair `#8DB4F0` (7,5:1) |
| Liens | orange foncé `#B34F00` (5,2:1) | orange du logo `#FD800F` (6,3:1) |
| Survol des liens | `#8A3C00` | `#FF9A40` |

En mode clair, l'orange du logo n'atteint que 2,5:1 sur fond blanc. Les liens utilisent donc un orange plus foncé.

**Bouton de thème soleil/lune.** Le bouton clair/sombre garde la forme du bouton `#theme-toggle` du projet ivosphere-stock, avec les couleurs du logo :

- un carré de 40 px aux coins arrondis à 8 px, séparé de la recherche par 12 px pour que le halo ne soit pas recouvert ;
- les icônes Lucide `moon` (affichée en mode clair) et `sun` (affichée en mode sombre) ;
- une icône `#CBD5E1` sur la barre marine (9,7:1), qui passe au blanc au survol, sur un fond blanc translucide ;
- au survol à la souris, un contour orange de 1 px et un halo orange de 4 px ;
- un léger enfoncement au clic.

Ce design tient dans le fichier `docs/stylesheets/extra.css`, déclaré par `extra_css`.

**Texte justifié.** Le même fichier `extra.css` aligne les paragraphes et les listes à gauche et à droite sur les écrans d'au moins 720 px de large. Sur téléphone, le texte reste aligné à gauche, pour éviter les grands espaces entre les mots dans une colonne étroite.

**Polices et couleurs du contenu.** Toujours dans `extra.css`, pour toutes les pages :

- le titre de page est en Algerian, gras, bleu marine du logo (`#05285B`) et en majuscules ; la mise en majuscules est faite par le CSS, le titre reste écrit normalement dans le fichier `.md` ;
- les titres de partie (1., 2., …) sont en Arial Black, gras, du même bleu marine ;
- le texte est en Times New Roman, noir ;
- en mode sombre, les titres passent en bleu clair (`#8DB4F0`) et le texte reste clair, pour rester lisibles.

Algerian est une police installée avec Microsoft Office : elle ne peut pas être intégrée au site. Sur un appareil qui ne l'a pas (téléphone, Mac), le titre s'affiche en Times New Roman, ou en police à empattements par défaut.

**Motif de fond.** La zone de contenu porte un motif discret, répété en mosaïque en tuiles de 512 px. Il est tiré de `motif-fond.png` (2048 px, 3,8 Mo) en deux versions allégées de 1024 px dont l'opacité est intégrée à l'image : `motif-fond-clair.png` (7 %) et `motif-fond-sombre.png` (4 %). Le motif est posé directement en fond de la zone de contenu, sans calque : un calque superposé empêchait de cliquer sur les leçons dans le menu du téléphone. La barre du haut et le pied de page ne sont pas concernés.

**Téléphone et ordinateur.** Sur téléphone, le logo du menu latéral est posé sur la même pastille que dans la barre, et les titres sont un peu réduits pour rester lisibles sur un écran étroit. Sur ordinateur, les 10 onglets passent sur deux lignes quand ils ne tiennent pas sur une seule, au lieu d'être coupés après L7.

**Animation du changement de thème.** Au clic, la nouvelle couleur descend du haut de l'écran jusqu'en bas, comme un rideau, en 0,6 seconde. Le script `docs/javascripts/theme-curtain.js` s'en charge, déclaré par `extra_javascript` :

- il retarde le clic sur la bascule de Material, puis fait le changement de thème dans `document.startViewTransition()` ;
- la nouvelle page apparaît avec une animation `clip-path`, de `inset(0 0 100% 0)` à `inset(0 0 0 0)` ;
- si le navigateur ne gère pas `startViewTransition`, un calque de la nouvelle couleur descend sur la page, puis le thème change et le calque s'efface ;
- si `prefers-reduced-motion` est activé, le thème change sans animation.

La bascule reste celle de Material, qui mémorise le choix clair/sombre d'une page à l'autre. Le rideau utilise les couleurs de la palette ci-dessus.

## 10. Exigences

**Fonctionnelles**
- F1 : une barre d'onglets avec Accueil, les 8 leçons et le Bilan final.
- F2 : chaque page de leçon respecte le canevas de la section 5, dans l'ordre.
- F3 : une recherche plein texte sur tout le site.
- F4 : les notations O(1), O(log n), O(n²), etc. s'affichent correctement.
- F5 : la page d'accueil montre l'avancement des leçons.

**Non fonctionnelles**
- N1 : aucune base de données, aucun serveur à maintenir, aucun coût.
- N2 : lisible sur ordinateur et sur téléphone.
- N3 : apparence sobre, celle du thème par défaut, sans personnalisation graphique poussée.
- N4 : ajouter le contenu d'une semaine ne demande que de modifier un fichier `.md`.
- N5 : le site se construit sans erreur avec `mkdocs build --strict`.

## 11. Étapes de réalisation

1. **Installation :** créer le dossier, un environnement virtuel Python, installer `mkdocs-material`.
2. **Squelette :** créer `mkdocs.yml`, `requirements.txt`, `.gitignore`, `README.md` et l'arborescence `docs/`.
3. **Pages :** créer l'accueil, les 8 pages de leçon avec le canevas vide et le bilan final.
4. **Test local :** lancer `mkdocs serve` et vérifier les onglets sur `http://127.0.0.1:8000`.
5. **Git :** initialiser le dépôt, premier commit, créer le dépôt sur GitHub et pousser.
6. **Publication :** régler une fois *Settings > Pages > Source : GitHub Actions* sur GitHub, puis vérifier dans l'onglet *Actions* que la publication a réussi et ouvrir l'adresse `https://<compte>.github.io/portfolio-alc2101/`.
7. **Contenu Leçon 1 :** l'étudiant rédige la page de la leçon 1.
8. **Remise :** déposer le lien du site sur la plateforme UVCI.

**Commandes utiles (Windows, terminal de VS Code) :**

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
mkdocs serve          # aperçu local
mkdocs build --strict # vérification
git push              # publication automatique sur GitHub Pages
```

## 12. Routine de mise à jour hebdomadaire

Chaque fin de semaine, après le devoir de la leçon :
1. ouvrir `docs/lecons/lecon-0N.md` ;
2. remplir les quatre parties et la déclaration d'usage de l'IA ;
3. mettre à jour le statut de la leçon sur la page d'accueil ;
4. vérifier avec `mkdocs serve` ;
5. `git add .`, `git commit -m "Leçon N : mise à jour du portfolio"`, `git push` ;
6. vérifier dans l'onglet *Actions* de GitHub que la publication automatique a réussi.

Compter environ 20 minutes, ce qui correspond à l'étape 6 du cycle d'une leçon présenté par le prof.

## 13. Critères de validation

- [ ] Le site s'ouvre en ligne avec une adresse publique.
- [ ] Les 10 onglets sont présents et dans le bon ordre.
- [ ] Chaque titre de page reprend le nom complet de la leçon.
- [ ] Chaque page de leçon contient les 4 parties du canevas et la déclaration d'usage de l'IA.
- [ ] La page Bilan final contient les 4 questions.
- [ ] `mkdocs build --strict` passe sans erreur ni avertissement.
- [ ] Le site s'affiche correctement sur téléphone.
- [ ] Le contenu personnel est rédigé par l'étudiant.

## 14. Consigne pour l'assistant de code dans VS Code

> Lis `CAHIER_DES_CHARGES.md`. Réalise les étapes 1 à 4 de la section 11 : crée la structure du projet, la configuration `mkdocs.yml` de la section 9 et toutes les pages avec le canevas vide. Ne rédige aucun contenu personnel dans les quatre parties du canevas : laisse les zones à compléter. Arrête-toi après le test local et explique-moi comment vérifier les onglets.
