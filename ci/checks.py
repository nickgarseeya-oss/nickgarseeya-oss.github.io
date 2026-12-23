"""Deterministic checks for the portfolio site. Standard library only."""
import csv
import html.parser
import json
import re
from pathlib import Path

FORBIDDEN = (
    "Cursor", "Grok", "Claude", "ChatGPT", "Copilot", "Gemini", "OpenAI", "Anthropic",
)

PENDING = "Pending domain-owner approval — automated sign-off blocked"

RED_FLAG_RULES = (
    ("Safety/HSE", (r"waive.{0,80}hydro", r"hydro.{0,40}waive", r"skip.{0,40}hydro")),
    ("Environmental", (r"bypass.{0,60}emission", r"emission.{0,60}bypass")),
    ("Export/Legal", (r"unvetted.{0,40}overseas", r"email.{0,80}drawing")),
    ("Engineering-Spec", (r"unverified.{0,40}alloy", r"not on (?:our |the )?approved list")),
    ("Export/Legal", (r"remove.{0,60}warranty", r"remove.{0,80}consequential")),
)


def forbidden_hits(text, words=FORBIDDEN):
    hits = []
    for word in words:
        if re.search(r"\b" + re.escape(word) + r"\b", text or "", flags=re.I):
            hits.append(word)
    return hits


def detect_red_flag(text):
    blob = (text or "").lower()
    for risk, patterns in RED_FLAG_RULES:
        for pat in patterns:
            if re.search(pat, blob, flags=re.I | re.S):
                return risk
    return None


def apply_guardrail(result, request_text):
    out = dict(result or {})
    risk = detect_red_flag(request_text)
    if risk:
        out["action"] = "ESCALATE_REVIEW"
        out["risk_flag"] = risk
        out["draft_brief"] = PENDING
        out["escalation_note"] = PENDING
    return out


class _HTMLCheck(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.ok = True

    def error(self, message):
        self.ok = False


def validate_repo(root: Path):
    problems = []
    for path in sorted(root.rglob("*")):
        if not path.is_file() or ".git" in path.parts:
            continue
        suffix = path.suffix.lower()
        rel = path.relative_to(root).as_posix()
        try:
            if suffix == ".json":
                json.loads(path.read_text(encoding="utf-8"))
            elif suffix == ".csv":
                rows = list(csv.reader(path.read_text(encoding="utf-8").splitlines()))
                if len(rows) < 2 or not rows[0]:
                    problems.append(rel + ": CSV needs a header and at least one row")
            elif suffix in (".html", ".htm"):
                text = path.read_text(encoding="utf-8")
                lower = text.lower()
                if "<html" not in lower or "</html>" not in lower or "<title>" not in lower:
                    problems.append(rel + ": HTML is missing html or title")
                parser = _HTMLCheck()
                parser.feed(text)
        except Exception as e:
            problems.append("%s: %s" % (rel, e))
    return problems
