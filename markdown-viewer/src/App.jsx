import { useEffect, useMemo, useRef, useState } from 'react'
import { CircleAlertIcon, UploadIcon } from 'lucide-react'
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
  const dragDepthRef = useRef(0)
  const [fileName, setFileName] = useState('')
  const [markdown, setMarkdown] = useState('')
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)
  const [tocOpen, setTocOpen] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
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

  async function loadFile(file) {
    setError('')
    setFileName(file.name)

    try {
      const content = await file.text()
      setMarkdown(content)
    } catch {
      setFileName('')
      setMarkdown('')
      setError('Could not read that file. Please try another markdown file.')
    }
  }

  async function handleFileChange(event) {
    const file = event.target.files?.[0]
    if (!file) return

    event.target.value = ''
    await loadFile(file)
  }

  function hasDraggedFiles(event) {
    return Array.from(event.dataTransfer?.types ?? []).includes('Files')
  }

  function handleDragEnter(event) {
    if (!hasDraggedFiles(event)) return

    event.preventDefault()
    dragDepthRef.current += 1
    setIsDragging(true)
  }

  function handleDragOver(event) {
    if (!hasDraggedFiles(event)) return

    event.preventDefault()
    event.dataTransfer.dropEffect = 'copy'
  }

  function handleDragLeave() {
    if (dragDepthRef.current === 0) return

    dragDepthRef.current -= 1
    if (dragDepthRef.current === 0) {
      setIsDragging(false)
    }
  }

  async function handleDrop(event) {
    if (!hasDraggedFiles(event)) return

    event.preventDefault()
    dragDepthRef.current = 0
    setIsDragging(false)

    const file = event.dataTransfer.files?.[0]
    if (file) {
      await loadFile(file)
    }
  }

  return (
    <div
      className="flex min-h-screen flex-col bg-background text-foreground"
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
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

      {isDragging && (
        <div
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed inset-0 z-50 flex items-center justify-center bg-background/80 p-6 backdrop-blur-sm"
        >
          <Card className="border-2 border-dashed border-primary px-8 py-10 shadow-lg">
            <CardContent className="flex flex-col items-center gap-3 text-center">
              <UploadIcon className="size-10 text-muted-foreground" />
              <p className="font-heading text-base font-semibold">
                Drop your markdown file to display it
              </p>
              <p className="text-xs/relaxed text-muted-foreground">
                Release the file anywhere on this page.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

export default App
