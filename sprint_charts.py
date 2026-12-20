"""
Draw a sprint as a PNG, as a Sankey diagram or as a status matrix. Needs Pillow only.

    from sprint_charts import save_png
    save_png(data, "sprint.png")
    save_png(data, "matrix.png", chart="matrix")

or, from the command line:

    python -m sprint_charts data.json -o sprint.png
    python -m sprint_charts data.json -o matrix.png --chart matrix

The input is described, with an example, in README.md.
"""

import argparse
import io
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

CHARTS = ("sankey", "matrix")
ORIGINS = ("planned", "added")
# Issues removed from the sprint were not completed either: they share the "not_done" node.
OUTCOMES = {"done": "done", "not_done": "not_done", "removed": "not_done"}
CATEGORIES = ("todo", "in_progress", "done")

COLORS = {
    "planned": "#2f7de1",
    "added": "#f0a202",
    "done": "#2e9d5b",
    "not_done": "#e07a1f",
    "todo": "#8a94a6",
    "in_progress": "#4a8fe0",
}
LABELS = {
    "en": {
        "entry": "Status on entry",
        "origin": "Origin",
        "outcome": "Outcome",
        "end": "Status at the end",
        "planned": "Planned at start",
        "added": "Added during sprint",
        "done": "Completed",
        "not_done": "Not completed",
        "total": "Total",
        "moved": "came back",
    },
    "fr": {
        "entry": "Statut à l'entrée",
        "origin": "Origine",
        "outcome": "Résultat",
        "end": "Statut à la fin",
        "planned": "Prévus au début",
        "added": "Ajoutés en cours",
        "done": "Terminés",
        "not_done": "Non terminés",
        "total": "Total",
        "moved": "de retour",
    },
    "nl": {
        "entry": "Status bij binnenkomst",
        "origin": "Herkomst",
        "outcome": "Resultaat",
        "end": "Status aan het einde",
        "planned": "Gepland bij de start",
        "added": "Later toegevoegd",
        "done": "Afgerond",
        "not_done": "Niet afgerond",
        "total": "Totaal",
        "moved": "terug",
    },
}
COLUMNS = ("entry", "origin", "outcome", "end")

# Sizes in points: the image has `scale` pixels per point.
MARGIN = 20
NODE_WIDTH = 14
NODE_GAP = 24
LABEL_GAP = 8
FLOW_HEIGHT = 260  # height of all the issues piled up
MIN_RIBBON = 70  # shortest visible ribbon between a label and the next column
FONT_SIZE = 15
TITLE_SIZE = 20
RIBBON_ALPHA = 115
SUPERSAMPLING = 2
# Matrix
CELL_HEIGHT = 46
CELL_PADDING = 14
SMALL_SIZE = 12
STILL, CHANGED = "#c8475a", "#2e9d5b"  # same status and not done, any other cell
GRID, TOTAL_FILL = "#dee2e6", "#f8f9fa"
BACKGROUND, INK, MUTED = "#ffffff", "#212529", "#6c757d"
FONTS = {
    False: ("segoeui.ttf", "DejaVuSans.ttf", "LiberationSans-Regular.ttf", "Arial.ttf"),
    True: ("segoeuib.ttf", "DejaVuSans-Bold.ttf", "LiberationSans-Bold.ttf", "Arial Bold.ttf"),
}


