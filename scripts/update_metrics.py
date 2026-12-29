"""Refresh the two public profile counters independently before Astro builds."""
from datetime import date, datetime, timezone, timedelta
from html.parser import HTMLParser
import json
import os
from pathlib import Path
from urllib.request import urlopen

METRICS = Path(__file__).resolve().parents[1] / "src/data/royale/metrics.json"
HOME = "yudezou.github.io"
SCHOLAR = "https://scholar.google.com/citations?user=9x4sJm8AAAAJ&hl=en&pagesize=100"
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


def refresh(metrics):
    # GitHub Pages builds use fresh checkouts. Recover the last good published
    # values before fetching today's reports, including partial successes.
    try:
        with urlopen(f"https://{HOME}/royale/metrics.json", timeout=10) as response:
            previous = json.load(response)
    except Exception:
        previous = {}
    for key, fetch in (("scholar", scholar), ("views", views)):
        try:
            update(metrics, key, previous[key])
        except (KeyError, TypeError, ValueError):
            pass
        if key == "views" and not (os.getenv("GA4_PROPERTY_ID") and os.getenv("GA4_SERVICE_ACCOUNT_JSON")):
            print("GA4 reporting is not configured. Keeping the saved count.")
            continue
        try:
            update(metrics, key, {"date": TODAY, **fetch()})
            print(f"{key} refreshed on {TODAY}.")
        except Exception as error:
            print(f"::warning::{key} unavailable ({type(error).__name__}). Keeping the last snapshot.")
    return metrics


if __name__ == "__main__":
    values = refresh(json.loads(METRICS.read_text()))
    METRICS.write_text(json.dumps(values, indent=2) + "\n")
