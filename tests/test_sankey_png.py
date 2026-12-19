import copy
import io
import json
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path

from PIL import Image

from sankey_png import COLORS, LABELS, count_flows, main, png_bytes, render

EXAMPLES = Path(__file__).resolve().parent.parent / "examples"
EXAMPLE = EXAMPLES / "sprint.en.json"


class SankeyPngTests(unittest.TestCase):
    def setUp(self):
        self.data = json.loads(EXAMPLE.read_text(encoding="utf-8"))

    def test_flows_merge_groups_and_removed_issues(self):
        flows = count_flows(self.data)
        self.assertEqual(flows[(0, "To Do", "planned")], 13)
        self.assertEqual(flows[(1, "planned", "not_done")], 5)
        self.assertEqual(flows[(2, "not_done", "To Do")], 2)
        for column in range(3):
            self.assertEqual(sum(count for key, count in flows.items() if key[0] == column), 20)

    def test_one_line_per_issue_gives_the_same_image(self):
        issues = copy.deepcopy(self.data)
        issues["groups"] = [
            {key: value for key, value in group.items() if key != "count"}
            for group in self.data["groups"]
            for _ in range(group["count"])
        ]
        self.assertEqual(png_bytes(issues, scale=1), png_bytes(self.data, scale=1))

    def test_png_size_and_colours(self):
        image = Image.open(io.BytesIO(png_bytes(self.data)))
        self.assertEqual((image.format, image.width), ("PNG", 2080))
        colours = {colour for _, colour in image.getcolors(image.width * image.height)}
        for name, colour in COLORS.items():
            self.assertIn(tuple(bytes.fromhex(colour[1:])), colours, name)

    def test_long_names_widen_the_image(self):
        name = "Waiting for the acceptance of the customer " * 3
        data = {
            "statuses": {name: "in_progress"},
            "groups": [{"entry": name, "origin": "added", "outcome": "not_done", "end": name}],
        }
        self.assertGreater(render(data, width=300, scale=1).width, 1000)

    def test_languages(self):
        images = set()
        for language in LABELS:
            self.assertEqual(LABELS[language].keys(), LABELS["en"].keys())
            render(json.loads((EXAMPLES / f"sprint.{language}.json").read_text(encoding="utf-8")), scale=1)
            images.add(png_bytes(self.data | {"language": language}, scale=1))
        self.assertEqual(len(images), len(LABELS))
        del self.data["language"]
        self.assertIn(png_bytes(self.data, scale=1), images)  # English by default
        with self.assertRaisesRegex(ValueError, "language: 'de' is unknown"):
            render(self.data | {"language": "de"})

    def test_labels_replace_the_texts_of_the_language(self):
        changed = self.data | {"labels": {"planned": "Committed"}}
        self.assertNotEqual(png_bytes(changed, scale=1), png_bytes(self.data, scale=1))
        with self.assertRaisesRegex(ValueError, "labels: only these keys"):
            render(self.data | {"labels": {"late": "Late"}})

    def test_invalid_data_names_the_faulty_item(self):
        for field, value, message in (
            ("end", "In Progres", "item 1: end 'In Progres' is unknown"),
            ("origin", "late", "item 1: origin 'late' is unknown"),
            ("count", 0, "item 1: count must be"),
            ("count", True, "item 1: count must be"),
            ("cuont", 2, "item 1: unknown field"),
        ):
            data = copy.deepcopy(self.data)
            data["groups"][0][field] = value
            with self.subTest(field=field, value=value), self.assertRaisesRegex(ValueError, message):
                render(data)
        for data in ([], {}, {"statuses": {"A": "open"}, "groups": []}, {"statuses": {"A": "todo"}, "groups": []}):
            with self.subTest(data=data), self.assertRaises(ValueError):
                render(data)

    def test_command_line(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / "out.png"
            with redirect_stdout(io.StringIO()):
                self.assertEqual(main([str(EXAMPLE), "-o", str(target), "--scale", "1"]), 0)
            self.assertTrue(target.exists())
            bad = Path(folder) / "bad.json"
            bad.write_text("{", encoding="utf-8")
            with redirect_stderr(io.StringIO()) as errors:
                self.assertEqual(main([str(bad)]), 1)
            self.assertIn("Error", errors.getvalue())
            self.assertFalse(bad.with_suffix(".png").exists())


if __name__ == "__main__":
    unittest.main()
