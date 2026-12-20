"""
Example: read a sprint from Jira and write the JSON file that sprint_charts draws. Standard library only.

    export JIRA_TOKEN=...            # API token (Cloud) or personal access token (Data Center)
    export JIRA_EMAIL=me@example.com # Jira Cloud only
    python examples/jira_sprint.py https://example.atlassian.net 42 -o sprint.json
    python -m sprint_charts sprint.json --chart matrix

The JQL only selects the candidate issues; each issue's history then tells whether it was in the sprint,
since when, and with which status. `sprint = 42` (the default) does not find the issues that were removed
from the sprint. Use a wider JQL to get them too:

    --jql "project = ABC AND updated >= 2026-12-01 AND issuetype in standardIssueTypes()"
"""

import argparse
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from collections import Counter
from datetime import UTC, datetime
from pathlib import Path

CATEGORIES = {"new": "todo", "indeterminate": "in_progress", "done": "done"}
SPRINT_FIELD = "com.pyxis.greenhopper.jira:gh-sprint"


def connect(url: str, token: str, email: str | None = None):
    """Return get(path, **parameters), which reads one JSON answer. With an e-mail: Jira Cloud."""
    credentials = "Basic " + base64.b64encode(f"{email}:{token}".encode()).decode() if email else f"Bearer {token}"

    def get(path, **parameters):
        address = f"{url.rstrip('/')}/rest/{path}"
        if parameters:
            address += "?" + urllib.parse.urlencode(parameters)
        request = urllib.request.Request(address, headers={"Authorization": credentials, "Accept": "application/json"})
        with urllib.request.urlopen(request, timeout=60) as answer:
            return json.load(answer)

    return get


def search(get, jql: str, fields: str, cloud: bool):
    """Every issue found by the JQL, with its complete history."""
    parameters = {"jql": jql, "fields": fields, "expand": "changelog", "maxResults": 50}
    while True:
        page = get("api/2/search/jql" if cloud else "api/2/search", **parameters)
        for issue in page["issues"]:
            log = issue["changelog"]
            if log.get("total", 0) > len(log["histories"]):  # Cloud shortens long histories
                log["histories"] = _history(get, issue["key"])
            yield issue
        if cloud:
            if not page.get("nextPageToken"):
                return
            parameters["nextPageToken"] = page["nextPageToken"]
        else:
            parameters["startAt"] = page["startAt"] + len(page["issues"])
            if not page["issues"] or parameters["startAt"] >= page["total"]:
                return


def _history(get, key: str) -> list[dict]:
    histories = []
    while True:
        page = get(f"api/2/issue/{key}/changelog", startAt=len(histories), maxResults=100)
        histories += page["values"]
        if page.get("isLast", True) or not page["values"]:
            return histories


def sprint_data(get, sprint_id: int, jql: str | None = None, cloud: bool = True) -> dict:
    """The input of sprint_charts for this sprint. A sprint still running is read as it is now."""
    sprint = get(f"agile/1.0/sprint/{sprint_id}")
    if not sprint.get("startDate"):
        raise ValueError(f"sprint {sprint_id} has not started")
    start = _date(sprint.get("activatedDate") or sprint["startDate"])
    end = _date(sprint["completeDate"]) if sprint.get("completeDate") else datetime.now(UTC)
    jql = jql or f"sprint = {sprint_id} AND issuetype in standardIssueTypes()"

    statuses = get("api/2/status")
    names = {status["id"]: status["name"] for status in statuses}
    categories = {status["name"]: CATEGORIES.get(status["statusCategory"]["key"], "todo") for status in statuses}
    sprint_field = next(f["id"] for f in get("api/2/field") if f.get("schema", {}).get("custom") == SPRINT_FIELD)

    groups = Counter()
    for issue in search(get, jql, f"status,created,{sprint_field}", cloud):
        fields = issue["fields"]
        created = _date(fields["created"])
        sprints = _changes(issue, "Sprint", lambda ids, _: _sprint_ids(ids))
        status_changes = _changes(issue, "status", lambda id_, name: names.get(id_, name))
        current_sprints = _sprint_ids(fields.get(sprint_field))

        def in_sprint(moment):
            return created <= moment and sprint_id in _value_at(sprints, moment, current_sprints)

        # When the issue entered the sprint: its start, else its creation or the change that added it.
        moments = [start, created] + [when for when, _, _ in sprints]
        entered = next((moment for moment in sorted(moments) if start <= moment <= end and in_sprint(moment)), None)
        if entered is None:
            continue  # never in this sprint
        entry = _value_at(status_changes, entered, fields["status"]["name"])
        last = _value_at(status_changes, end, fields["status"]["name"])
        moved = any(entered < when <= end for when, _, _ in status_changes)
        if categories.get(entry) == "done" and not moved:
            continue  # already done before entering: no work of this sprint
        if not in_sprint(end):
            outcome = "removed"
        else:
            outcome = "done" if categories.get(last) == "done" else "not_done"
        groups[entry, "planned" if entered == start else "added", outcome, last, moved and entry == last] += 1
    if not groups:
        raise ValueError(f"no issue of sprint {sprint_id} found by: {jql}")

    used = {name for group in groups for name in (group[0], group[3])}
    return {
        "title": sprint["name"],
        "statuses": {
            name: categories.get(name, "in_progress") for name in _workflow_order(get, sprint, names, categories, used)
        },
        "groups": [
            {"entry": entry, "origin": origin, "outcome": outcome, "end": last, "count": count}
            | ({"moved": True} if moved else {})
            for (entry, origin, outcome, last, moved), count in groups.items()
        ],
    }


