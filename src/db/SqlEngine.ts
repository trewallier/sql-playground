import initSqlJs, { type Database, type SqlJsStatic } from 'sql.js'

export type QueryResult = {
  columns: string[]
  values: unknown[][]
}

export type TableSchema = {
  name: string
  columns: Array<{ name: string; type: string; notnull: boolean; pk: boolean }>
}

export type ExecOutcome = {
  results: QueryResult[]
  changes: number
  durationMs: number
}

export type SqlEngineInitOptions = {
  /** Override WASM loading (useful in Node tests). */
  locateFile?: (file: string) => string
  wasmBinary?: ArrayBuffer
}

let SQL: SqlJsStatic | null = null

async function loadSqlJs(options: SqlEngineInitOptions = {}): Promise<SqlJsStatic> {
  if (SQL) return SQL

  const base =
    typeof import.meta !== 'undefined' && import.meta.env?.BASE_URL
      ? import.meta.env.BASE_URL
      : '/'

  SQL = await initSqlJs({
    locateFile: options.locateFile ?? ((file) => `${base}${file}`),
    ...(options.wasmBinary ? { wasmBinary: options.wasmBinary } : {}),
  })
  return SQL
}

/**
 * Thin wrapper around sql.js so the UI stays engine-agnostic.
 * In-memory only: call reset() + seed to restore a dataset.
 */
export class SqlEngine {
  private db: Database | null = null
  private seedSql = ''
  private initOptions: SqlEngineInitOptions

  constructor(initOptions: SqlEngineInitOptions = {}) {
    this.initOptions = initOptions
  }

  async init(seedSql = ''): Promise<void> {
    const sqlJs = await loadSqlJs(this.initOptions)
    this.db?.close()
    this.seedSql = seedSql
    this.db = new sqlJs.Database()
    if (seedSql.trim()) {
      this.db.run(seedSql)
    }
  }

  isReady(): boolean {
    return this.db !== null
  }

  async reset(): Promise<void> {
    await this.init(this.seedSql)
  }

  async loadDataset(seedSql: string): Promise<void> {
    await this.init(seedSql)
  }

  exec(sql: string): ExecOutcome {
    if (!this.db) {
      throw new Error('Database is not initialized')
    }

    const started = performance.now()
    const trimmed = sql.trim()
    if (!trimmed) {
      return { results: [], changes: 0, durationMs: 0 }
    }

    const results = this.db.exec(trimmed).map((result) => ({
      columns: result.columns,
      values: result.values as unknown[][],
    }))
    const changes = this.db.getRowsModified()
    const durationMs = Math.round((performance.now() - started) * 100) / 100

    return { results, changes, durationMs }
  }

  getSchema(): TableSchema[] {
    if (!this.db) {
      throw new Error('Database is not initialized')
    }

    const tableRows = this.db.exec(
      `SELECT name FROM sqlite_master
       WHERE type = 'table' AND name NOT LIKE 'sqlite_%'
       ORDER BY name`,
    )

    if (tableRows.length === 0) return []

    const names = tableRows[0].values.map((row) => String(row[0]))
    return names.map((name) => {
      const info = this.db!.exec(`PRAGMA table_info(${quoteIdent(name)})`)
      const columns =
        info[0]?.values.map((row) => ({
          name: String(row[1]),
          type: String(row[2] || 'ANY'),
          notnull: Boolean(row[3]),
          pk: Boolean(row[5]),
        })) ?? []
      return { name, columns }
    })
  }

  export(): Uint8Array {
    if (!this.db) {
      throw new Error('Database is not initialized')
    }
    return this.db.export()
  }

  close(): void {
    this.db?.close()
    this.db = null
  }
}

function quoteIdent(name: string): string {
  return `"${name.replaceAll('"', '""')}"`
}

export function createSqlEngine(options?: SqlEngineInitOptions): SqlEngine {
  return new SqlEngine(options)
}

/** Test helper: clear the cached sql.js module instance. */
export function __resetSqlJsCacheForTests(): void {
  SQL = null
}
