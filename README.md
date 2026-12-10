# Portfolio ALC2101 · Algorithmique et complexité

Portfolio évolutif (MkDocs + Material for MkDocs). Le contenu se trouve dans `docs/`, un fichier `.md` par page.

## Lancer le site en local (Windows, terminal de VS Code)

```powershell
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
mkdocs serve
```

Puis ouvrir <http://127.0.0.1:8000>.

Vérifier que le site se construit sans avertissement :

```powershell
mkdocs build --strict
```

## Publier sur GitHub Pages

La publication est automatique. À chaque `git push` sur la branche `main`, GitHub Actions construit le site avec `mkdocs build --strict` et le met en ligne (fichier `.github/workflows/publier.yml`) :

```powershell
git add .
git commit -m "Leçon N : mise à jour du portfolio"
git push
```

Le suivi de chaque publication se trouve dans l'onglet **Actions** du dépôt GitHub.

## Ajouter une leçon

Ouvrir `docs/lecons/lecon-0N.md`, remplir les quatre parties et la déclaration d'usage de l'IA, puis mettre à jour le statut sur `docs/index.md`. Une copie vierge du canevas se trouve dans `docs/modeles/modele-lecon.md`.
