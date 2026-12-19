# Sprint Sankey

**English** | [Français](README.fr.md) | [Nederlands](README.nl.md)

Two tools to read a sprint as a Sankey diagram:

- **`sankey_png.py`**: a Python module that draws the diagram of a sprint as a PNG;
- **[`tutorial/`](tutorial/)**: 18 sprints to diagnose, for scrum masters. Download a PDF
  ([English](tutorial/sankey-tutorial.en.pdf), [French](tutorial/sankey-tutorial.fr.pdf),
  [Dutch](tutorial/sankey-tutorial.nl.pdf)) or open `tutorial/index.html` in a browser, offline.

![Example](examples/sprint.en.png)

## Installation

Python 3.12 or later. The only dependency is Pillow.

```
pip install git+https://github.com/Foxugly/sankey
```

## Usage

From the command line:

```
python -m sankey_png examples/sprint.en.json -o sprint.png
```

In Python:

```python
from sankey_png import save_png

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

`png_bytes(data)` returns the PNG in memory (HTTP response, PowerPoint) and `render(data)` the Pillow image.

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

- The entry status is taken at the start of the sprint for a planned ticket, when it was added for an added one.
- `removed` (taken out of the sprint) is drawn with “Not completed”.
- Without `count`, you can give one line per ticket: identical lines add up.
- Totals are calculated; do not provide them.

### Replaceable texts (`labels`)

| Key | Default text in English |
|---|---|
| `entry`, `origin`, `outcome`, `end` | Status on entry, Origin, Outcome, Status at the end |
| `planned`, `added` | Planned at start, Added during sprint |
| `done`, `not_done` | Completed, Not completed |

## Options

| Python | Command | Default | Effect |
|---|---|---|---|
| `width` | `--width` | 1040 | Width in points; widened if the texts do not fit. The height is automatic. |
| `scale` | `--scale` | 2 | Pixels per point: 1040 × 2 = 2080 pixels wide. |
| `font` | `--font` | Segoe UI, else DejaVu, Liberation or Arial | Path of a `.ttf` file. |

## Full example

[`examples/sprint.en.json`](examples/sprint.en.json) describes 20 tickets and gives the image above. Its
first group reads: “8 tickets that entered in To Do, planned at the start, completed, in Done at the end”.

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
```

The cases are in `tutorial/cases.mjs` and their texts in `tutorial/locales/`. Do not edit the `index*.html`
files: they are generated.

## License

[MIT](LICENSE). The tutorial pages include [Bootstrap](https://getbootstrap.com/) 5.3.3 ([MIT](tutorial/vendor/bootstrap.LICENSE)).
