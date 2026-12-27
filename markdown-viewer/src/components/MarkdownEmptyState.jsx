import { FileTextIcon, UploadIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'

function MarkdownEmptyState({ onChooseFile }) {
  return (
    <Empty className="flex-1 border">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FileTextIcon />
        </EmptyMedia>
        <EmptyTitle>No markdown file loaded</EmptyTitle>
        <EmptyDescription>
          Choose a <code>.md</code> or <code>.markdown</code> file to preview
          it here.
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button variant="outline" onClick={onChooseFile}>
          <UploadIcon data-icon="inline-start" />
          Choose markdown file
        </Button>
      </EmptyContent>
    </Empty>
  )
}

export default MarkdownEmptyState
