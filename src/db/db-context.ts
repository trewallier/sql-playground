import { createContext } from 'react'
import type { ExecOutcome, TableSchema } from './SqlEngine'

export type DbContextValue = {
  ready: boolean
  loading: boolean
  error: string | null
  datasetId: string | null
  schema: TableSchema[]
  loadDataset: (datasetId: string, seedSql: string) => Promise<void>
  reset: () => Promise<void>
  exec: (sql: string) => ExecOutcome
  refreshSchema: () => void
}

export const DbContext = createContext<DbContextValue | null>(null)
