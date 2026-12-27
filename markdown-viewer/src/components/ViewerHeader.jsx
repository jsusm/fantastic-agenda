import {
  FileTextIcon,
  ListIcon,
  MoonIcon,
  SunIcon,
  UploadIcon,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import TableOfContents from '@/components/TableOfContents'

function ViewerHeader({
  headings,
  tocOpen,
  onTocOpenChange,
  onMobileTocNavigate,
  theme,
  onToggleTheme,
  inputRef,
  onChooseFile,
  onFileChange,
}) {
  const nextThemeLabel =
    theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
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
            <Dialog open={tocOpen} onOpenChange={onTocOpenChange}>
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
                  onNavigate={onMobileTocNavigate}
                />
              </DialogContent>
            </Dialog>
          )}
          <Button
            variant="outline"
            size="icon-lg"
            onClick={onToggleTheme}
            aria-label={nextThemeLabel}
            title={nextThemeLabel}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </Button>
          <Button size="lg" onClick={onChooseFile}>
            <UploadIcon data-icon="inline-start" />
            Choose markdown file
          </Button>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept=".md,.markdown,text/markdown"
          onChange={onFileChange}
          className="sr-only"
          aria-label="Markdown file"
        />
      </div>
    </header>
  )
}

export default ViewerHeader