def check(data: dict) -> None:
    """Raise ValueError, naming the faulty entry, if `data` cannot be drawn."""
    if not isinstance(data, dict):
        raise ValueError("data: an object with 'statuses' and 'groups' is expected")
    unknown = set(data) - {"title", "language", "statuses", "groups", "labels"}
    if unknown:
        raise ValueError(f"unknown field(s): {', '.join(sorted(unknown))}")
    if data.get("language", "en") not in list(LABELS):
        raise ValueError(f"language: {data['language']!r} is unknown, expected one of {', '.join(LABELS)}")
    statuses, groups, labels = data.get("statuses"), data.get("groups"), data.get("labels") or {}
    if not isinstance(statuses, dict) or not statuses:
        raise ValueError("statuses: a non-empty object {status name: category} is expected")
    for name, category in statuses.items():
        if category not in CATEGORIES:
            raise ValueError(f"statuses: {name!r} has category {category!r}, expected one of {', '.join(CATEGORIES)}")
    if not isinstance(labels, dict) or set(labels) - set(LABELS["en"]):
        raise ValueError(f"labels: only these keys are allowed: {', '.join(LABELS['en'])}")
    if not isinstance(groups, list) or not groups:
        raise ValueError("groups: a non-empty list is expected")
    allowed = {"entry": statuses, "origin": ORIGINS, "outcome": OUTCOMES, "end": statuses}
    for number, group in enumerate(groups, 1):
        where = f"groups, item {number}"
        if not isinstance(group, dict):
            raise ValueError(f"{where}: an object is expected")
        unknown = set(group) - {*allowed, "count", "moved"}
        if unknown:
            raise ValueError(f"{where}: unknown field(s): {', '.join(sorted(unknown))}")
        for field, values in allowed.items():
            if field not in group:
                raise ValueError(f"{where}: '{field}' is missing")
            if group[field] not in list(values):
                raise ValueError(f"{where}: {field} {group[field]!r} is unknown, expected one of {', '.join(values)}")
        count = group.get("count", 1)
        if type(count) is not int or count < 1:
            raise ValueError(f"{where}: count must be a whole number of at least 1, not {count!r}")
        if type(group.get("moved", False)) is not bool:
            raise ValueError(f"{where}: moved must be true or false, not {group['moved']!r}")


def count_flows(data: dict) -> dict[tuple[int, str, str], int]:
    """Issues per (left column, node, next node), in drawing order."""
    statuses = list(data["statuses"])
    # Statuses run left to right in the workflow; the end column is reversed so that the done ones
    # face the "done" outcome.
    order = (statuses, ORIGINS, ("done", "not_done"), statuses[::-1])
    flows: dict[tuple[int, str, str], int] = {}
    for group in data["groups"]:
        path = (group["entry"], group["origin"], OUTCOMES[group["outcome"]], group["end"])
        for column in range(3):
            key = (column, path[column], path[column + 1])
            flows[key] = flows.get(key, 0) + group.get("count", 1)
    ranks = [{name: rank for rank, name in enumerate(names)} for names in order]
    return dict(sorted(flows.items(), key=lambda f: (f[0][0], ranks[f[0][0]][f[0][1]], ranks[f[0][0] + 1][f[0][2]])))


def count_moves(data: dict) -> dict[tuple[str, str], tuple[int, int]]:
    """
    Per (entry status, end status): the issues, and how many of them changed status and came back.
    The second number is always 0 when the two statuses differ.
    """
    moves: dict[tuple[str, str], tuple[int, int]] = {}
    for group in data["groups"]:
        key, count = (group["entry"], group["end"]), group.get("count", 1)
        issues, back = moves.get(key, (0, 0))
        came_back = group.get("moved", False) and group["entry"] == group["end"]
        moves[key] = (issues + count, back + (count if came_back else 0))
    return moves


def render(
    data: dict, width: int = 1040, scale: int = 2, font: str | None = None, chart: str = "sankey"
) -> Image.Image:
    """
    The chart ("sankey" or "matrix") as a Pillow image, `width * scale` pixels wide (wider if the
    labels need it); the height follows from the number of statuses. `font` is the path of a .ttf
    file to use.
    """
    check(data)
    if chart not in CHARTS:
        raise ValueError(f"chart: {chart!r} is unknown, expected one of {', '.join(CHARTS)}")
    if width < 1 or scale < 1:
        raise ValueError("width and scale must be at least 1")
    labels = LABELS[data.get("language", "en")] | (data.get("labels") or {})
    return (_sankey if chart == "sankey" else _matrix)(data, labels, width, scale, font)


