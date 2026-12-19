# Sprint Sankey

[English](README.md) | **Français** | [Nederlands](README.nl.md)

Deux outils pour lire un sprint dans un diagramme de Sankey :

- **`sankey_png.py`** : un module Python qui dessine le diagramme d'un sprint en PNG ;
- **[`tutorial/`](tutorial/)** : 18 sprints à diagnostiquer, pour les scrum masters. Téléchargez un PDF
  ([français](tutorial/sankey-tutorial.fr.pdf), [anglais](tutorial/sankey-tutorial.en.pdf),
  [néerlandais](tutorial/sankey-tutorial.nl.pdf)) ou ouvrez `tutorial/index.fr.html` dans un navigateur, hors ligne.

![Exemple](examples/sprint.fr.png)

## Installation

Python 3.12 ou plus récent. La seule dépendance est Pillow.

```
pip install git+https://github.com/Foxugly/sankey
```

## Utilisation

En ligne de commande :

```
python -m sankey_png examples/sprint.fr.json -o sprint.png
```

En Python :

```python
from sankey_png import save_png

save_png(
    {
        "title": "Sprint 42",
        "language": "fr",
        "statuses": {"To Do": "todo", "In Progress": "in_progress", "Done": "done"},
        "groups": [
            {"entry": "To Do", "origin": "planned", "outcome": "done", "end": "Done", "count": 8},
            {"entry": "To Do", "origin": "added", "outcome": "not_done", "end": "In Progress", "count": 3},
        ],
    },
    "sprint.png",
)
```

`png_bytes(data)` rend le PNG en mémoire (réponse HTTP, PowerPoint) et `render(data)` l'image Pillow.

## Données à fournir

| Champ | Obligatoire | Contenu |
|---|:--:|---|
| `statuses` | oui | Tous les statuts utilisés, **dans l'ordre du workflow**, chacun avec sa catégorie : `todo`, `in_progress` ou `done`. La catégorie donne la couleur, l'ordre donne la position. |
| `groups` | oui | Les tickets, regroupés par parcours identique (voir ci-dessous). |
| `title` | non | Titre au-dessus du diagramme. |
| `language` | non | Langue des textes fixes : `en` (par défaut), `fr` ou `nl`. |
| `labels` | non | Textes fixes à remplacer (voir ci-dessous). |

### Un groupe

Un groupe réunit les tickets qui ont les quatre mêmes réponses :

| Champ | Question | Valeurs |
|---|---|---|
| `entry` | Quel était son statut en entrant dans le sprint ? | un nom de `statuses` |
| `origin` | Prévu au début, ou ajouté en cours de sprint ? | `planned`, `added` |
| `outcome` | Comment a-t-il fini ? | `done`, `not_done`, `removed` |
| `end` | Quel était son statut à la fin du sprint ? | un nom de `statuses` |
| `count` | Combien de tickets ? | entier ≥ 1 ; 1 si absent |

- Le statut d'entrée est pris au début du sprint pour un ticket prévu, au moment de l'ajout pour un ticket ajouté.
- `removed` (retiré du sprint) est dessiné avec « Non terminés ».
- Sans `count`, on peut donner une ligne par ticket : les lignes identiques s'additionnent.
- Les totaux sont calculés, il ne faut pas les fournir.

### Textes remplaçables (`labels`)

| Clé | Texte par défaut en français |
|---|---|
| `entry`, `origin`, `outcome`, `end` | Statut à l'entrée, Origine, Résultat, Statut à la fin |
| `planned`, `added` | Prévus au début, Ajoutés en cours |
| `done`, `not_done` | Terminés, Non terminés |

## Options

| Python | Commande | Défaut | Effet |
|---|---|---|---|
| `width` | `--width` | 1040 | Largeur en points ; élargie si les textes ne tiennent pas. La hauteur est automatique. |
| `scale` | `--scale` | 2 | Pixels par point : 1040 × 2 = 2080 pixels de large. |
| `font` | `--font` | Segoe UI, sinon DejaVu, Liberation ou Arial | Chemin d'un fichier `.ttf`. |

## Exemple complet

[`examples/sprint.fr.json`](examples/sprint.fr.json) décrit 20 tickets et donne l'image ci-dessus. Son premier
groupe se lit : « 8 tickets entrés en To Do, prévus au début, terminés, en Done à la fin ».

## Erreurs

Une donnée invalide lève `ValueError` en nommant le groupe fautif, et aucun fichier n'est écrit :

```
Error: groups, item 3: end 'In Progres' is unknown, expected one of To Do, In Progress, In Test, Done
```

## Développement

```
pip install -e .
python -m unittest discover tests
node tutorial/build.mjs      # contrôle les cas et leurs traductions, reconstruit les trois pages
bash tutorial/build.sh       # idem, plus les PDF (Windows : Git Bash et Edge)
```

Les cas sont dans `tutorial/cases.mjs` et leurs textes dans `tutorial/locales/`. Ne modifiez pas les fichiers
`index*.html` : ils sont générés.

## Licence

[MIT](LICENSE). Les pages du tutoriel contiennent [Bootstrap](https://getbootstrap.com/) 5.3.3 ([MIT](tutorial/vendor/bootstrap.LICENSE)).
