import type { LessonStep } from '../content/types'
import type { QueryResult } from '../db/SqlEngine'

export type StepCheck = {
  ok: boolean
  message: string
}

export function checkLessonStep(step: LessonStep, results: QueryResult[]): StepCheck {
  if (!step.expectedColumns && step.minRows == null) {
    return { ok: true, message: 'Query ran. Compare the result with the prompt.' }
  }

  if (results.length === 0) {
    return {
      ok: false,
      message: 'No result set returned. Run a SELECT that produces rows.',
    }
  }

  const primary = results[0]
  if (step.expectedColumns) {
    const actual = primary.columns.map((c) => c.toLowerCase())
    const expected = step.expectedColumns.map((c) => c.toLowerCase())
    const missing = expected.filter((col) => !actual.includes(col))
    if (missing.length > 0) {
      return {
        ok: false,
        message: `Expected columns including: ${step.expectedColumns.join(', ')}`,
      }
    }
  }

  if (step.minRows != null && primary.values.length < step.minRows) {
    return {
      ok: false,
      message: `Expected at least ${step.minRows} row(s), got ${primary.values.length}.`,
    }
  }

  return { ok: true, message: 'Looks good — move to the next step when ready.' }
}
