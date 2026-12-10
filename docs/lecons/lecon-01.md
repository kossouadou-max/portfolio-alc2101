# Leçon 1 : Preuve et complexité algorithmique

**Semaine du :** 07/12/2026 · **Dernière mise à jour :** 09/12/2026

## 1. Journal d’apprentissage réflexif

Cette première semaine, j’ai découvert les bases de la preuve et de la complexité : le variant, qui montre qu’une boucle se termine, l’invariant, qui prouve qu’un algorithme donne le bon résultat, la trace d’une boucle faite à la main, la notation O et la différence entre les classes de problèmes P et NP.

Ma première réussite a été d’installer le compilateur C sur mon ordinateur et d’exécuter mon premier programme, malgré une installation coupée en plein milieu et un chemin à ajouter dans les paramètres de Windows. J’ai aussi compris pourquoi une boucle qui divise n par 2 ne fait que 6 tours pour n = 100 : c’est à ce moment que O(log n) a pris du sens pour moi.

Le début a pourtant été difficile. Je ne voyais pas à quoi servait un variant, et mes premières traces étaient fausses. Pour la première boucle, j’ai d’abord annoncé 50 tours, puis 7 au lieu de 6. Pour la seconde, j’en ai compté 6 au lieu de 7. Depuis, j’écris le test de la condition à chaque ligne de mes traces.

Je me sens un peu submergé : mon inscription a été tardive et je n’ai pas pu suivre les visioconférences du cours. Heureusement, les vidéos enregistrées du cours m’ont permis de rattraper l’essentiel. Chaque partie de la leçon renvoyait aussi vers la playlist YouTube [« Analyse d’algorithme : complexité et preuve »](https://www.youtube.com/watch?v=4nkThc2VMkg&list=PLKGPGznq6a-W_WS9D57IYbyXuFiTe_2B2&index=1) de la chaîne MOOC NSI : Numérique et Sciences Informatiques, où Jean-Marc Vincent explique les notions très clairement. Je l’ai suivie pour :

1. la complexité d’algorithme (vidéos 1 à 4) : introduction et schéma algorithmique, calcul de la complexité, ordres de grandeur et analyse d’un algorithme ;
2. la preuve d’algorithme (vidéos 5 à 7) : terminaison et correction.

Pour la classification des problèmes (P, NP et réduction polynomiale), je me suis appuyé sur le support de cours.

Je compte m’organiser pour ne plus prendre de retard.

## 2. Synthèse personnelle des concepts clés

Prouver un algorithme, c’est montrer par un raisonnement, et pas seulement avec des tests, qu’il s’arrête toujours et qu’il donne le bon résultat pour toutes les entrées possibles. Des tests ne vérifient que quelques cas, alors qu’une preuve les couvre tous.

Le variant sert à prouver qu’une boucle s’arrête. C’est un nombre entier qui diminue à chaque tour sans jamais devenir négatif, comme un compte à rebours. L’invariant sert à prouver que le résultat est juste. C’est une propriété vraie avant la boucle, qui le reste à chaque tour, et qui donne le résultat attendu à la sortie. Les deux réunis forment la correction totale.

O(n) veut dire que le temps de calcul grandit au même rythme que la quantité de données : deux fois plus de données, deux fois plus de temps. O(log n) est bien meilleur, parce qu’on divise le problème par deux à chaque étape. Pour 100 éléments, une boucle de ce type ne fait que 6 tours, et pour un million, environ 20.

Un problème est dans P si on sait le résoudre rapidement, en temps polynomial, comme trier une liste. Il est dans NP si on sait au moins vérifier rapidement une solution qu’on nous donne, même si la trouver peut être très long. Le sudoku en est un bon exemple : vérifier une grille remplie est facile, la remplir l’est beaucoup moins.

## 3. Application pratique dans mon contexte

Je travaille chez IVOSPHERE, où je développe une application web de gestion de stock pour nos deux boutiques de Marcory. Cette leçon m’a fait regarder ce code autrement.

Le premier exemple est la caisse journalière. Le calcul du total des ventes de la journée est une boucle qui ajoute chaque vente au total. Son invariant est simple à formuler : « avant la vente i, le total contient la somme des ventes 1 à i−1 ». Il est vrai au départ (total à 0), reste vrai après chaque ajout et donne le chiffre de la journée à la fin. Je peux donc démontrer que le total est juste, au lieu de seulement le vérifier sur quelques journées.

Le second exemple est la recherche d’un produit. Quand un vendeur cherche un article, l’application parcourt la liste produit par produit : c’est une recherche en O(n). Avec quelques dizaines d’articles, ça ne se voit pas. Mais si le catalogue grandit, je pourrais trier les produits par code et utiliser une recherche dichotomique en O(log n), ou indexer les produits par leur code pour un accès presque immédiat. De la même façon, comparer les stocks des deux boutiques avec deux boucles imbriquées coûterait O(n²), alors qu’un index par code ramène la comparaison à O(n).

Cette leçon m’a appris à me demander combien coûte un traitement quand les données augmentent, et pas seulement s’il fonctionne aujourd’hui.

## 4. Auto-évaluation et métacognition

- **Ce que je maîtrise bien :** faire la trace d’une boucle à la main en testant la condition avant chaque tour, trouver le variant d’une boucle Tant que et justifier qu’elle se termine, et donner la complexité d’un algorithme simple (une boucle O(n), deux boucles imbriquées O(n²), une boucle qui divise par deux O(log n)).
- **Ce que je dois améliorer :** la rédaction complète d’une preuve par invariant, que je comprends mais que je n’écris pas encore seul sans hésiter ; le théorème maître pour les algorithmes récursifs ; la réduction polynomiale entre problèmes NP ; et surtout le langage C, où je pars d’un niveau faible alors que les TP des prochaines leçons se font en C.
- **Stratégie pour progresser :** refaire seul les exercices du TD 1 sans regarder la correction, écrire systématiquement une colonne « test de la condition » dans mes traces, revoir les vidéos de preuve d’algorithme avant la visio, poser mes questions sur le forum dès que je bloque, et consacrer une heure par jour au C avant la leçon 2.

| **Objectif de la leçon** | **Mon niveau** |
| --- | --- |
| Évaluer la complexité d’un algorithme | 70 % |
| Utiliser la notation O | 75 % |
| Prouver qu’un algorithme est correct | 55 % |
| Distinguer les classes de problèmes (P, NP) | 50 % |

## Déclaration d’usage de l’IA

- **Outil :** assistant conversationnel (Claude).
- **Pour quoi faire :** explications sur le variant, l’invariant et la notation O.
- **Ce que j’ai vérifié ou modifié :** j’ai refait les traces de boucle à la main, vérifié les informations de la playlist YouTube et corrigé plusieurs formulations.
- **Ce qui est entièrement de moi :** mon vécu de la semaine, mes difficultés, les acquis, mon ressenti, le contexte d’IVOSPHERE et mon Portfolio ALC2101.
