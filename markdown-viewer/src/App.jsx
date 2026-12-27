import { useEffect, useMemo, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeSlug from 'rehype-slug'
import {
  CircleAlertIcon,
  FileTextIcon,
  ListIcon,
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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import { cn } from '@/lib/utils'
import { extractHeadings } from '@/lib/toc'
import { applyTheme, getInitialTheme, saveTheme } from '@/lib/theme'

const rehypePlugins = [rehypeSlug]

const headingIndent = {
  1: 'pl-0',
  2: 'pl-2',
  3: 'pl-4',
  4: 'pl-6',
  5: 'pl-8',
  6: 'pl-10',
}

function TableOfContents({ headings, onNavigate }) {
  return (
    <nav aria-label="Table of contents">
      <ul className="flex flex-col gap-1">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => onNavigate?.(event, heading.id)}
              className={cn(
                'block truncate rounded-sm px-2 py-1 text-xs/relaxed text-muted-foreground transition-colors hover:bg-muted hover:text-foreground',
                headingIndent[heading.level],
              )}
              title={heading.text}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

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
      <header className="sticky top-0 z-10 border-b bg-card">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-2">
            <FileTextIcon className="size-5 text-muted-foreground" />
            <h1 className="font-heading text-lg font-semibold tracking-tight">
              Markdown Viewer
            </h1>
          </div>
          <div className="flex items-center gap-2">
            {headings.length > 0 && (
              <Dialog open={tocOpen} onOpenChange={setTocOpen}>
                <DialogTrigger
                  render={
                    <Button
                      variant="outline"
                      size="icon-lg"
                      className="xl:hidden"
                      aria-label="Open table of contents"
                      title="Table of contents"
                    />
                  }
                >
                  <ListIcon />
                </DialogTrigger>
                <DialogContent className="max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle>Table of contents</DialogTitle>
                    <DialogDescription>
                      Jump to a heading in this document.
                    </DialogDescription>
                  </DialogHeader>
                  <TableOfContents
                    headings={headings}
                    onNavigate={handleMobileTocNavigate}
                  />
                </DialogContent>
              </Dialog>
            )}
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
            <Button size="lg" onClick={openFilePicker}>
              <UploadIcon data-icon="inline-start" />
              Choose markdown file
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

      <div className="flex w-full flex-1 justify-center px-6 py-6 relative">
        {headings.length > 0 && (
          <aside className="fixed top-22.5 left-[max(1.5rem,calc(50%_-_38rem))] hidden w-52 xl:block">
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
                  <article className="prose prose-stone max-w-none dark:prose-invert prose-headings:font-heading prose-a:text-link prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:font-mono prose-code:text-[0.9em] prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:overflow-x-auto prose-pre:rounded-lg prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:text-foreground">
                    <ReactMarkdown rehypePlugins={rehypePlugins}>
                      {markdown}
                    </ReactMarkdown>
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
    </div>
  )
}

export default App
