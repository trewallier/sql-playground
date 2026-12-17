import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { createSqlEngine, type SqlEngine, type TableSchema } from './SqlEngine'
import { DbContext } from './db-context'

export function DbProvider({ children }: { children: ReactNode }) {
  const [engine] = useState<SqlEngine>(() => createSqlEngine())
  const [ready, setReady] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [datasetId, setDatasetId] = useState<string | null>(null)
  const [schema, setSchema] = useState<TableSchema[]>([])

  const refreshSchema = useCallback(() => {
    if (!engine.isReady()) {
      setSchema([])
      return
    }
    setSchema(engine.getSchema())
  }, [engine])

  const loadDataset = useCallback(
    async (nextDatasetId: string, seedSql: string) => {
      setLoading(true)
      setError(null)
      try {
        await engine.loadDataset(seedSql)
        setDatasetId(nextDatasetId)
        setReady(true)
        setSchema(engine.getSchema())
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err))
        setReady(false)
      } finally {
        setLoading(false)
      }
    },
    [engine],
  )

  const reset = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      await engine.reset()
      setSchema(engine.getSchema())
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
    } finally {
      setLoading(false)
    }
  }, [engine])

  const exec = useCallback(
    (sql: string) => {
      const outcome = engine.exec(sql)
      setSchema(engine.getSchema())
      return outcome
    },
    [engine],
  )

  useEffect(() => {
    return () => engine.close()
  }, [engine])

  const value = useMemo(
    () => ({
      ready,
      loading,
      error,
      datasetId,
      schema,
      loadDataset,
      reset,
      exec,
      refreshSchema,
    }),
    [ready, loading, error, datasetId, schema, loadDataset, reset, exec, refreshSchema],
  )

  return <DbContext.Provider value={value}>{children}</DbContext.Provider>
}
