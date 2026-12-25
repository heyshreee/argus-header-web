// Source: https://github.com/heyshreee/argus-header/tree/v1.2.0/src/argus_header
export const USAGE = `argus-header [-h] [-v] [--method {GET,HEAD}] [--no-redirect]
             [--timeout TIMEOUT] [--config FILE] [--score]
             [--json [FILE]] [--sarif [FILE]] [--report FILE]
             [--markdown FILE] [--html FILE] [--parallel] [--verbose]
             [--fail-on {critical,high,medium,low,none}]
             [--min-score MIN_SCORE]
             url [url ...]

argus-header --web [--port PORT] [--no-browser]
argus-header check-config [FILE]
argus-header diff before.json after.json [--json [FILE]]
             [--fail-on-new LEVEL] [--max-score-drop N]`

export const CLI_OPTIONS = [
  {
    flag: 'url ...',
    argument: 'one or more URLs',
    description:
      'Targets to analyze. URLs without a scheme are normalized to https://. Multiple URLs run sequentially unless --parallel is set.',
    defaultValue: 'required',
    notes: 'At least one target is required for a scan.',
  },
  {
    flag: '-h, --help',
    argument: '—',
    description: 'Show help and exit.',
    defaultValue: '—',
    notes: 'Argparse also prints usage examples in the epilog.',
  },
  {
    flag: '-v, --version',
    argument: '—',
    description: 'Print the installed package version and exit.',
    defaultValue: '—',
    notes: 'Argus Header 1.2.0. Use --verbose for details.',
  },
  {
    flag: '--method',
    argument: 'GET | HEAD',
    description: 'HTTP request method used for the probe.',
    defaultValue: 'GET',
    notes:
      'A config file can set target.method. An explicit flag takes precedence.',
  },
  {
    flag: '--no-redirect',
    argument: '—',
    description: 'Do not follow HTTP redirects; inspect the redirect response itself.',
    defaultValue: 'redirects followed',
    notes:
      'A config file can set target.redirects. An explicit flag takes precedence.',
  },
  {
    flag: '--timeout',
    argument: 'integer seconds',
    description: 'Per-request timeout.',
    defaultValue: '10',
    notes:
      'A config file can set target.timeout. An explicit flag takes precedence.',
  },
  {
    flag: '--config',
    argument: 'FILE',
    description: 'Load a .argus.yml, .argus.yaml or .argus.json configuration file.',
    defaultValue: 'auto-discover',
    notes:
      'Without --config, the current directory is checked for those three names. When a config file is present, its policy values also participate in CI gating.',
  },
  {
    flag: '--score',
    argument: '—',
    description:
      'Show category points and severity totals.',
    defaultValue: 'off',
    notes: 'The default score is compact.',
  },
  {
    flag: '--json',
    argument: '[FILE]',
    description:
      'Write the canonical v0.8 JSON report. With no FILE, it prints JSON to stdout.',
    defaultValue: 'off',
    notes:
      'One object for a single target, one array for a batch on stdout.',
  },
  {
    flag: '--sarif',
    argument: '[FILE]',
    description:
      'Write a SARIF 2.1.0 document for code-scanning integrations. With no FILE, it prints to stdout.',
    defaultValue: 'off',
    notes:
      'One document with a run per target. Only one format can use stdout.',
  },
  {
    flag: '--report',
    argument: 'FILE',
    description: 'Write the self-contained cyberpunk-style HTML security report.',
    defaultValue: 'off',
    notes: 'Requires a filename; there is no stdout mode for this renderer.',
  },
  {
    flag: '--markdown',
    argument: 'FILE',
    description: 'Write a Markdown security report.',
    defaultValue: 'off',
    notes: 'Requires a filename.',
  },
  {
    flag: '--html',
    argument: 'FILE',
    description: 'Write the legacy self-contained HTML report.',
    defaultValue: 'off',
    notes: 'Requires a filename. The --report renderer is the newer HTML style.',
  },
  {
    flag: '--parallel',
    argument: '—',
    description:
      'Scan multiple targets concurrently using a ThreadPoolExecutor with at most five workers.',
    defaultValue: 'off',
    notes: 'Only takes effect when more than one URL is supplied.',
  },
  {
    flag: '--verbose',
    argument: '—',
    description:
      'Include scan ID, timestamp, settings, final URL, duration, headers and totals.',
    defaultValue: 'off',
    notes:
      'Review headers for sensitive values before sharing output.',
  },
  {
    flag: '--fail-on',
    argument: 'critical | high | medium | low | none',
    description:
      'CI mode: exit 1 when a finding at the selected severity or worse exists.',
    defaultValue: 'none',
    notes:
      'Use none to disable severity checks. Score checks are independent.',
  },
  {
    flag: '--min-score',
    argument: 'integer 0–100',
    description: 'CI mode: exit 1 when the aggregate security score is below this value.',
    defaultValue: '80 when CI mode is active',
    notes:
      'The parser leaves this option unset. When --fail-on or a config policy activates CI mode, the fallback threshold is 80; a loaded config policy also defaults to 80.',
  },
  {
    flag: '--web',
    argument: '[--port PORT] [--no-browser]',
    description: 'Start the loopback-only dashboard for local report review.',
    defaultValue: 'off',
    notes: 'Use --no-browser to open the printed URL manually.',
  },
  {
    flag: 'check-config',
    argument: '[FILE]',
    description: 'Validate configuration without making a request.',
    defaultValue: 'auto-discover',
    notes: 'Exits 0 for valid settings or 2 for a missing or invalid file.',
  },
  {
    flag: 'diff <before.json> <after.json>',
    argument: 'two JSON reports',
    description:
      'Compare saved JSON reports or batches offline. Export with --json [FILE].',
    defaultValue: '—',
    notes: 'Use --fail-on-new LEVEL or --max-score-drop N to gate regressions.',
  },
]

