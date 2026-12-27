import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import './App.css'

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
    <div className="app">
      <header className="toolbar">
        <h1>Markdown Viewer</h1>
        <label className="file-picker">
          <span>Choose markdown file</span>
          <input
            type="file"
            accept=".md,.markdown,text/markdown"
            onChange={handleFileChange}
          />
        </label>
      </header>

      {fileName && <p className="file-name">Showing: {fileName}</p>}
      {error && <p className="error">{error}</p>}

      <main className="content">
        {markdown ? (
          <article className="markdown-body">
            <ReactMarkdown>{markdown}</ReactMarkdown>
          </article>
        ) : (
          <p className="empty-state">
            Select a `.md` or `.markdown` file to preview it here.
          </p>
        )}
      </main>
    </div>
  )
}

export default App
