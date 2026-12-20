# Sprint charts

[English](README.md) | **Français** | [Nederlands](README.nl.md)

Deux outils pour lire un sprint dans un graphique :

- **`sprint_charts.py`** : un module Python qui dessine un sprint en PNG, en diagramme de Sankey ou en matrice de statuts ;
- **[`tutorial/`](tutorial/)** : 18 sprints à diagnostiquer d'après les deux graphiques, pour les scrum masters. Téléchargez un PDF
  ([français](tutorial/sankey-tutorial.fr.pdf), [anglais](tutorial/sankey-tutorial.en.pdf),
  [néerlandais](tutorial/sankey-tutorial.nl.pdf)) ou ouvrez `tutorial/index.fr.html` dans un navigateur, hors ligne.

Les mêmes données donnent les deux graphiques :

- **Sankey** : d'où viennent les tickets, et où ils finissent.

  ![Diagramme de Sankey](examples/sprint.fr.png)

- **Matrice** : le statut à l'entrée (lignes) face au statut à la fin (colonnes). La diagonale encadrée contient les
  tickets qui finissent dans leur statut d'entrée : en rouge si ce n'est pas un statut terminé. Toutes les autres
  cases sont vertes, y compris les retours en arrière dans le workflow (à gauche de la diagonale). Plus la case est
  foncée, plus il y a de tickets.

  ![Matrice de statuts](examples/sprint.fr.matrix.png)

## Installation

Python 3.12 ou plus récent. La seule dépendance est Pillow.

```
pip install git+https://github.com/Foxugly/sprint-charts
```

## Utilisation

En ligne de commande :

```
python -m sprint_charts examples/sprint.fr.json -o sprint.png
python -m sprint_charts examples/sprint.fr.json -o matrix.png --chart matrix
```

En Python :

```python
from sprint_charts import save_png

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

Ajoutez `chart="matrix"` pour la matrice. `png_bytes(data)` rend le PNG en mémoire (réponse HTTP, PowerPoint) et `render(data)` l'image Pillow.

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
| `moved` | Même statut à la fin, mais a-t-il changé entre-temps ? (facultatif) | `true`, `false` (par défaut) |

- Le statut d'entrée est pris au début du sprint pour un ticket prévu, au moment de l'ajout pour un ticket ajouté.
- `removed` (retiré du sprint) est dessiné avec « Non terminés ».
- `moved` n'apparaît que dans la matrice, sous « de retour ». Il est sans effet si `entry` et `end` diffèrent.
- Sans `count`, on peut donner une ligne par ticket : les lignes identiques s'additionnent.
- Les totaux sont calculés, il ne faut pas les fournir.

### Textes remplaçables (`labels`)

| Clé | Texte par défaut en français |
|---|---|
| `entry`, `origin`, `outcome`, `end` | Statut à l'entrée, Origine, Résultat, Statut à la fin |
| `planned`, `added` | Prévus au début, Ajoutés en cours |
| `done`, `not_done` | Terminés, Non terminés |
| `total`, `moved` | Total, de retour (matrice) |

## Options

| Python | Commande | Défaut | Effet |
|---|---|---|---|
| `chart` | `--chart` | `sankey` | Graphique à dessiner : `sankey` ou `matrix`. |
| `width` | `--width` | 1040 | Largeur en points ; élargie si les textes ne tiennent pas. La hauteur est automatique. |
| `scale` | `--scale` | 2 | Pixels par point : 1040 × 2 = 2080 pixels de large. |
| `font` | `--font` | Segoe UI, sinon DejaVu, Liberation ou Arial | Chemin d'un fichier `.ttf`. |

## Exemple complet

[`examples/sprint.fr.json`](examples/sprint.fr.json) décrit 20 tickets et donne les images ci-dessus. Son premier
groupe se lit : « 8 tickets entrés en To Do, prévus au début, terminés, en Done à la fin ».

## Lire un sprint dans Jira

[`examples/jira_sprint.py`](examples/jira_sprint.py) est un exemple qui lit un sprint dans Jira et écrit le fichier
JSON. Il ne fait que lire, et ne demande rien d'autre que Python. 42 est l'identifiant du sprint :

```
export JIRA_TOKEN=...
export JIRA_EMAIL=me@example.com
python examples/jira_sprint.py https://example.atlassian.net 42 -o sprint.json
python -m sprint_charts sprint.json --chart matrix
```

- **Jira Cloud** : un jeton d'API dans `JIRA_TOKEN` et votre adresse e-mail dans `JIRA_EMAIL`.
- **Jira Data Center** : un jeton d'accès personnel dans `JIRA_TOKEN`, sans `JIRA_EMAIL`.

La JQL choisit les tickets candidats ; l'historique de chaque ticket dit ensuite s'il était dans le sprint, depuis
quand, et avec quel statut. Par défaut, c'est `sprint = 42`, sans les sous-tâches. **Cette JQL ne trouve pas les
tickets retirés du sprint** : donnez-en une plus large pour les avoir aussi.

```
--jql "project = ABC AND updated >= 2026-12-01 AND issuetype in standardIssueTypes()"
```

- Un ticket est terminé si son statut à la fin du sprint est dans la catégorie « Done » de Jira. Le rapport de sprint
  de Jira regarde plutôt la dernière colonne du tableau : les deux peuvent donc différer.
- Les tickets déjà terminés en entrant dans le sprint sont laissés de côté.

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
(cd site && npm ci && npm run build)   # le site web, dans _site/
```

Les cas sont dans `tutorial/cases.mjs` et leurs textes dans `tutorial/locales/`. Ne modifiez pas les fichiers
`index*.html` : ils sont générés.

## Licence

[MIT](LICENSE). Les pages du tutoriel contiennent [Bootstrap](https://getbootstrap.com/) 5.3.3 ([MIT](tutorial/vendor/bootstrap.LICENSE)).
