import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { SqlEngine, __resetSqlJsCacheForTests } from './SqlEngine'

const __dirname = dirname(fileURLToPath(import.meta.url))
const wasmFile = readFileSync(join(__dirname, '../../public/sql-wasm.wasm'))
const wasmBinary = wasmFile.buffer.slice(
  wasmFile.byteOffset,
  wasmFile.byteOffset + wasmFile.byteLength,
)

describe('SqlEngine', () => {
  let engine: SqlEngine

  beforeAll(() => {
    __resetSqlJsCacheForTests()
  })

  afterEach(() => {
    engine?.close()
  })

  it('seeds, queries, and reports schema', async () => {
    engine = new SqlEngine({ wasmBinary })

    await engine.init(`
      CREATE TABLE authors (id INTEGER PRIMARY KEY, name TEXT NOT NULL);
      INSERT INTO authors (id, name) VALUES (1, 'Ada'), (2, 'Grace');
    `)

    const outcome = engine.exec('SELECT name FROM authors ORDER BY id')
    expect(outcome.results).toHaveLength(1)
    expect(outcome.results[0].columns).toEqual(['name'])
    expect(outcome.results[0].values).toEqual([['Ada'], ['Grace']])

    const schema = engine.getSchema()
    expect(schema).toEqual([
      {
        name: 'authors',
        columns: [
          { name: 'id', type: 'INTEGER', notnull: false, pk: true },
          { name: 'name', type: 'TEXT', notnull: true, pk: false },
        ],
      },
    ])
  })

  it('resets to the original seed', async () => {
    engine = new SqlEngine({ wasmBinary })

    await engine.init(`
      CREATE TABLE notes (id INTEGER PRIMARY KEY, body TEXT);
      INSERT INTO notes (body) VALUES ('hello');
    `)

    engine.exec("INSERT INTO notes (body) VALUES ('extra')")
    expect(engine.exec('SELECT COUNT(*) AS c FROM notes').results[0].values[0][0]).toBe(2)

    await engine.reset()
    expect(engine.exec('SELECT COUNT(*) AS c FROM notes').results[0].values[0][0]).toBe(1)
  })
})