def _workflow_order(get, sprint: dict, names: dict, categories: dict, used: set[str]) -> list[str]:
    """The used statuses: to do, in progress, done; within each, in the order of the board's columns."""
    ranks: dict[str, int] = {}
    if sprint.get("originBoardId"):
        try:
            board = get(f"agile/1.0/board/{sprint['originBoardId']}/configuration")
        except urllib.error.HTTPError:
            board = {"columnConfig": {"columns": []}}  # board not visible: categories only
        for column in board["columnConfig"]["columns"]:
            for status in column["statuses"]:
                ranks.setdefault(names.get(status["id"], ""), len(ranks))
    order = list(CATEGORIES.values())
    return sorted(
        used, key=lambda name: (order.index(categories.get(name, "in_progress")), ranks.get(name, len(ranks)), name)
    )


def _changes(issue: dict, field: str, read) -> list[tuple]:
    """The changes of a field, oldest first: (date, old value, new value)."""
    changes = [
        (
            _date(history["created"]),
            read(item.get("from"), item.get("fromString")),
            read(item.get("to"), item.get("toString")),
        )
        for history in issue["changelog"]["histories"]
        for item in history["items"]
        if item["field"] == field
    ]
    return sorted(changes, key=lambda change: change[0])


def _value_at(changes: list[tuple], moment: datetime, current):
    """The last change before `moment`, else the value before the first change, else today's value."""
    passed = [change for change in changes if change[0] <= moment]
    if passed:
        return passed[-1][2]
    return changes[0][1] if changes else current


def _sprint_ids(value) -> set[int]:
    """From the history ("41, 42"), Cloud ([{"id": 42}]) or Data Center (["...Sprint@1f[id=42,..."])."""
    if not value:
        return set()
    if isinstance(value, str):
        return {int(number) for number in re.findall(r"\d+", value)}
    return {s["id"] if isinstance(s, dict) else int(re.search(r"\bid=(\d+)", s)[1]) for s in value}


def _date(text: str) -> datetime:
    return datetime.fromisoformat(text)


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Read a sprint from Jira for sprint_charts.")
    parser.add_argument("url", help="address of Jira, e.g. https://example.atlassian.net")
    parser.add_argument("sprint", type=int, help="sprint id")
    parser.add_argument("--jql", help="issues to look at (default: those of the sprint, without sub-tasks)")
    parser.add_argument("-o", "--output", default="sprint.json", help="JSON file to write (default: sprint.json)")
    args = parser.parse_args(argv)
    token, email = os.environ.get("JIRA_TOKEN"), os.environ.get("JIRA_EMAIL")
    if not token:
        print("Error: set JIRA_TOKEN (and JIRA_EMAIL for Jira Cloud)", file=sys.stderr)
        return 1
    try:
        data = sprint_data(connect(args.url, token, email), args.sprint, args.jql, cloud=bool(email))
    except (OSError, ValueError) as error:
        print(f"Error: {error}", file=sys.stderr)
        return 1
    Path(args.output).write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(args.output)
    return 0


if __name__ == "__main__":
    sys.exit(main())
