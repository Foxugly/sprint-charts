# Sprint charts

[English](README.md) | [Français](README.fr.md) | **Nederlands**

Twee hulpmiddelen om een sprint in een grafiek te lezen:

- **`sprint_charts.py`**: een Python-module die een sprint als PNG tekent, als Sankey-diagram of als statusmatrix;
- **[`tutorial/`](tutorial/)**: 18 sprints om te diagnosticeren aan de hand van beide grafieken, voor scrum masters. Download een pdf
  ([Nederlands](tutorial/sankey-tutorial.nl.pdf), [Engels](tutorial/sankey-tutorial.en.pdf),
  [Frans](tutorial/sankey-tutorial.fr.pdf)) of open `tutorial/index.nl.html` in een browser, offline.

Dezelfde gegevens geven beide grafieken:

- **Sankey**: waar de tickets vandaan komen en waar ze eindigen.

  ![Sankey-diagram](examples/sprint.nl.png)

- **Matrix**: de status bij binnenkomst (rijen) tegenover de status aan het einde (kolommen). De omkaderde diagonaal
  bevat de tickets die eindigen in de status waarin ze binnenkwamen: rood als dat geen afgeronde status is. Alle
  andere cellen zijn groen, ook stappen terug in de workflow (links van de diagonaal). Hoe donkerder de cel, hoe
  meer tickets.

  ![Statusmatrix](examples/sprint.nl.matrix.png)

## Installatie

Python 3.12 of nieuwer. De enige afhankelijkheid is Pillow.

```
pip install git+https://github.com/Foxugly/sprint-charts
```

## Gebruik

Op de opdrachtregel:

```
python -m sprint_charts examples/sprint.nl.json -o sprint.png
python -m sprint_charts examples/sprint.nl.json -o matrix.png --chart matrix
```

In Python:

```python
from sprint_charts import save_png

save_png(
    {
        "title": "Sprint 42",
        "language": "nl",
        "statuses": {"To Do": "todo", "In Progress": "in_progress", "Done": "done"},
        "groups": [
            {"entry": "To Do", "origin": "planned", "outcome": "done", "end": "Done", "count": 8},
            {"entry": "To Do", "origin": "added", "outcome": "not_done", "end": "In Progress", "count": 3},
        ],
    },
    "sprint.png",
)
```

Voeg `chart="matrix"` toe voor de matrix. `png_bytes(data)` geeft de PNG in het geheugen terug (HTTP-antwoord, PowerPoint) en `render(data)` de Pillow-afbeelding.

## Invoer

| Veld | Verplicht | Inhoud |
|---|:--:|---|
| `statuses` | ja | Alle gebruikte statussen, **in de volgorde van de workflow**, elk met zijn categorie: `todo`, `in_progress` of `done`. De categorie bepaalt de kleur, de volgorde bepaalt de plaats. |
| `groups` | ja | De tickets, gegroepeerd per identiek traject (zie hieronder). |
| `title` | nee | Titel boven het diagram. |
| `language` | nee | Taal van de vaste teksten: `en` (standaard), `fr` of `nl`. |
| `labels` | nee | Vaste teksten die u wilt vervangen (zie hieronder). |

### Een groep

Een groep bevat de tickets met dezelfde vier antwoorden:

| Veld | Vraag | Waarden |
|---|---|---|
| `entry` | Wat was de status bij binnenkomst in de sprint? | een naam uit `statuses` |
| `origin` | Gepland bij de start, of toegevoegd tijdens de sprint? | `planned`, `added` |
| `outcome` | Hoe is het afgelopen? | `done`, `not_done`, `removed` |
| `end` | Wat was de status aan het einde van de sprint? | een naam uit `statuses` |
| `count` | Hoeveel tickets? | geheel getal ≥ 1; 1 indien afwezig |
| `moved` | Dezelfde status aan het einde, maar tussendoor veranderd? (optioneel) | `true`, `false` (standaard) |

