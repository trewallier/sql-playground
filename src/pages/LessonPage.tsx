import { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getLesson, getLessonDataset } from '../content'
import { Workbench } from '../components/Workbench'
import { useDb } from '../db/useDb'
import { checkLessonStep, type StepCheck } from '../lib/checkStep'
import type { QueryResult } from '../db/SqlEngine'

export function LessonPage() {
  const { lessonId = '' } = useParams()
  const lesson = getLesson(lessonId)
  const { loadDataset } = useDb()
  const [stepIndex, setStepIndex] = useState(0)
  const [sqlByStep, setSqlByStep] = useState<Record<string, string>>({})
  const [checkByStep, setCheckByStep] = useState<Record<string, StepCheck | null>>({})

  const dataset = useMemo(() => (lesson ? getLessonDataset(lesson) : null), [lesson])
  const step = lesson?.steps[stepIndex]
  const sql = (step && sqlByStep[step.id]) || step?.starterSql || ''
  const check = step ? (checkByStep[step.id] ?? null) : null

  useEffect(() => {
    if (!lesson || !dataset) return
    void loadDataset(dataset.id, dataset.seedSql)
  }, [dataset, lesson, loadDataset])

  if (!lesson || !dataset || !step) {
    return (
      <div className="missing">
        <h1>Lesson not found</h1>
        <p>
          No lesson with id <code>{lessonId}</code>.{' '}
          <Link to="/lessons/getting-started">Open the demo lesson</Link>.
        </p>
      </div>
    )
  }

  const onSqlChange = (value: string) => {
    setSqlByStep((prev) => ({ ...prev, [step.id]: value }))
  }

  const onAfterRun = (results: QueryResult[]) => {
    setCheckByStep((prev) => ({
      ...prev,
      [step.id]: checkLessonStep(step, results),
    }))
  }

  return (
    <Workbench
      title={lesson.title}
      subtitle={lesson.summary}
      initialSql={step.starterSql ?? ''}
      sql={sql}
      onSqlChange={onSqlChange}
      onAfterRun={onAfterRun}
      toolbar={
        <div className="step-controls">
          <button
            type="button"
            className="btn ghost"
            disabled={stepIndex === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
          >
            Prev
          </button>
          <span className="step-indicator">
            Step {stepIndex + 1} / {lesson.steps.length}
          </span>
          <button
            type="button"
            className="btn ghost"
            disabled={stepIndex >= lesson.steps.length - 1}
            onClick={() => setStepIndex((i) => Math.min(lesson.steps.length - 1, i + 1))}
          >
            Next
          </button>
        </div>
      }
      footer={
        <aside className="lesson-prompt">
          <h2>Task</h2>
          <p>{step.prompt}</p>
          {step.hint && (
            <details>
              <summary>Hint</summary>
              <p>{step.hint}</p>
            </details>
          )}
          {check && (
            <p className={`check ${check.ok ? 'ok' : 'fail'}`} role="status">
              {check.message}
            </p>
          )}
          <p className="workbench-footnote">Dataset: {dataset.title}</p>
        </aside>
      }
    />
  )
}
