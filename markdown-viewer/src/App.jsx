import { useEffect, useMemo, useRef, useState } from 'react'
import { CircleAlertIcon } from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import MarkdownEmptyState from '@/components/MarkdownEmptyState'
import MarkdownPreview from '@/components/MarkdownPreview'
import TableOfContents from '@/components/TableOfContents'
import ViewerHeader from '@/components/ViewerHeader'
import { extractHeadings } from '@/lib/toc'
import { applyTheme, getInitialTheme, saveTheme } from '@/lib/theme'

function App() {
  const inputRef = useRef(null)
  const [fileName, setFileName] = useState('')
  const [markdown, setMarkdown] = useState('')
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  const [tocOpen, setTocOpen] = useState(false)
  const headings = useMemo(() => extractHeadings(markdown), [markdown])

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    saveTheme(nextTheme)
    setTheme(nextTheme)
  }

  function openFilePicker() {
    inputRef.current?.click()
  }

  function handleMobileTocNavigate(event, id) {
    event.preventDefault()
    setTocOpen(false)

    window.setTimeout(() => {
      const heading = document.getElementById(id)
      heading?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      window.history.replaceState(null, '', `#${id}`)
    }, 0)
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    setError('')
    setFileName(file.name)

    try {
      const content = await file.text()
      setMarkdown(content)
    } catch {
      setFileName('')
      setMarkdown('')
      setError('Could not read that file. Please try another markdown file.')
    } finally {
      event.target.value = ''
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <ViewerHeader
        headings={headings}
        tocOpen={tocOpen}
        onTocOpenChange={setTocOpen}
        onMobileTocNavigate={handleMobileTocNavigate}
        theme={theme}
        onToggleTheme={toggleTheme}
        inputRef={inputRef}
        onChooseFile={openFilePicker}
        onFileChange={handleFileChange}
      />

      <div className="flex w-full flex-1 justify-center px-6 py-6">
        {headings.length > 0 && (
          <aside className="fixed top-24 left-[max(1.5rem,calc(50%_-_38rem))] hidden w-52 xl:block">
            <Card className="max-h-[calc(100vh-8rem)] overflow-y-auto">
              <CardHeader>
                <CardTitle>Table of contents</CardTitle>
              </CardHeader>
              <CardContent>
                <TableOfContents headings={headings} />
              </CardContent>
            </Card>
          </aside>
        )}

        <main className="flex w-full max-w-3xl min-w-0 flex-col gap-4">
          {error && (
            <Alert variant="destructive">
              <CircleAlertIcon />
              <AlertTitle>Could not read file</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {fileName ? (
            <MarkdownPreview fileName={fileName} markdown={markdown} />
          ) : (
            <MarkdownEmptyState onChooseFile={openFilePicker} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
