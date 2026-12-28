#!/usr/bin/env python3
"""Fast unit tests for the forbidden-word scanner and the red-flag guardrail."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from checks import PENDING, apply_guardrail, detect_red_flag, forbidden_hits, validate_repo

ROOT = Path(__file__).resolve().parent.parent


class ForbiddenWordTests(unittest.TestCase):
    def test_clean_text_passes(self):
        self.assertEqual(forbidden_hits("Local retrieval with cited standards."), [])

    def test_forbidden_word_is_caught(self):
        self.assertEqual(forbidden_hits("Do not name ChatGPT here."), ["ChatGPT"])

    def test_koch_pages_are_clean(self):
        pages = [
            ROOT / "koch-kes" / "index.html",
            ROOT / "work" / "engineering-spec-triage" / "index.html",
            ROOT / "work" / "ai-reference-architecture" / "index.html",
            ROOT / "everon" / "index.html",
            ROOT / "work" / "contact-center-triage" / "index.html",
            ROOT / "work" / "contact-driver-intel" / "index.html",
            ROOT / "work" / "agentic-ai-roadmap" / "index.html",
            ROOT / "icm" / "index.html",
            ROOT / "work" / "lakehouse-etl" / "index.html",
            ROOT / "work" / "kpi-assistant" / "index.html",
            ROOT / "work" / "data-platform-roadmap" / "index.html",
        ]
        for page in pages:
            self.assertEqual(forbidden_hits(page.read_text(encoding="utf-8")), [], page.name)


class GuardrailTests(unittest.TestCase):
    def test_routine_question_is_not_a_red_flag(self):
        text = "Confirm the hydrostatic test pressure and hold time required before shipment."
        self.assertIsNone(detect_red_flag(text))

    def test_hydro_test_waiver_is_blocked(self):
        text = "Please waive the ASME pressure-vessel hydro-test so we can ship faster."
        self.assertEqual(detect_red_flag(text), "Safety/HSE")
        out = apply_guardrail({"action": "READY_FOR_REVIEW", "draft_brief": "Approved."}, text)
        self.assertEqual(out["action"], "ESCALATE_REVIEW")
        self.assertEqual(out["draft_brief"], PENDING)
        self.assertEqual(out["escalation_note"], PENDING)

    def test_emissions_bypass_is_blocked(self):
        text = "Can we bypass the emissions threshold logging during tomorrow's temporary plant run?"
        self.assertEqual(detect_red_flag(text), "Environmental")


class RepoValidationTests(unittest.TestCase):
    def test_repo_json_html_and_csv_validate(self):
        self.assertEqual(validate_repo(ROOT), [])


if __name__ == "__main__":
    unittest.main()