export const CURRENT_BEHAVIOR_NOTES = [
  {
    title: 'Choose the level of detail',
    body: 'Add --score for category points or --verbose for request details and response headers.',
  },
  {
    title: 'Choose a batch format',
    body: 'Use --json without a filename for an array on stdout. With --json scan.json, a batch produces scan-1.json, scan-2.json and so on in input order.',
  },
  {
    title: 'Check configuration first',
    body: 'Explicit flags override file settings. Run check-config to catch unknown fields, duplicate keys or invalid types before a scan.',
  },
  {
    title: 'The score is rule-set dependent',
    body:
      'Disabling rule families in .argus.yml changes the score. A high score means the enabled checks found little, not that an application is secure.',
  },
]

export const CLI_EXAMPLES = [
  {
    id: 'basic',
    label: 'Basic scan',
    command: 'argus-header https://example.com',
    description:
      'Make one GET request, run all enabled rule families, print the scan summary, findings and Score 2.0 breakdown.',
    docs: '/docs/quickstart',
    output: {
      kind: 'terminal',
      title: 'argus-header — sample session',
      lines: [
        { tone: 'prompt', text: '$ argus-header https://example.com' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: 'ARGUS-HEADER v0.8.0' },
        { tone: 'muted', text: 'DEEP SECURITY ANALYSIS' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: '╭─ Scan Summary ─────────────────────────╮' },
        { tone: 'text', text: '│ Target:  https://example.com          │' },
        { tone: 'text', text: '│ Status:  200        Headers found: 12 │' },
        { tone: 'heading', text: '╰────────────────────────────────────────╯' },
        { tone: 'blank', text: '' },
        { tone: 'high', text: 'HIGH     ARGUS-CSP-001   Missing Content Security Policy' },
        { tone: 'high', text: 'HIGH     ARGUS-HSTS-001  Missing Strict-Transport-Security header' },
        { tone: 'medium', text: 'MEDIUM   ARGUS-XFO-001   Missing X-Frame-Options' },
        { tone: 'medium', text: 'MEDIUM   ARGUS-XCTO-001  Missing X-Content-Type-Options' },
        { tone: 'low', text: 'LOW      ARGUS-CACHE-001 Missing Cache-Control header' },
        { tone: 'muted', text: '… 6 more findings' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: 'Overall 71/100 [C]   Grade C   Risk HIGH' },
        { tone: 'muted', text: 'Condensed from a real 0.8.0 scan. The CLI renders one panel per finding.' },
      ],
    },
  },
  {
    id: 'score',
    label: 'Score breakdown',
    command: 'argus-header https://example.com --score',
    description:
      'Show the weighted category breakdown and severity totals alongside the score.',
    docs: '/docs/security-checks#scoring',
    output: {
      kind: 'terminal',
      title: 'ARGUS SECURITY SCORE',
      lines: [
        { tone: 'prompt', text: '$ argus-header https://example.com --score' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: '╭─ ARGUS SECURITY SCORE ─────────────────╮' },
        { tone: 'text', text: '│ Overall        71/100   [C]            │' },
        { tone: 'blank', text: '│                                        │' },
        { tone: 'text', text: '│ Content       16/25    Transport  13/20│' },
        { tone: 'text', text: '│ Browser       15/25    Isolation  12/15│' },
        { tone: 'text', text: '│ Cookies       15/15                    │' },
        { tone: 'blank', text: '│                                        │' },
        { tone: 'text', text: '│ Critical 0   High 2   Medium 2   Low 7 │' },
        { tone: 'text', text: '│ Grade: C                 Risk: HIGH    │' },
        { tone: 'heading', text: '╰────────────────────────────────────────╯' },
      ],
    },
  },
  {
    id: 'head',
    label: 'HEAD request',
    command: 'argus-header https://example.com --method HEAD',
    description:
      'Probe with HEAD instead of GET. The same analyzers run against whatever headers the server returns for that method.',
    docs: '/docs/cli-reference#options',
    output: {
      kind: 'terminal',
      title: 'argus-header — HEAD',
      lines: [
        { tone: 'prompt', text: '$ argus-header https://example.com --method HEAD' },
        { tone: 'blank', text: '' },
        { tone: 'text', text: 'The request method changes the HTTP exchange.' },
        { tone: 'text', text: 'The analysis engine and report schema do not change.' },
        { tone: 'muted', text: 'Some servers return different headers for HEAD; scan both when it matters.' },
      ],
    },
  },
  {
    id: 'json',
    label: 'JSON report',
    command: 'argus-header https://example.com --json report.json',
    description:
      'Write the canonical schema-version 0.8 report with scan metadata, response headers, findings, score categories and summary counts.',
    docs: '/docs/cli-reference#reports',
    output: {
      kind: 'code',
      language: 'json',
      filename: 'report.json (excerpt)',
      code: `{
  "schema_version": "0.8",
  "tool": { "name": "Argus Header", "version": "0.8.0" },
  "scan": {
    "target": "https://example.com",
    "status": 200,
    "method": "GET",
    "duration_seconds": 0.2692
  },
  "score": {
    "value": 71,
    "grade": "C",
    "risk_level": "HIGH",
    "total_findings": 11
  },
  "findings": [
    {
      "id": "ARGUS-CSP-001",
      "severity": "HIGH",
      "title": "Missing Content Security Policy"
    }
  ]
}`,
    },
  },
  {
    id: 'sarif',
    label: 'SARIF',
    command: 'argus-header https://example.com --sarif report.sarif',
    description:
      'Produce a SARIF 2.1.0 document with one result per finding and severity mapped to error, warning or note for code-scanning tools.',
    docs: '/docs/cli-reference#reports',
    output: {
      kind: 'code',
      language: 'json',
      filename: 'report.sarif (excerpt)',
      code: `{
  "$schema": "https://raw.githubusercontent.com/oasis-tcs/sarif-spec/master/Schemas/sarif-schema-2.1.0.json",
  "version": "2.1.0",
  "runs": [
    {
      "tool": { "driver": { "name": "Argus Header" } },
      "results": [
        {
          "ruleId": "ARGUS-CSP-001",
          "level": "error",
          "message": { "text": "Missing Content Security Policy" }
        }
      ]
    }
  ]
}`,
    },
  },
  {
    id: 'ci',
    label: 'CI gate',
    command: 'argus-header https://example.com --fail-on high --min-score 90',
    description:
      'Enable CI mode. A HIGH finding or a score below 90 makes the command exit 1, so a pipeline can block the change.',
    docs: '/docs/cli-reference#ci',
    output: {
      kind: 'terminal',
      title: 'ARGUS CI SECURITY CHECK',
      lines: [
        { tone: 'prompt', text: '$ argus-header https://example.com --fail-on high --min-score 90' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: '╭─ ARGUS CI SECURITY CHECK ──────────────╮' },
        { tone: 'text', text: '│ Target: https://example.com            │' },
        { tone: 'text', text: '│ Score: 71/100        Grade: C          │' },
        { tone: 'text', text: '│ HIGH findings: 2     MEDIUM findings: 2│' },
        { tone: 'text', text: '│ LOW findings: 7                        │' },
        { tone: 'danger', text: '│ Result: FAIL                           │' },
        { tone: 'danger', text: '│ Reason: HIGH severity finding detected │' },
        { tone: 'heading', text: '╰────────────────────────────────────────╯' },
        { tone: 'muted', text: 'Process exit code: 1' },
      ],
    },
  },
  {
    id: 'diff',
    label: 'Diff reports',
    command: 'argus-header diff before.json after.json',
    description:
      'Compare two saved JSON reports. The output summarises the score delta, fixed findings, new findings and overall posture. This transcript compares a report with itself, so the posture is UNCHANGED.',
    docs: '/docs/examples#diff',
    output: {
      kind: 'terminal',
      title: 'ARGUS SECURITY DIFF',
      lines: [
        { tone: 'prompt', text: '$ argus-header diff before.json after.json' },
        { tone: 'blank', text: '' },
        { tone: 'heading', text: '╭─ ARGUS SECURITY DIFF ──────────────────╮' },
        { tone: 'text', text: '│ Score                                  │' },
        { tone: 'text', text: '│   Before: 71                           │' },
        { tone: 'text', text: '│   After:  71                           │' },
        { tone: 'text', text: '│   Change: +0                           │' },
        { tone: 'blank', text: '│                                        │' },
        { tone: 'text', text: '│ Security posture: UNCHANGED            │' },
        { tone: 'heading', text: '╰────────────────────────────────────────╯' },
      ],
    },
  },
]

