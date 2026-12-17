import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { SqlEngine } from '../db/SqlEngine'
import { checkLessonStep } from '../lib/checkStep'
import { getLessonDataset, lessons } from './index'

const __dirname = dirname(fileURLToPath(import.meta.url))
const wasmFile = readFileSync(join(__dirname, '../../public/sql-wasm.wasm'))
const wasmBinary = wasmFile.buffer.slice(
  wasmFile.byteOffset,
  wasmFile.byteOffset + wasmFile.byteLength,
)

describe('lesson starter SQL', () => {
  it('passes soft checks for every step', async () => {
    for (const lesson of lessons) {
      const dataset = getLessonDataset(lesson)
      const engine = new SqlEngine({ wasmBinary })
      await engine.init(dataset.seedSql)

      for (const step of lesson.steps) {
        const outcome = engine.exec(step.starterSql ?? '')
        const check = checkLessonStep(step, outcome.results)
        expect(check.ok, `${lesson.id}/${step.id}: ${check.message}`).toBe(true)
      }

      engine.close()
    }
  })
})
