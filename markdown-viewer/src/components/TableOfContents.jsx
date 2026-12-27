import { cn } from '@/lib/utils'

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

export default TableOfContents
