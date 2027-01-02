"""Offline regression tests. Run with python3 -m unittest discover -s scripts."""
from contextlib import redirect_stdout
from copy import deepcopy
from datetime import datetime
from io import BytesIO, StringIO
import json
import os
from pathlib import Path
from tempfile import TemporaryDirectory
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

import update_metrics as m


TODAY = "2027-01-02"
NOW = int(datetime.fromisoformat(TODAY + "T06:17:00+08:00").timestamp())
OLD = {
    "scholar": {"date": "2027-01-01", "citations": 563, "hIndex": 7},
    "views": {"date": "2027-01-01", "count": 3650},
}
HTML = b'''<div id="gsc_prf_in">Yude Zou</div><table id="gsc_rsb_st">
<tr><th></th><th>All</th><th>Since 2022</th></tr>
<tr><td>Citations</td><td>1,234</td><td>500</td></tr>
<tr><td>h-index</td><td>9</td><td>6</td></tr></table>'''


def response(data):
    return BytesIO(json.dumps(data).encode())


def limited(delay="3600"):
    return HTTPError("https://example.invalid", 429, "limited", {"Retry-After": delay}, None)


class RefreshTests(unittest.TestCase):
    def setUp(self):
        env = {"GITHUB_EVENT_NAME": "schedule",
               "GA4_PROPERTY_ID": "123", "GA4_SERVICE_ACCOUNT_JSON": "private-ga"}
        for mocker in (patch.dict(os.environ, env, clear=True), patch.object(m, "TODAY", TODAY),
                       patch.object(m.time, "time", return_value=NOW)):
            mocker.start()
            self.addCleanup(mocker.stop)
        self.metrics = deepcopy(OLD)
        self.state = {}
        self.output = StringIO()

    def run_refresh(self, *responses):
        with patch.object(m, "urlopen", side_effect=responses) as requests, \
             patch.object(m, "views", return_value={"count": 3651}) as views, \
             redirect_stdout(self.output):
            deploy = m.refresh(self.metrics, self.state)
        self.assertEqual(requests.call_count, len(responses))
        return deploy, requests, views

    def test_scholar_success(self):
        deploy, _, _ = self.run_refresh(response(OLD), BytesIO(HTML))
        self.assertTrue(deploy)
        self.assertEqual(self.metrics["scholar"], {"date": TODAY, "citations": 1234, "hIndex": 9})

    def test_rate_limit_keeps_scholar_but_updates_ga(self):
        deploy, calls, _ = self.run_refresh(response(OLD), limited())
        self.assertTrue(deploy)
        self.assertEqual(calls.call_args.args[0], m.SCHOLAR)
        self.assertIn("HTTP 429", self.output.getvalue())
        self.assertEqual(self.metrics["scholar"], OLD["scholar"])
        self.assertEqual(self.metrics["views"], {"date": TODAY, "count": 3651})

    def test_retry_success_then_evening_skips(self):
        self.run_refresh(response(OLD), limited())
        with patch.object(m.time, "time", return_value=NOW + 8 * 3600):
            deploy, _, views = self.run_refresh(response(self.metrics), BytesIO(HTML))
        self.assertTrue(deploy)
        views.assert_not_called()
        self.assertEqual(self.metrics["scholar"]["date"], TODAY)
        self.assertNotIn("retry_at", self.state)
        with patch.object(m.time, "time", return_value=NOW + 14 * 3600):
            deploy, _, views = self.run_refresh(response(self.metrics))
        self.assertFalse(deploy)
        views.assert_not_called()

    def test_invalid_responses_do_not_replace_snapshot(self):
        for invalid in (b"not a profile", HTML.replace(b"Yude Zou", b"Someone else"),
                        HTML.replace(b"1,234", b"5")):
            with self.subTest(invalid=invalid):
                self.state = {}
                self.run_refresh(response(OLD), BytesIO(invalid))
                self.assertEqual(self.metrics["scholar"], OLD["scholar"])

    def test_successful_day_skips_scheduled_queries_but_push_still_deploys(self):
        self.run_refresh(response(OLD), BytesIO(HTML))
        deploy, _, views = self.run_refresh(response(self.metrics))
        self.assertFalse(deploy)
        views.assert_not_called()
        os.environ["GITHUB_EVENT_NAME"] = "push"
        deploy, _, views = self.run_refresh(response(self.metrics))
        self.assertTrue(deploy)
        views.assert_called_once()

    def test_retry_after_http_date(self):
        self.assertEqual(m.retry_after(limited("Sat, 02 Jan 2027 04:17:00 GMT"), NOW), NOW + 6 * 3600)
        self.assertEqual(m.retry_after(limited("invalid"), NOW), 0)

    def test_cold_checkouts_backoff_and_safe_cache(self):
        with TemporaryDirectory() as folder, patch.object(m, "METRICS", Path(folder) / "metrics.json"):
            cache = Path(folder) / "cache.json"
            out = Path(folder) / "output"
            os.environ.update(METRICS_CACHE=str(cache), GITHUB_OUTPUT=str(out))

            def run(hour, *responses):
                m.METRICS.write_text(json.dumps(OLD))
                with patch.object(m, "urlopen", side_effect=responses) as requests, \
                     patch.object(m.time, "time", return_value=NOW + hour * 3600), \
                     patch.object(m, "views", return_value={"count": 3651}), redirect_stdout(self.output):
                    m.main()
                self.assertEqual(requests.call_count, len(responses))
                return json.loads(m.METRICS.read_text())

            morning = run(0, response(OLD), limited("36000"))
            self.assertEqual(morning["scholar"], OLD["scholar"])
            self.assertEqual(run(8, response(morning)), morning)
            self.assertEqual(run(14, response(morning), limited()), morning)
            self.assertEqual(out.read_text().splitlines(), ["deploy=true", "deploy=false", "deploy=false"])
            self.assertEqual(set(morning), {"scholar", "views"})
            self.assertNotIn("private-", cache.read_text() + self.output.getvalue() + m.METRICS.read_text())
            with patch.object(m, "TODAY", "2027-01-03"):
                next_day = run(24, response(morning), BytesIO(HTML))
                self.assertEqual(next_day["scholar"]["citations"], 1234)


if __name__ == "__main__":
    unittest.main()
