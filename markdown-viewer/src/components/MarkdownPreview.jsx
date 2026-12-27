import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

const remarkPlugins = [remarkGfm]
const rehypePlugins = [
  rehypeSlug,
  [rehypeHighlight, { plainText: ['txt', 'text', 'plaintext'] }],
]

function MarkdownPreview({ fileName, markdown }) {
  return (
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
            <ReactMarkdown
              remarkPlugins={remarkPlugins}
              rehypePlugins={rehypePlugins}
            >
              {markdown}
            </ReactMarkdown>
          </article>
        ) : (
          <p className="text-muted-foreground">This file is empty.</p>
        )}
      </CardContent>
    </Card>
  )
}

export default MarkdownPreview
