"""Refresh the two public profile counters independently before Astro builds."""
from datetime import date, datetime, timezone, timedelta
from email.utils import parsedate_to_datetime
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import time
from urllib.error import HTTPError
from urllib.request import urlopen

METRICS = Path(__file__).resolve().parents[1] / "src/data/royale/metrics.json"
HOME = "yudezou.github.io"
SCHOLAR = "https://scholar.google.com/citations?user=9x4sJm8AAAAJ&hl=en"
TODAY = datetime.now(timezone(timedelta(hours=8))).date().isoformat()


class ScholarProfile(HTMLParser):
    """Read only the 'All' column of the named author's statistics table."""

    def __init__(self):
        super().__init__()
        self.author = ""
        self.in_name = self.in_table = False
        self.rows = []
        self.cell = None

    def handle_starttag(self, tag, attrs):
        element_id = dict(attrs).get("id")
        if tag == "div" and element_id == "gsc_prf_in":
            self.in_name = True
        if tag == "table" and element_id == "gsc_rsb_st":
            self.in_table = True
        if self.in_table and tag == "tr":
            self.rows.append([])
        if self.in_table and tag in ("th", "td"):
            self.cell = ""

    def handle_endtag(self, tag):
        if tag == "div":
            self.in_name = False
        if tag == "table":
            self.in_table = False
        if self.cell is not None and tag in ("th", "td"):
            self.rows[-1].append(self.cell.strip())
            self.cell = None

    def handle_data(self, data):
        if self.in_name:
            self.author += data
        if self.cell is not None:
            self.cell += data

    def statistics(self):
        if self.author.strip() != "Yude Zou":
            raise ValueError("Unknown Scholar page")
        column = self.rows[0].index("All")
        stats = {r[0]: r[column].replace(",", "") for r in self.rows[1:] if len(r) > column}
        return {"citations": int(stats["Citations"]), "hIndex": int(stats["h-index"])}


def scholar():
    profile = ScholarProfile()
    with urlopen(SCHOLAR, timeout=15) as response:
        profile.feed(response.read().decode("utf-8", errors="replace"))
    return profile.statistics()


def views():
    from google.auth.transport.requests import AuthorizedSession
    from google.oauth2.service_account import Credentials

    property_id = os.environ["GA4_PROPERTY_ID"].strip()
    if not property_id.isdecimal():
        raise ValueError("Expected a numeric GA4 property ID")
    credentials = Credentials.from_service_account_info(
        json.loads(os.environ["GA4_SERVICE_ACCOUNT_JSON"]),
        scopes=["https://www.googleapis.com/auth/analytics.readonly"],
    )
    # Count recorded page_view events, including repeated visits and reloads.
    filters = {"hostName": HOME, "pagePath": "/", "eventName": "page_view"}
    report = {
        "dateRanges": [{"startDate": "2020-01-01", "endDate": "today"}],
        "metrics": [{"name": "screenPageViews"}],
        "dimensionFilter": {"andGroup": {"expressions": [
            {"filter": {"fieldName": field, "stringFilter": {
                "matchType": "EXACT", "value": value}}}
            for field, value in filters.items()
        ]}},
    }
    with AuthorizedSession(credentials) as session:
        response = session.post(
            f"https://analyticsdata.googleapis.com/v1beta/properties/{property_id}:runReport",
            json=report, timeout=20,
        )
        response.raise_for_status()
        data = response.json()
    return {"count": int(data["rows"][0]["metricValues"][0]["value"])}


def update(metrics, key, values):
    # Copy only numbers and their date. Never write credentials or raw responses.
    fields = ("citations", "hIndex") if key == "scholar" else ("count",)
    stamp = date.fromisoformat(values["date"]).isoformat()
    if stamp > TODAY or stamp < (metrics[key]["date"] or ""):
        return
    if any(type(values[k]) is not int or values[k] < 0 for k in fields):
        raise ValueError("Invalid metric")
    if key == "scholar" and values["hIndex"] ** 2 > values["citations"]:
        raise ValueError("Inconsistent Scholar metrics")
    metrics[key] = {"date": stamp, **{k: values[k] for k in fields}}


def error_label(error):
    # URLs and response bodies may contain credentials. Log only the status.
    code = error.code if isinstance(error, HTTPError) else getattr(
        getattr(error, "response", None), "status_code", None)
    return f"HTTP {code}" if isinstance(code, int) else type(error).__name__


def retry_after(error, now):
    if not isinstance(error, HTTPError) or not error.headers:
        return 0
    value = error.headers.get("Retry-After", "").strip()
    if value.isdecimal():
        return now + int(value)
    try:
        return int(parsedate_to_datetime(value).timestamp())
    except (TypeError, ValueError, OverflowError):
        return 0


def refresh_scholar(metrics, state):
    if metrics["scholar"]["date"] == TODAY:
        print("Scholar already updated today.")
        return
    if state.get("retry_at", 0) > time.time():
        print("Scholar deferred until the next eligible run.")
        return
    try:
        update(metrics, "scholar", {"date": TODAY, **scholar()})
    except Exception as error:
        # Wait for a later run, respecting Retry-After even across fresh checkouts.
        now = int(time.time())
        state["retry_at"] = max(now + 3600, retry_after(error, now))
        print(f"::warning::Scholar unavailable ({error_label(error)}). Keeping the last snapshot.")
    else:
        state.pop("retry_at", None)
        print(f"Scholar refreshed on {TODAY}.")


def refresh(metrics, state):
    # A fresh checkout can be older than both Pages and the last build.
    try:
        with urlopen(f"https://{HOME}/royale/metrics.json", timeout=10) as response:
            previous = json.load(response)
    except Exception as error:
        print(f"::warning::Published snapshot unavailable ({error_label(error)}).")
        previous = {}
    for snapshot in (previous, state.get("metrics", {})):
        for key in ("scholar", "views"):
            try:
                update(metrics, key, snapshot[key])
            except (KeyError, TypeError, ValueError):
                pass

    scheduled = os.getenv("GITHUB_EVENT_NAME") == "schedule"
    refresh_scholar(metrics, state)
    if scheduled and metrics["views"]["date"] == TODAY:
        print("Views already updated today.")
    elif not (os.getenv("GA4_PROPERTY_ID") and os.getenv("GA4_SERVICE_ACCOUNT_JSON")):
        print("GA4 reporting is not configured. Keeping the saved count.")
    else:
        try:
            update(metrics, "views", {"date": TODAY, **views()})
            print(f"Views refreshed on {TODAY}.")
        except Exception as error:
            print(f"::warning::Views unavailable ({error_label(error)}). Keeping the last snapshot.")
    # Code pushes and manual runs always deploy, even when counters are unchanged.
    return not scheduled or metrics != previous


def main():
    state = {}
    cache = os.getenv("METRICS_CACHE")
    if cache:
        try:
            saved = json.loads(Path(cache).read_text())
            if type(saved.get("retry_at")) is int:
                state["retry_at"] = saved["retry_at"]
            state["metrics"] = saved.get("metrics", {})
        except (OSError, ValueError, AttributeError):
            pass
    values = json.loads(METRICS.read_text())
    deploy = refresh(values, state)
    METRICS.write_text(json.dumps(values, indent=2) + "\n")
    if cache:
        # Only validated public counters and retry timestamps go into the cache.
        state["metrics"] = values
        Path(cache).write_text(json.dumps(state))
    if os.getenv("GITHUB_OUTPUT"):
        with open(os.environ["GITHUB_OUTPUT"], "a") as output:
            print(f"deploy={str(deploy).lower()}", file=output)


if __name__ == "__main__":
    main()
