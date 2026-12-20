# Sprint charts

**English** | [Français](README.fr.md) | [Nederlands](README.nl.md)

Two tools to read a sprint in a chart:

- **`sprint_charts.py`**: a Python module that draws a sprint as a PNG, as a Sankey diagram or as a status matrix;
- **[`tutorial/`](tutorial/)**: 18 sprints to diagnose from both charts, for scrum masters. Download a PDF
  ([English](tutorial/sankey-tutorial.en.pdf), [French](tutorial/sankey-tutorial.fr.pdf),
  [Dutch](tutorial/sankey-tutorial.nl.pdf)) or open `tutorial/index.html` in a browser, offline.

The same data gives both charts:

- **Sankey**: where the tickets come from, and where they end up.

  ![Sankey diagram](examples/sprint.en.png)

- **Matrix**: the status on entry (rows) against the status at the end (columns). The outlined diagonal holds the
  tickets that end in the status in which they entered: red if it is not a done status. All other cells are green,
  including moves back in the workflow (left of the diagonal). The darker the cell, the more tickets.

  ![Status matrix](examples/sprint.en.matrix.png)

## Installation

Python 3.12 or later. The only dependency is Pillow.

```
pip install git+https://github.com/Foxugly/sprint-charts
```

## Usage

From the command line:

```
python -m sprint_charts examples/sprint.en.json -o sprint.png
python -m sprint_charts examples/sprint.en.json -o matrix.png --chart matrix
```

In Python:

```python
from sprint_charts import save_png

save_png(
    {
        "title": "Sprint 42",
        "statuses": {"To Do": "todo", "In Progress": "in_progress", "Done": "done"},
        "groups": [
            {"entry": "To Do", "origin": "planned", "outcome": "done", "end": "Done", "count": 8},
            {"entry": "To Do", "origin": "added", "outcome": "not_done", "end": "In Progress", "count": 3},
        ],
    },
    "sprint.png",
)
```

Add `chart="matrix"` for the matrix. `png_bytes(data)` returns the PNG in memory (HTTP response, PowerPoint) and `render(data)` the Pillow image.

## Input

| Field | Required | Content |
|---|:--:|---|
| `statuses` | yes | All the statuses used, **in workflow order**, each with its category: `todo`, `in_progress` or `done`. The category gives the colour, the order gives the position. |
| `groups` | yes | The tickets, grouped by identical path (see below). |
| `title` | no | Title above the diagram. |
| `language` | no | Language of the fixed texts: `en` (default), `fr` or `nl`. |
| `labels` | no | Fixed texts to replace (see below). |

### A group

A group holds the tickets that share the same four answers:

| Field | Question | Values |
|---|---|---|
| `entry` | What was its status when it entered the sprint? | a name from `statuses` |
| `origin` | Planned at the start, or added during the sprint? | `planned`, `added` |
| `outcome` | How did it end? | `done`, `not_done`, `removed` |
| `end` | What was its status at the end of the sprint? | a name from `statuses` |
| `count` | How many tickets? | whole number ≥ 1; 1 if absent |
| `moved` | Same status at the end, but did it change in between? (optional) | `true`, `false` (default) |

- The entry status is taken at the start of the sprint for a planned ticket, when it was added for an added one.
- `removed` (taken out of the sprint) is drawn with “Not completed”.
- `moved` only shows in the matrix, as “came back”. It has no effect if `entry` and `end` differ.
- Without `count`, you can give one line per ticket: identical lines add up.
- Totals are calculated; do not provide them.

### Replaceable texts (`labels`)

| Key | Default text in English |
|---|---|
| `entry`, `origin`, `outcome`, `end` | Status on entry, Origin, Outcome, Status at the end |
| `planned`, `added` | Planned at start, Added during sprint |
| `done`, `not_done` | Completed, Not completed |
| `total`, `moved` | Total, came back (matrix) |

## Options

| Python | Command | Default | Effect |
|---|---|---|---|
| `chart` | `--chart` | `sankey` | Chart to draw: `sankey` or `matrix`. |
| `width` | `--width` | 1040 | Width in points; widened if the texts do not fit. The height is automatic. |
| `scale` | `--scale` | 2 | Pixels per point: 1040 × 2 = 2080 pixels wide. |
| `font` | `--font` | Segoe UI, else DejaVu, Liberation or Arial | Path of a `.ttf` file. |

## Full example

[`examples/sprint.en.json`](examples/sprint.en.json) describes 20 tickets and gives the images above. Its
first group reads: “8 tickets that entered in To Do, planned at the start, completed, in Done at the end”.

## Reading a sprint from Jira

[`examples/jira_sprint.py`](examples/jira_sprint.py) is an example that reads a sprint from Jira and writes the JSON
file. It only reads, and needs nothing but Python. 42 is the sprint id:

```
export JIRA_TOKEN=...
export JIRA_EMAIL=me@example.com
python examples/jira_sprint.py https://example.atlassian.net 42 -o sprint.json
python -m sprint_charts sprint.json --chart matrix
```

- **Jira Cloud**: an API token in `JIRA_TOKEN` and your e-mail address in `JIRA_EMAIL`.
- **Jira Data Center**: a personal access token in `JIRA_TOKEN`, without `JIRA_EMAIL`.

The JQL selects the candidate tickets; the history of each ticket then tells whether it was in the sprint, since
when, and with which status. By default it is `sprint = 42`, without sub-tasks. **That JQL does not find the tickets
removed from the sprint**: give a wider one to get them too.

```
--jql "project = ABC AND updated >= 2026-12-01 AND issuetype in standardIssueTypes()"
```

- A ticket is completed if its status at the end of the sprint is in Jira's “Done” category. Jira's sprint report
  looks at the last column of the board instead, so the two can differ.
- Tickets already done when they entered the sprint are left out.

## Errors

Invalid data raises `ValueError` naming the faulty group, and no file is written:

```
Error: groups, item 3: end 'In Progres' is unknown, expected one of To Do, In Progress, In Test, Done
```

## Development

```
pip install -e .
python -m unittest discover tests
node tutorial/build.mjs      # checks the cases and their translations, rebuilds the three pages
bash tutorial/build.sh       # same, plus the PDFs (Windows: Git Bash and Edge)
(cd site && npm ci && npm run build)   # the website, in _site/
```

The cases are in `tutorial/cases.mjs` and their texts in `tutorial/locales/`. Do not edit the `index*.html`
files: they are generated.

## License

[MIT](LICENSE). The tutorial pages include [Bootstrap](https://getbootstrap.com/) 5.3.3 ([MIT](tutorial/vendor/bootstrap.LICENSE)).