def _sankey(data: dict, labels: dict[str, str], width: int, scale: int, font: str | None) -> Image.Image:
    flows = count_flows(data)
    total = sum(group.get("count", 1) for group in data["groups"])
    unit = scale * SUPERSAMPLING
    text_font, bold_font = _font(FONT_SIZE * unit, False, font), _font(FONT_SIZE * unit, True, font)
    title_font = _font(TITLE_SIZE * unit, True, font)

    def text_width(text, text_font=text_font):
        return text_font.getlength(text) / unit

    # Nodes of each column, top to bottom, with their number of issues.
    nodes: list[dict[str, int]] = [{}, {}, {}, {}]
    for (column, source, target), count in flows.items():
        nodes[column][source] = nodes[column].get(source, 0) + count
        if column == 2:
            nodes[3][target] = nodes[3].get(target, 0) + count
    nodes[3] = {name: nodes[3][name] for name in reversed(data["statuses"]) if name in nodes[3]}

    def node_color(column, name):
        return COLORS[name if column in (1, 2) else data["statuses"][name]]

    def node_label(column, name):
        return f"{labels[name] if column in (1, 2) else name} ({nodes[column][name]})"

    # Horizontal layout: room for the widest label of each column, the rest shared by the ribbons.
    widest = [
        max([text_width(labels[COLUMNS[column]], bold_font)] + [text_width(node_label(column, name)) + LABEL_GAP for name in names])
        for column, names in enumerate(nodes)
    ]
    title = data.get("title") or ""
    left = MARGIN + widest[0]
    right = NODE_WIDTH + widest[3] + MARGIN
    spans = [MIN_RIBBON, widest[1] + MIN_RIBBON, widest[2] + MIN_RIBBON]
    needed = left + sum(spans) + 3 * NODE_WIDTH + right
    width = max(width, round(needed + 0.5), round(text_width(title, title_font) + 2 * MARGIN + 0.5))
    extra = (width - needed) / 3
    xs = [left]
    for span in spans:
        xs.append(xs[-1] + NODE_WIDTH + span + extra)

    # Vertical layout: each column is centred.
    top = MARGIN + (TITLE_SIZE + 22 if title else 0)
    body = top + FONT_SIZE + 22
    body_height = FLOW_HEIGHT + NODE_GAP * (max(map(len, nodes)) - 1)
    height = body + body_height + MARGIN
    ys: list[dict[str, float]] = []
    for names in nodes:
        y = body + (body_height - FLOW_HEIGHT - NODE_GAP * (len(names) - 1)) / 2
        ys.append({})
        for name, count in names.items():
            ys[-1][name] = y
            y += count * FLOW_HEIGHT / total + NODE_GAP

    image = Image.new("RGB", (round(width * unit), round(height * unit)), BACKGROUND)
    leaving, arriving = [dict(column) for column in ys], [dict(column) for column in ys]
    for (column, source, target), count in flows.items():
        thickness = count * FLOW_HEIGHT / total
        _draw_ribbon(
            image,
            [round(x * unit) for x in (xs[column] + NODE_WIDTH, xs[column + 1])],
            [y * unit for y in (leaving[column][source], arriving[column + 1][target], thickness)],
            (node_color(column, source), node_color(column + 1, target)),
        )
        leaving[column][source] += thickness
        arriving[column + 1][target] += thickness

    draw = ImageDraw.Draw(image)
    if title:
        draw.text((MARGIN * unit, MARGIN * unit), title, font=title_font, fill=INK)
    for column, names in enumerate(nodes):
        x = xs[column]
        heading_x, anchor = (x + NODE_WIDTH, "ra") if column == 0 else (x, "la")
        draw.text((heading_x * unit, top * unit), labels[COLUMNS[column]], font=bold_font, fill=MUTED, anchor=anchor)
        for name, count in names.items():
            y, node_height = ys[column][name], max(count * FLOW_HEIGHT / total, 1)
            draw.rounded_rectangle(
                [x * unit, y * unit, (x + NODE_WIDTH) * unit, (y + node_height) * unit],
                radius=min(2, node_height / 2) * unit,
                fill=node_color(column, name),
            )
            label_x, anchor = (x - LABEL_GAP, "rm") if column == 0 else (x + NODE_WIDTH + LABEL_GAP, "lm")
            draw.text(
                (label_x * unit, (y + node_height / 2) * unit),
                node_label(column, name),
                font=text_font,
                fill=INK,
                anchor=anchor,
            )
    return image.resize((round(width * scale), round(height * scale)), Image.Resampling.LANCZOS)


