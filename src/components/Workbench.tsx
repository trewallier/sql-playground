import { useCallback, useState, type ReactNode } from 'react'
import type { QueryResult } from '../db/SqlEngine'
import { useDb } from '../db/useDb'
import { ResultTable } from './ResultTable'
import { SchemaPanel } from './SchemaPanel'
import { SqlEditor } from './SqlEditor'

type WorkbenchProps = {
  title: string
  subtitle?: string
  initialSql: string
  sql: string
  onSqlChange: (sql: string) => void
  toolbar?: ReactNode
  footer?: ReactNode
  onAfterRun?: (results: QueryResult[]) => void
}

export function Workbench({
  title,
  subtitle,
  initialSql,
  sql,
  onSqlChange,
  toolbar,
  footer,
  onAfterRun,
}: WorkbenchProps) {
  const { ready, loading, error, schema, exec, reset } = useDb()
  const [results, setResults] = useState<QueryResult[]>([])
  const [changes, setChanges] = useState(0)
  const [durationMs, setDurationMs] = useState<number | undefined>()
  const [runError, setRunError] = useState<string | null>(null)
  const [schemaOpen, setSchemaOpen] = useState(false)

  const run = useCallback(() => {
    if (!ready) return
    setRunError(null)
    try {
      const outcome = exec(sql)
      setResults(outcome.results)
      setChanges(outcome.changes)
      setDurationMs(outcome.durationMs)
      onAfterRun?.(outcome.results)
    } catch (err) {
      setResults([])
      setChanges(0)
      setDurationMs(undefined)
      setRunError(err instanceof Error ? err.message : String(err))
    }
  }, [exec, onAfterRun, ready, sql])

  const handleReset = useCallback(async () => {
    await reset()
    onSqlChange(initialSql)
    setResults([])
    setChanges(0)
    setDurationMs(undefined)
    setRunError(null)
  }, [initialSql, onSqlChange, reset])

  return (
    <section className="workbench">
      <header className="workbench-header">
        <div>
          <h1>{title}</h1>
          {subtitle && <p className="workbench-subtitle">{subtitle}</p>}
        </div>
        <div className="workbench-actions">
          {toolbar}
          <button type="button" className="btn ghost" onClick={() => void handleReset()} disabled={loading}>
            Reset DB
          </button>
          <button type="button" className="btn primary" onClick={run} disabled={!ready || loading}>
            Run
          </button>
        </div>
      </header>

      {(error || runError) && (
        <div className="banner error" role="alert">
          {error || runError}
        </div>
      )}

      <div className="workbench-grid">
        <aside className="workbench-schema">
          <button
            type="button"
            className="schema-toggle"
            onClick={() => setSchemaOpen((open) => !open)}
            aria-expanded={schemaOpen}
          >
            Tables {schemaOpen ? '▾' : '▸'}
          </button>
          <div className={`schema-body${schemaOpen ? ' is-open' : ''}`}>
            <SchemaPanel schema={schema} />
          </div>
        </aside>

        <div className="workbench-main">
          <div className="panel editor-panel">
            <div className="panel-label">
              SQL <span className="hint">Ctrl/Cmd+Enter</span>
            </div>
            <SqlEditor value={sql} onChange={onSqlChange} onRun={run} disabled={!ready || loading} />
          </div>

          <div className="panel results-panel">
            <div className="panel-label">Results</div>
            <ResultTable results={results} changes={changes} durationMs={durationMs} />
          </div>
        </div>
      </div>

      {footer}
    </section>
  )
}