- De status bij binnenkomst is die bij de start van de sprint voor een gepland ticket, en die op het moment van toevoegen voor een toegevoegd ticket.
- `removed` (uit de sprint gehaald) wordt bij ‘Niet afgerond’ getekend.
- `moved` is alleen zichtbaar in de matrix, als ‘terug’. Het heeft geen effect als `entry` en `end` verschillen.
- Zonder `count` kunt u één regel per ticket geven: identieke regels worden opgeteld.
- De totalen worden berekend; geef ze niet op.

### Vervangbare teksten (`labels`)

| Sleutel | Standaardtekst in het Nederlands |
|---|---|
| `entry`, `origin`, `outcome`, `end` | Status bij binnenkomst, Herkomst, Resultaat, Status aan het einde |
| `planned`, `added` | Gepland bij de start, Later toegevoegd |
| `done`, `not_done` | Afgerond, Niet afgerond |
| `total`, `moved` | Totaal, terug (matrix) |

## Opties

| Python | Opdracht | Standaard | Effect |
|---|---|---|---|
| `chart` | `--chart` | `sankey` | Te tekenen grafiek: `sankey` of `matrix`. |
| `width` | `--width` | 1040 | Breedte in punten; breder als de teksten niet passen. De hoogte is automatisch. |
| `scale` | `--scale` | 2 | Pixels per punt: 1040 × 2 = 2080 pixels breed. |
| `font` | `--font` | Segoe UI, anders DejaVu, Liberation of Arial | Pad naar een `.ttf`-bestand. |

## Volledig voorbeeld

[`examples/sprint.nl.json`](examples/sprint.nl.json) beschrijft 20 tickets en geeft de afbeeldingen hierboven. De
eerste groep leest u als: ‘8 tickets binnengekomen in To Do, gepland bij de start, afgerond, aan het einde in Done’.

## Een sprint uit Jira lezen

[`examples/jira_sprint.py`](examples/jira_sprint.py) is een voorbeeld dat een sprint uit Jira leest en het
JSON-bestand schrijft. Het leest alleen, en heeft niets anders nodig dan Python. 42 is de id van de sprint:

```
export JIRA_TOKEN=...
export JIRA_EMAIL=me@example.com
python examples/jira_sprint.py https://example.atlassian.net 42 -o sprint.json
python -m sprint_charts sprint.json --chart matrix
```

- **Jira Cloud**: een API-token in `JIRA_TOKEN` en uw e-mailadres in `JIRA_EMAIL`.
- **Jira Data Center**: een persoonlijk toegangstoken in `JIRA_TOKEN`, zonder `JIRA_EMAIL`.

De JQL kiest de kandidaat-tickets; de geschiedenis van elk ticket vertelt daarna of het in de sprint zat, sinds
wanneer en met welke status. Standaard is dat `sprint = 42`, zonder subtaken. **Die JQL vindt de tickets niet die uit
de sprint zijn gehaald**: geef een ruimere op om ook die te krijgen.

```
--jql "project = ABC AND updated >= 2026-12-01 AND issuetype in standardIssueTypes()"
```

- Een ticket is afgerond als zijn status aan het einde van de sprint in de categorie ‘Done’ van Jira zit. Het
  sprintrapport van Jira kijkt naar de laatste kolom van het bord: de twee kunnen dus verschillen.
- Tickets die al afgerond waren toen ze in de sprint kwamen, worden weggelaten.

## Fouten

Ongeldige gegevens geven een `ValueError` die de foute groep noemt, en er wordt geen bestand geschreven:

```
Error: groups, item 3: end 'In Progres' is unknown, expected one of To Do, In Progress, In Test, Done
```

## Ontwikkeling

```
pip install -e .
python -m unittest discover tests
node tutorial/build.mjs      # controleert de cases en hun vertalingen, bouwt de drie pagina's opnieuw
bash tutorial/build.sh       # idem, plus de pdf's (Windows: Git Bash en Edge)
(cd site && npm ci && npm run build)   # de website, in _site/
```

De cases staan in `tutorial/cases.mjs` en hun teksten in `tutorial/locales/`. Wijzig de bestanden `index*.html`
niet: ze worden gegenereerd.

## Licentie

[MIT](LICENSE). De pagina's van de tutorial bevatten [Bootstrap](https://getbootstrap.com/) 5.3.3 ([MIT](tutorial/vendor/bootstrap.LICENSE)).
