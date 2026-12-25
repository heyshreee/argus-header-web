import { useState } from 'react'
import CopyButton from './CopyButton'
import { Link } from 'react-router-dom'
import demo from '../data/dashboard-demo.json'
import '../styles/dashboard-demo.css'

// Generated with Argus Header against simulated responses. No target is fetched.
const { after } = demo
const modes = { after: 'Current report', before: 'Baseline', compare: 'Compare reports' }

export default function DashboardDemo() {
  const [mode, setMode] = useState('after')
  return (
    <section className="home-section" id="dashboard-demo" aria-labelledby="demo-title">
      <div className="home-section__inner">
        <div className="home-head">
          <h2 id="demo-title">Try the dashboard</h2>
          <p>Review sample findings for example.com. Choose Compare reports to explore a second target,
            see what changed and try CI limits.</p>
        </div>
        <div className="review-demo">
          <div className="review-demo__bar">
            <strong>Response inspector</strong>
            <span>v{after.tool.version} · Sample data</span>
          </div>
          <div className="review-demo__modes" role="group" aria-label="Sample report view">
            {Object.entries(modes).map(([key, label]) => (
              <button key={key} type="button" aria-pressed={mode === key} onClick={() => setMode(key)}>
                {label}
              </button>
            ))}
          </div>
          {mode === 'compare' ? <Comparison /> : <ReportView key={mode} mode={mode} />}
          <div className="review-demo__bar">
            <span>No uploads or target requests</span>
            <Link to="/docs/examples#dashboard" className="text-link">Open your own reports locally →</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Comparison() {
  const [index, setIndex] = useState(0)
  const [preset, setPreset] = useState('')
  const preview = demo.previews[preset]
  const comparison = preview ? {
    policy: preview.policy,
    passed: preview.passed,
    added_targets: demo.comparison.added_targets,
    removed_targets: demo.comparison.removed_targets,
    comparisons: demo.comparison.comparisons.map((item, i) => ({
      ...item, violations: preview.violations[i],
    })),
  } : demo.comparison
  const command = 'argus-header diff before.json after.json' + (preview
    ? ` --fail-on-new ${preview.policy.fail_on_new} --max-score-drop ${preview.policy.max_score_drop}`
    : '')
  const { method, version, rules } = comparison.comparisons[index].context
  const fields = Object.entries({ Method: method, Version: version, ...rules })
  const changed = fields.filter(([, field]) => field.status === 'changed')
  const display = value => typeof value === 'boolean' ? (value ? 'on' : 'off') : value
  return (
    <>
      <div className="review-demo__bar">
        <label>CI preview{' '}
          <select value={preset} onChange={event => setPreset(event.target.value)}>
            <option value="">No limits</option>
            {demo.previews.map(({ policy }, i) => (
              <option key={i} value={i}>{policy.fail_on_new} or higher · allow {policy.max_score_drop} points</option>
            ))}
          </select>
        </label>
        <strong aria-live="polite">{preview ? (preview.passed ? 'CI passed' : 'CI failed') : 'Informational'}</strong>
      </div>
      <div className="review-demo__targets" role="group" aria-label="Batch overview">
        {comparison.comparisons.map((item, i) => (
          <button key={item.target} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <strong>{item.target}</strong>
            <span>{item.score_before} → {item.score_after} · {item.new.length} new · {item.fixed.length} resolved</span>
            {preview && <span>{item.violations.length ? item.violations.join(' ') : 'Pass'}</span>}
          </button>
        ))}
      </div>
      <div className="review-demo__bar">
        <code>{command}</code>
        <CopyButton key={command} value={command} label="Copy command" />
      </div>
      <p className="review-demo__context">
        {changed.length ? 'Recorded changes · ' + changed.map(([label, item]) =>
          label + ' ' + display(item.before) + ' → ' + display(item.after)).join(' · ')
          : 'Recorded method, version and rule settings match.'}
      </p>
      <ReportView key={index} comparison={comparison} index={index} />
    </>
  )
}

function ReportView({ mode, comparison, index }) {
  const comparing = Boolean(comparison)
  const report = demo[mode]
  const diff = comparison?.comparisons[index]
  const rows = comparing ? [
    ...diff.new.map(item => ({ ...item, change: 'New' })),
    ...diff.fixed.map(item => ({ ...item, change: 'Resolved' })),
  ] : report.findings
  const [severity, setSeverity] = useState('')
  const [category, setCategory] = useState('')
  const [query, setQuery] = useState('')
  const visible = rows.filter(item =>
    (!severity || item.severity === severity) &&
    (!category || item.category === category) &&
    [item.id, item.title].some(value => value.toLowerCase().includes(query.trim().toLowerCase()))
  )
  const metrics = comparing
    ? { Before: diff.score_before, After: diff.score_after, Change: (diff.score_delta > 0 ? '+' : '') + diff.score_delta,
        New: diff.new.length, Resolved: diff.fixed.length }
    : { Score: report.score.value + '/100', Grade: report.score.grade, High: report.summary.high,
        Medium: report.summary.medium, Low: report.summary.low }
  return (
    <>
      <dl className="review-demo__metrics">
        {Object.entries(metrics).map(([label, value]) => (
          <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
        ))}
      </dl>
      <div className="review-demo__filters">
        <input type="search" aria-label="Search sample findings" placeholder="Search rule ID or title"
          value={query} onChange={event => setQuery(event.target.value)} />
        <select aria-label="Sample severity" value={severity} onChange={event => setSeverity(event.target.value)}>
          <option value="">All severities</option>
          {['HIGH', 'MEDIUM', 'LOW'].map(level => <option key={level}>{level}</option>)}
        </select>
        {!comparing && (
          <select aria-label="Sample category" value={category} onChange={event => setCategory(event.target.value)}>
            <option value="">All categories</option>
            {[...new Set(rows.map(item => item.category))].map(name => <option key={name}>{name}</option>)}
          </select>
        )}
        <button type="button" onClick={() => { setQuery(''); setSeverity(''); setCategory('') }}>Reset filters</button>
      </div>
      <div className="review-demo__bar">
        <span role="status" aria-label="Visible rows">{visible.length} of {rows.length} {comparing ? (rows.length === 1 ? 'change' : 'changes') : 'findings'}</span>
        {comparing ? (
          <a className="text-link" download="argus-sample-comparison.json"
            href={'data:application/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(comparison, null, 2))}>
            Download comparison ↓
          </a>
        ) : <span>{report.scan.method} · {report.connection.http_version} · {report.connection.tls.version}</span>}
      </div>
      {!visible.length && <p className="review-demo__empty">No findings match these filters.</p>}
      {visible.map(item => {
        const side = item.change === 'Resolved' ? 'before' : 'after'
        const source = index ? demo.extraFindings[side] : demo[side].findings
        const detail = comparing ? source.find(finding => finding.id === item.id) : item
        return (
          <details key={item.id}>
            <summary>
              <span className={'review-demo__level is-' + item.severity}>{item.severity}</span>
              <code>{item.id}</code>
              <span>{item.change && <strong>{item.change} · </strong>}{item.title}</span>
            </summary>
            <p>{detail.evidence}. {detail.recommendation}</p>
          </details>
        )
      })}
    </>
  )
}
