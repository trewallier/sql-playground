import type { QueryResult } from '../db/SqlEngine'

type ResultTableProps = {
  results: QueryResult[]
  changes?: number
  durationMs?: number
  emptyMessage?: string
}

export function ResultTable({
  results,
  changes = 0,
  durationMs,
  emptyMessage = 'Run a query to see results here.',
}: ResultTableProps) {
  if (results.length === 0) {
    return (
      <div className="results-empty">
        <p>{emptyMessage}</p>
        {changes > 0 && (
          <p className="results-meta">
            {changes} row{changes === 1 ? '' : 's'} modified
            {durationMs != null ? ` · ${durationMs} ms` : ''}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="results-stack">
      {results.map((result, index) => (
        <div className="results-block" key={index}>
          <div className="results-meta">
            {result.values.length} row{result.values.length === 1 ? '' : 's'}
            {durationMs != null && index === 0 ? ` · ${durationMs} ms` : ''}
          </div>
          <div className="results-scroll">
            <table>
              <thead>
                <tr>
                  {result.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.values.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.map((cell, cellIndex) => (
                      <td key={cellIndex}>{formatCell(cell)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

function formatCell(value: unknown): string {
  if (value === null || value === undefined) return 'NULL'
  if (typeof value === 'object') return JSON.stringify(value)
  return String(value)
}