def _matrix(data: dict, labels: dict[str, str], width: int, scale: int, font: str | None) -> Image.Image:
    """Entry statuses in rows, end statuses in columns, both in workflow order, with totals."""
    moves = count_moves(data)
    statuses = [name for name in data["statuses"] if any(name in key for key in moves)]
    unit = scale * SUPERSAMPLING
    text_font, bold_font = _font(FONT_SIZE * unit, False, font), _font(FONT_SIZE * unit, True, font)
    small_font, title_font = _font(SMALL_SIZE * unit, False, font), _font(TITLE_SIZE * unit, True, font)

    def back_text(back):
        return f"{back} {labels['moved']}"

    # Horizontal layout: the status columns share the width equally, the total keeps its own.
    def room(texts):
        return max(text_font.getlength(text) / unit for text, text_font in texts) + 2 * CELL_PADDING

    title = data.get("title") or ""
    first = room([(labels["entry"], bold_font)] + [(name, text_font) for name in statuses])
    last = room([(labels["total"], bold_font), ("0000", bold_font)])
    cell = room(
        [(name, text_font) for name in statuses]
        + [(back_text(back), small_font) for _, back in moves.values() if back]
        + [("0000", bold_font)]
    )
    cell = max(cell, room([(labels["end"], bold_font)]) / len(statuses))
    needed = max(first + cell * len(statuses) + last + 2 * MARGIN, title_font.getlength(title) / unit + 2 * MARGIN)
    width = max(width, round(needed + 0.5))
    cell = (width - 2 * MARGIN - first - last) / len(statuses)
    xs = [MARGIN, MARGIN + first] + [MARGIN + first + cell * (rank + 1) for rank in range(len(statuses))]
    xs.append(width - MARGIN)

    top = MARGIN + (TITLE_SIZE + 22 if title else 0)
    body = top + FONT_SIZE + 16
    ys = [body + CELL_HEIGHT * rank for rank in range(len(statuses) + 3)]
    height = ys[-1] + MARGIN

    image = Image.new("RGB", (round(width * unit), round(height * unit)), BACKGROUND)
    draw = ImageDraw.Draw(image)

    def box(row, column):
        return [round(value * unit) for value in (xs[column], ys[row], xs[column + 1], ys[row + 1])]

    def write(row, column, text, text_font=text_font, fill=INK, shift=0):
        x0, y0, x1, y1 = box(row, column)
        x, anchor = (x0 + CELL_PADDING * unit, "lm") if column == 0 else ((x0 + x1) / 2, "mm")
        draw.text((x, (y0 + y1) / 2 + shift * unit), text, font=text_font, fill=fill, anchor=anchor)

    if title:
        draw.text((MARGIN * unit, MARGIN * unit), title, font=title_font, fill=INK)
    centre = (xs[1] + xs[-2]) / 2
    draw.text((centre * unit, top * unit), labels["end"], font=bold_font, fill=MUTED, anchor="ma")

    total_row = total_column = len(statuses) + 1
    for rank in range(total_row + 1):
        draw.rectangle(box(rank, total_column), fill=TOTAL_FILL)
        draw.rectangle(box(total_row, rank), fill=TOTAL_FILL)
    write(0, 0, labels["entry"], bold_font, MUTED)
    write(0, total_column, labels["total"], bold_font)
    write(total_row, 0, labels["total"], bold_font)
    largest = max(count for count, _ in moves.values())
    for row, entry in enumerate(statuses, 1):
        write(row, 0, entry)
        write(0, row, entry)
        write(row, total_column, str(sum(count for key, (count, _) in moves.items() if key[0] == entry)), bold_font)
        write(total_row, row, str(sum(count for key, (count, _) in moves.items() if key[1] == entry)), bold_font)
        for column, end in enumerate(statuses, 1):
            count, back = moves.get((entry, end), (0, 0))
            if not count:
                write(row, column, "·", fill=MUTED)
                continue
            colour = STILL if entry == end and data["statuses"][entry] != "done" else CHANGED
            strength = 0.15 + 0.6 * count / largest
            draw.rectangle(box(row, column), fill=_blend(BACKGROUND, colour, strength))
            write(row, column, str(count), bold_font, shift=-8 if back else 0)
            if back:
                write(row, column, back_text(back), small_font, shift=10)
    write(total_row, total_column, str(sum(count for count, _ in moves.values())), bold_font)

    for x in xs:
        draw.line([round(x * unit), ys[0] * unit, round(x * unit), ys[-1] * unit], fill=GRID, width=unit)
    for y in ys:
        draw.line([xs[0] * unit, y * unit, round(xs[-1] * unit), y * unit], fill=GRID, width=unit)
    # The diagonal: the issues that end in the status in which they entered.
    for rank in range(1, total_row):
        draw.rectangle(box(rank, rank), outline=STILL, width=2 * unit)
    return image.resize((round(width * scale), round(height * scale)), Image.Resampling.LANCZOS)


