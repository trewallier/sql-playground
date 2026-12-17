import { useEffect, useMemo, useState } from 'react'
import { datasets, getDataset } from '../content'
import { Workbench } from '../components/Workbench'
import { useDb } from '../db/useDb'

const DEFAULT_SQL = `SELECT title, genre, price
FROM books
ORDER BY price DESC;`

export function PlaygroundPage() {
  const { loadDataset, datasetId, loading } = useDb()
  const [selectedId, setSelectedId] = useState(datasets[0]?.id ?? '')
  const [sql, setSql] = useState(DEFAULT_SQL)

  const selected = useMemo(() => getDataset(selectedId), [selectedId])

  useEffect(() => {
    if (!selected) return
    void loadDataset(selected.id, selected.seedSql)
  }, [loadDataset, selected])

  return (
    <Workbench
      title="Playground"
      subtitle={
        selected
          ? `${selected.title} — run any SQL against the in-browser SQLite database.`
          : 'Pick a dataset to begin.'
      }
      initialSql={DEFAULT_SQL}
      sql={sql}
      onSqlChange={setSql}
      toolbar={
        <label className="dataset-picker">
          <span>Dataset</span>
          <select
            value={selectedId}
            disabled={loading}
            onChange={(event) => setSelectedId(event.target.value)}
          >
            {datasets.map((dataset) => (
              <option key={dataset.id} value={dataset.id}>
                {dataset.title}
              </option>
            ))}
          </select>
        </label>
      }
      footer={
        datasetId && selected ? (
          <p className="workbench-footnote">{selected.description}</p>
        ) : null
      }
    />
  )
}
