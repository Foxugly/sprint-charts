import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "examples"))

from jira_sprint import _sprint_ids, sprint_data  # noqa: E402

from sprint_charts import render  # noqa: E402

BEFORE, START, DURING, LATER, END, AFTER = (f"2026-12-{day:02}T09:00:00.000+0100" for day in (1, 2, 5, 8, 16, 17))
STATUS_IDS = {"To Do": "1", "In Test": "2", "In Progress": "3", "Done": "4"}


def issue(key, status, *changes, created=BEFORE, sprints=(42,)):
    """`changes`: (date, "status" | "Sprint", old value, new value)."""
    histories = [
        {
            "created": when,
            "items": [
                {
                    "field": field,
                    "from": STATUS_IDS.get(old, old),
                    "fromString": old,
                    "to": STATUS_IDS.get(new, new),
                    "toString": new,
                }
            ],
        }
        for when, field, old, new in changes
    ]
    return {
        "key": key,
        "fields": {"status": {"name": status}, "created": created, "customfield_1": [{"id": s} for s in sprints]},
        "changelog": {"total": len(histories), "histories": histories[::-1]},  # Jira: newest first
    }


ISSUES = [
    issue("A-1", "Done", (DURING, "status", "To Do", "Done")),
    issue("A-2", "To Do"),
    issue("A-3", "To Do", (DURING, "status", "To Do", "In Test"), (LATER, "status", "In Test", "To Do")),
    # Added on the way, finished after the end, then carried over to the next sprint.
    issue(
        "A-4",
        "Done",
        (DURING, "Sprint", "", "42"),
        (LATER, "status", "To Do", "In Progress"),
        (AFTER, "Sprint", "42", "42, 43"),
        (AFTER, "status", "In Progress", "Done"),
        sprints=(42, 43),
    ),
    issue("A-5", "In Test", created=DURING),  # created in the sprint
    issue("A-6", "In Progress", (DURING, "Sprint", "42", ""), sprints=()),  # removed
    issue("A-7", "Done"),  # done before the sprint
    issue("A-8", "To Do", (AFTER, "Sprint", "", "42")),  # put in the sprint after its end
    issue("A-9", "To Do", sprints=(142,)),  # another sprint
]


class FakeJira:
    def __init__(self, cloud):
        self.cloud, self.searches = cloud, []
        self.answers = {
            "agile/1.0/sprint/42": {"name": "S42", "startDate": START, "completeDate": END, "originBoardId": 7},
            "agile/1.0/board/7/configuration": {
                "columnConfig": {"columns": [{"statuses": [{"id": i}]} for i in ("1", "3", "2", "4")]}
            },
            "api/2/status": [
                {"id": i, "name": name, "statusCategory": {"key": key}}
                for (name, i), key in zip(STATUS_IDS.items(), ("new", "indeterminate", "indeterminate", "done"))
            ],
            "api/2/field": [
                {"id": "status"},
                {"id": "customfield_1", "schema": {"custom": "com.pyxis.greenhopper.jira:gh-sprint"}},
            ],
        }

    def __call__(self, path, **parameters):
        if path in self.answers:
            return self.answers[path]
        if path == "api/2/issue/A-3/changelog":
            histories = ISSUES[2]["changelog"]["histories"]
            at = parameters["startAt"]
            return {"values": histories[at : at + 1], "isLast": at + 1 == len(histories)}
        assert path == ("api/2/search/jql" if self.cloud else "api/2/search"), path
        self.searches.append(parameters["jql"])
        at = int(parameters.get("nextPageToken", 0) if self.cloud else parameters.get("startAt", 0))
        page = {"issues": [self.shortened(i) for i in ISSUES[at : at + 4]]}
        if not self.cloud:
            return page | {"startAt": at, "total": len(ISSUES)}
        return page | ({"nextPageToken": str(at + 4)} if at + 4 < len(ISSUES) else {})

    def shortened(self, found):
        if not self.cloud or found["key"] != "A-3":
            return found
        log = found["changelog"]
        return found | {"changelog": {"total": log["total"], "histories": log["histories"][:1]}}


class JiraExampleTests(unittest.TestCase):
    def test_groups_from_the_histories(self):
        expected = [
            ("To Do", "planned", "done", "Done", False),
            ("To Do", "planned", "not_done", "To Do", False),
            ("To Do", "planned", "not_done", "To Do", True),
            ("To Do", "added", "not_done", "In Progress", False),
            ("In Test", "added", "not_done", "In Test", False),
            ("In Progress", "planned", "removed", "In Progress", False),
        ]
        for cloud in (True, False):
            with self.subTest(cloud=cloud):
                data = sprint_data(FakeJira(cloud), 42, cloud=cloud)
                found = [(g["entry"], g["origin"], g["outcome"], g["end"], g.get("moved", False)) for g in data["groups"]]
                self.assertEqual(found, expected)
                self.assertEqual({g["count"] for g in data["groups"]}, {1})
                # The board's order, not the alphabet's or the status list's.
                self.assertEqual(list(data["statuses"]), ["To Do", "In Progress", "In Test", "Done"])
                render(data, scale=1, chart="matrix")

    def test_jql(self):
        jira = FakeJira(True)
        sprint_data(jira, 42)
        self.assertIn("sprint = 42", jira.searches[0])
        jira.searches.clear()
        sprint_data(jira, 42, "project = ABC")
        self.assertEqual(set(jira.searches), {"project = ABC"})

    def test_a_sprint_that_has_not_started(self):
        jira = FakeJira(True)
        jira.answers["agile/1.0/sprint/42"] = {"name": "S42"}
        with self.assertRaisesRegex(ValueError, "has not started"):
            sprint_data(jira, 42)

    def test_sprint_field_formats(self):
        for value in ("41, 42", [{"id": 41}, {"id": 42}], ["x.Sprint@1f[id=41,rapidViewId=7]", "x.Sprint@2[id=42,name=S]"]):
            self.assertEqual(_sprint_ids(value), {41, 42})
        self.assertEqual(_sprint_ids(None), set())


if __name__ == "__main__":
    unittest.main()
