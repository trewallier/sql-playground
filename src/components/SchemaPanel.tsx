import type { TableSchema } from '../db/SqlEngine'

type SchemaPanelProps = {
  schema: TableSchema[]
  compact?: boolean
}

export function SchemaPanel({ schema, compact }: SchemaPanelProps) {
  if (schema.length === 0) {
    return <p className="schema-empty">No tables loaded yet.</p>
  }

  return (
    <div className={`schema-panel${compact ? ' is-compact' : ''}`}>
      {schema.map((table) => (
        <details key={table.name} open={!compact}>
          <summary>{table.name}</summary>
          <ul>
            {table.columns.map((column) => (
              <li key={column.name}>
                <span className="col-name">{column.name}</span>
                <span className="col-type">
                  {column.type}
                  {column.pk ? ' · PK' : ''}
                  {column.notnull ? ' · NOT NULL' : ''}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  )
}
