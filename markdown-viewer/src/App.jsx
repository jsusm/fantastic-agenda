import { useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  CircleAlertIcon,
  FileTextIcon,
  MoonIcon,
  SunIcon,
  UploadIcon,
} from 'lucide-react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { applyTheme, getInitialTheme, saveTheme } from '@/lib/theme'

function App() {
  const inputRef = useRef(null)
  const [fileName, setFileName] = useState('')
  const [markdown, setMarkdown] = useState('')
  const [error, setError] = useState('')
  const [theme, setTheme] = useState(getInitialTheme)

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
      <header className="border-b bg-card">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-2">
            <FileTextIcon className="size-5 text-muted-foreground" />
            <h1 className="font-heading text-lg font-semibold tracking-tight">
              Markdown Viewer
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button size="lg" onClick={openFilePicker}>
              <UploadIcon data-icon="inline-start" />
              Choose markdown file
            </Button>
            <Button
              variant="outline"
              size="icon-lg"
              onClick={toggleTheme}
              aria-label={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
              title={
                theme === 'dark'
                  ? 'Switch to light mode'
                  : 'Switch to dark mode'
              }
            >
              {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            </Button>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".md,.markdown,text/markdown"
            onChange={handleFileChange}
            className="sr-only"
            aria-label="Markdown file"
          />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-4 px-6 py-6">
        {error && (
          <Alert variant="destructive">
            <CircleAlertIcon />
            <AlertTitle>Could not read file</AlertTitle>
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {fileName ? (
          <Card>
            <CardHeader className="border-b">
              <CardTitle className="truncate">{fileName}</CardTitle>
              <CardDescription>Markdown preview</CardDescription>
              <CardAction>
                <Badge variant="secondary">Markdown</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              {markdown ? (
                <article className="prose prose-stone max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-primary prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.9em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:text-foreground">
                  <ReactMarkdown>{markdown}</ReactMarkdown>
                </article>
              ) : (
                <p className="text-muted-foreground">This file is empty.</p>
              )}
            </CardContent>
          </Card>
        ) : (
          <Empty className="flex-1 border">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                <FileTextIcon />
              </EmptyMedia>
              <EmptyTitle>No markdown file loaded</EmptyTitle>
              <EmptyDescription>
                Choose a <code>.md</code> or <code>.markdown</code> file to
                preview it here.
              </EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button variant="outline" onClick={openFilePicker}>
                <UploadIcon data-icon="inline-start" />
                Choose markdown file
              </Button>
            </EmptyContent>
          </Empty>
        )}
      </main>
    </div>
  )
}

export default App
