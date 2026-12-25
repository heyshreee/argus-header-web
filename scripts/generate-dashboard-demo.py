"""Rebuild the bundled demo with the website's pinned argus-header package."""

import json
from pathlib import Path
from unittest.mock import patch

from argus_header import __version__
from argus_header.diff.scanner_diff import compare_reports
from argus_header.models.configuration import Configuration
from argus_header.scanner import scan_target

ROOT = Path(__file__).resolve().parents[1]
HEADERS = {
    "content-type": "text/html",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    "referrer-policy": "no-referrer",
    "permissions-policy": "camera=(), microphone=()",
}


def sample(target, headers, method="GET", config=None):
    response = {
        "success": True,
        "headers": headers,
        "status_code": 200,
        "connection": {"http_version": "HTTP/2", "tls": {"version": "TLSv1.3"}},
    }
    with patch("argus_header.scanner.fetch_headers", return_value=response):
        report = scan_target(target, method=method, config=config)
    report.pop("_response")
    for key in ("id", "timestamp", "duration_seconds"):
        report["scan"].pop(key)
    fields = ("id", "severity", "category", "title", "evidence", "recommendation")
    report["findings"] = [{k: item[k] for k in fields} for item in report["findings"]]
    return report


def main():
    if json.loads((ROOT / "package.json").read_text())["version"] != __version__:
        raise SystemExit("Install the website's matching argus-header release first.")
    before = sample("https://example.com", HEADERS, config=Configuration())
    after = sample(
        "https://example.com",
        {
            **HEADERS,
            "strict-transport-security": "max-age=31536000",
            "x-frame-options": "DENY",
            "access-control-allow-origin": "*",
        },
        config=Configuration(),
    )
    previous = Configuration()
    previous.rules.csp = False
    old = sample("https://example.org", HEADERS, method="HEAD", config=previous)
    new = sample("https://example.org", HEADERS, config=Configuration())
    baseline, current = [before, old], [new, after]
    comparison = compare_reports(baseline, current)
    previews = []
    for severity, drop in [("critical", 10), ("high", 5), ("medium", 0)]:
        result = compare_reports(baseline, current, severity, drop)
        previews.append(
            {
                "policy": result["policy"],
                "passed": result["passed"],
                "violations": [row["violations"] for row in result["comparisons"]],
            }
        )
    data = dict(
        before=before,
        after=after,
        comparison=comparison,
        previews=previews,
        extraFindings={"before": old["findings"], "after": new["findings"]},
    )
    (ROOT / "src/data/dashboard-demo.json").write_bytes(
        (json.dumps(data, indent=2) + "\n").encode()
    )


if __name__ == "__main__":
    main()
