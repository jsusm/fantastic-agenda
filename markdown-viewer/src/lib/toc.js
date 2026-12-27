import GithubSlugger from 'github-slugger'
import { toString } from 'mdast-util-to-string'
import remarkParse from 'remark-parse'
import { unified } from 'unified'

const parser = unified().use(remarkParse)

export function extractHeadings(markdown) {
  if (!markdown) return []

  const tree = parser.parse(markdown)
  const slugger = new GithubSlugger()
  const headings = []

  function visit(node) {
    if (node.type === 'heading') {
      const text = toString(node)
      const id = slugger.slug(text)

      if (text.trim()) {
        headings.push({
          id,
          text: text.trim(),
          level: node.depth,
        })
      }
    }

    if (node.children) {
      for (const child of node.children) {
        visit(child)
      }
    }
  }

  visit(tree)
  return headings
}
