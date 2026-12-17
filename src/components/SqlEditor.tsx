import CodeMirror from '@uiw/react-codemirror'
import { sql } from '@codemirror/lang-sql'
import { keymap } from '@codemirror/view'
import { defaultKeymap, history, historyKeymap } from '@codemirror/commands'
import { EditorView } from '@codemirror/view'

type SqlEditorProps = {
  value: string
  onChange: (value: string) => void
  onRun: () => void
  disabled?: boolean
}

export function SqlEditor({ value, onChange, onRun, disabled }: SqlEditorProps) {
  const extensions = [
    sql(),
    history(),
    keymap.of([
      ...defaultKeymap,
      ...historyKeymap,
      {
        key: 'Mod-Enter',
        run: () => {
          onRun()
          return true
        },
      },
    ]),
    EditorView.theme({
      '&': {
        fontSize: '14px',
        height: '100%',
        backgroundColor: 'transparent',
      },
      '.cm-scroller': {
        fontFamily: '"IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
        lineHeight: '1.55',
      },
      '.cm-content': {
        padding: '12px 0',
        caretColor: 'var(--accent)',
      },
      '.cm-gutters': {
        backgroundColor: 'transparent',
        border: 'none',
        color: 'var(--muted)',
      },
      '&.cm-focused': {
        outline: 'none',
      },
    }),
  ]

  return (
    <div className={`sql-editor${disabled ? ' is-disabled' : ''}`}>
      <CodeMirror
        value={value}
        height="100%"
        extensions={extensions}
        onChange={onChange}
        editable={!disabled}
        basicSetup={{
          lineNumbers: true,
          foldGutter: false,
          highlightActiveLine: true,
          highlightActiveLineGutter: false,
        }}
      />
    </div>
  )
}