export const CONFIG_EXAMPLE = `target:
  timeout: 10
  redirects: true
  method: GET

rules:
  csp: true
  cors: true
  cookies: true
  hsts: true
  cache: true
  cross_origin: false
  referrer: true
  permissions: false
  base_headers: true

policy:
  minimum_score: 75
  fail_on: medium`

export const JSON_SCHEMA_EXAMPLE = `{
  "schema_version": "0.8",
  "tool": { "name": "Argus Header", "version": "0.8.0" },
  "scan": {
    "id": "2c2aa190",
    "target": "https://example.com",
    "final_url": "https://example.com/",
    "timestamp": "2026-10-20T02:32:41.316572+00:00",
    "duration_seconds": 0.2692,
    "method": "GET",
    "status": 200
  },
  "score": {
    "value": 71,
    "grade": "C",
    "risk_level": "HIGH",
    "penalty": 29,
    "total_findings": 11,
    "categories": {
      "Content": 16,
      "Transport": 13,
      "Browser": 15,
      "Isolation": 12,
      "Cookies": 15
    },
    "max_per_category": 25,
    "breakdown": { "CRITICAL": 0, "HIGH": 2, "MEDIUM": 2, "LOW": 7 },
    "weights": {
      "Content": 25,
      "Transport": 20,
      "Browser": 25,
      "Isolation": 15,
      "Cookies": 15
    }
  },
  "summary": {
    "total_findings": 11,
    "critical": 0,
    "high": 2,
    "medium": 2,
    "low": 7
  },
  "headers": { "Content-Type": "text/html; charset=utf-8" },
  "findings": [],
  "config": null
}`