def png_bytes(data: dict, **options) -> bytes:
    """The PNG in memory, for an HTTP response or a PowerPoint slide. Options: see `render`."""
    buffer = io.BytesIO()
    render(data, **options).save(buffer, "PNG", optimize=True)
    return buffer.getvalue()


def save_png(data: dict, path: str | Path, **options) -> Path:
    """Write the PNG to `path` and return it. Options: see `render`."""
    path = Path(path)
    path.write_bytes(png_bytes(data, **options))
    return path


def _blend(background: str, colour: str, strength: float) -> tuple[int, ...]:
    pairs = zip(bytes.fromhex(background[1:]), bytes.fromhex(colour[1:]))
    return tuple(round(back + (front - back) * strength) for back, front in pairs)


def _font(size: int, bold: bool, path: str | None):
    if path:
        return ImageFont.truetype(path, size)
    for name in FONTS[bold]:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default(size)


def _draw_ribbon(image: Image.Image, xs: list[int], ys: list[float], colors: tuple[str, str]) -> None:
    """A band from x0 to x1 whose top goes from y0 to y1 along a Bézier curve, fading between colours."""
    (x0, x1), (y0, y1, thickness) = xs, ys
    offset = int(min(y0, y1))
    size = (x1 - x0, int(abs(y1 - y0) + thickness) + 3)
    curve = []
    for step in range(101):
        t = step / 100
        # Control points at mid-width, so that the curve leaves and arrives horizontally.
        x = 1.5 * t * (1 - t) ** 2 + 1.5 * t**2 * (1 - t) + t**3
        curve.append((x * size[0], y0 + (y1 - y0) * (3 * t**2 - 2 * t**3) - offset))
    mask = Image.new("L", size)
    ImageDraw.Draw(mask).polygon(curve + [(x, y + thickness) for x, y in reversed(curve)], fill=RIBBON_ALPHA)
    ramp = Image.linear_gradient("L").rotate(90).resize(size)
    fade = Image.composite(Image.new("RGB", size, colors[1]), Image.new("RGB", size, colors[0]), ramp)
    image.paste(fade, (x0, offset), mask)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Draw a sprint as a PNG: Sankey diagram or status matrix.")
    parser.add_argument("data", help="JSON file (see README.md)")
    parser.add_argument("-o", "--output", help="PNG to write (default: the JSON file's name, in .png or .matrix.png)")
    parser.add_argument("--chart", choices=CHARTS, default="sankey", help="chart to draw (default: sankey)")
    parser.add_argument("--width", type=int, default=1040, help="width in points (default: 1040)")
    parser.add_argument("--scale", type=int, default=2, help="pixels per point (default: 2)")
    parser.add_argument("--font", help="path of a .ttf font")
    args = parser.parse_args(argv)
    suffix = ".png" if args.chart == "sankey" else f".{args.chart}.png"
    try:
        data = json.loads(Path(args.data).read_text(encoding="utf-8-sig"))
        path = save_png(
            data,
            args.output or Path(args.data).with_suffix(suffix),
            width=args.width,
            scale=args.scale,
            font=args.font,
            chart=args.chart,
        )
    except (OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    print(path)
    return 0


if __name__ == "__main__":
    sys.exit(main())
