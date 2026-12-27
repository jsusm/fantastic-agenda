import { useState } from 'react'
import ReactMarkdown from 'react-markdown'

function App() {
  const [fileName, setFileName] = useState('')
  const [markdown, setMarkdown] = useState('')
  const [error, setError] = useState('')

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setError('')
    setFileName(file.name)

    try {
      const content = await file.text()
      setMarkdown(content)
    } catch {
      setMarkdown('')
      setError('Could not read that file. Please try another markdown file.')
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-700 dark:bg-slate-950 dark:text-slate-300">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="m-0 text-xl font-bold text-slate-900 dark:text-slate-50">
          Markdown Viewer
        </h1>
        <label className="inline-flex cursor-pointer items-center rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white transition hover:brightness-110 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-violet-600 dark:bg-violet-500 dark:focus-within:outline-violet-400">
          <span>Choose markdown file</span>
          <input
            type="file"
            accept=".md,.markdown,text/markdown"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </header>

      {fileName && (
        <p className="border-b border-slate-200 px-6 py-2 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
          Showing: {fileName}
        </p>
      )}
      {error && (
        <p className="mx-6 mt-4 rounded-lg bg-red-50 px-4 py-3 text-red-800 dark:bg-red-950 dark:text-red-200">
          {error}
        </p>
      )}

      <main className="mx-auto w-full max-w-3xl flex-1 px-6 py-6">
        {markdown ? (
          <article className="prose prose-slate max-w-none dark:prose-invert prose-a:text-violet-600 dark:prose-a:text-violet-400 prose-code:rounded prose-code:bg-slate-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.9em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none dark:prose-code:bg-slate-800 prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:bg-slate-100 prose-pre:text-slate-800 dark:prose-pre:bg-slate-800 dark:prose-pre:text-slate-200">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </article>
        ) : (
          <p className="mt-12 text-center text-slate-500 dark:text-slate-400">
            Select a{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-slate-800">
              .md
            </code>{' '}
            or{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[0.9em] dark:bg-slate-800">
              .markdown
            </code>{' '}
            file to preview it here.
          </p>
        )}
      </main>
    </div>
  )
}

export default App
