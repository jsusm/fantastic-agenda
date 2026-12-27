import { fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

function makeMarkdownFile(content, name = 'notes.md') {
  return new File(
    [new Blob([content], { type: 'text/markdown' })],
    name,
    { type: 'text/markdown' },
  )
}

describe('markdown viewer', () => {
  it('allows selecting a markdown file and renders its content', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(screen.getByText(/no markdown file loaded/i)).toBeInTheDocument()

    const header = screen.getByRole('banner')
    const chooseButton = within(header).getByRole('button', {
      name: /choose markdown file/i,
    })
    const fileInput = within(header).getByLabelText(/markdown file/i)

    const inputClickSpy = vi.spyOn(fileInput, 'click')
    await user.click(chooseButton)
    expect(inputClickSpy).toHaveBeenCalledTimes(1)
    inputClickSpy.mockRestore()

    const content = [
      '# Hello World',
      '',
      'This is **bold** text and a [link](https://example.com).',
      '',
      '- First item',
      '- Second item',
      '',
    ].join('\n')
    const file = new File([new Blob([content], { type: 'text/markdown' })], 'notes.md', {
      type: 'text/markdown',
    })

    await user.upload(fileInput, file)

    const heading = await screen.findByRole('heading', {
      level: 1,
      name: 'Hello World',
    })
    expect(heading).toBeInTheDocument()
    expect(screen.getByText('bold').tagName).toBe('STRONG')

    const link = screen.getByRole('link', { name: 'link' })
    expect(link).toHaveAttribute('href', 'https://example.com')

    const article = screen.getByRole('article')
    expect(within(article).getAllByRole('listitem')).toHaveLength(2)
    expect(screen.getByText('notes.md')).toBeInTheDocument()
    expect(screen.getByText('Markdown')).toBeInTheDocument()
    expect(
      screen.queryByText(/no markdown file loaded/i),
    ).not.toBeInTheDocument()
  })

  it('toggles between light and dark mode and persists the choice', async () => {
    const user = userEvent.setup()
    render(<App />)

    expect(document.documentElement).not.toHaveClass('dark')

    await user.click(
      screen.getByRole('button', { name: /switch to dark mode/i }),
    )

    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('markdown-viewer-theme')).toBe('dark')

    await user.click(
      screen.getByRole('button', { name: /switch to light mode/i }),
    )

    expect(document.documentElement).not.toHaveClass('dark')
    expect(localStorage.getItem('markdown-viewer-theme')).toBe('light')
  })

  it('restores the saved theme preference from localStorage', () => {
    localStorage.setItem('markdown-viewer-theme', 'dark')

    render(<App />)

    expect(document.documentElement).toHaveClass('dark')
    expect(
      screen.getByRole('button', { name: /switch to light mode/i }),
    ).toBeInTheDocument()
  })

  it('builds a table of contents with links to rendered headings', async () => {
    const user = userEvent.setup()
    render(<App />)

    const content = [
      '# Introduction',
      '',
      '## Details',
      '',
      '### Deep Dive',
      '',
      '## Details',
      '',
    ].join('\n')

    await user.upload(
      screen.getByLabelText(/markdown file/i),
      makeMarkdownFile(content),
    )

    await screen.findByRole('heading', { level: 1, name: 'Introduction' })

    const toc = screen.getByRole('navigation', { name: /table of contents/i })
    expect(
      within(toc).getByRole('link', { name: 'Introduction' }),
    ).toHaveAttribute('href', '#introduction')
    expect(within(toc).getByRole('link', { name: 'Deep Dive' })).toHaveAttribute(
      'href',
      '#deep-dive',
    )

    const detailLinks = within(toc).getAllByRole('link', { name: 'Details' })
    expect(detailLinks.map((link) => link.getAttribute('href'))).toEqual([
      '#details',
      '#details-1',
    ])

    expect(
      screen.getByRole('heading', { level: 1, name: 'Introduction' }),
    ).toHaveAttribute('id', 'introduction')
    expect(
      screen.getByRole('heading', { level: 3, name: 'Deep Dive' }),
    ).toHaveAttribute('id', 'deep-dive')
  })

  it('renders GitHub Flavored Markdown features', async () => {
    const user = userEvent.setup()
    render(<App />)

    const content = [
      '## GFM',
      '',
      '~~struck text~~',
      '',
      '- [x] Done task',
      '- [ ] Pending task',
      '',
      '| Name | Value |',
      '| --- | --- |',
      '| Alpha | 1 |',
      '',
    ].join('\n')

    await user.upload(
      screen.getByLabelText(/markdown file/i),
      makeMarkdownFile(content),
    )

    await screen.findByRole('heading', { level: 2, name: 'GFM' })

    expect(screen.getByText('struck text').tagName).toBe('DEL')

    const checkboxes = screen.getAllByRole('checkbox')
    expect(checkboxes).toHaveLength(2)
    expect(checkboxes[0]).toBeChecked()
    expect(checkboxes[1]).not.toBeChecked()

    const table = screen.getByRole('table')
    expect(within(table).getByText('Alpha')).toBeInTheDocument()
    expect(within(table).getByText('1')).toBeInTheDocument()
  })

  it('adds syntax highlighting to fenced code blocks', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await user.upload(
      screen.getByLabelText(/markdown file/i),
      makeMarkdownFile('```js\nconst answer = 42\n```\n'),
    )

    await waitFor(() => {
      expect(container.querySelector('pre code')).toHaveClass('hljs')
    })

    const code = container.querySelector('pre code')
    expect(code.querySelector('.hljs-keyword')).toHaveTextContent('const')
    expect(code.querySelector('.hljs-number')).toHaveTextContent('42')
  })

  it('shows a drop overlay and loads a file while reading another one', async () => {
    const user = userEvent.setup()
    const { container } = render(<App />)

    await user.upload(
      screen.getByLabelText(/markdown file/i),
      makeMarkdownFile('# Initial File\n', 'initial.md'),
    )
    await screen.findByRole('heading', { level: 1, name: 'Initial File' })

    const droppedFile = makeMarkdownFile(
      '# Dropped File\n\nDropped content.',
      'dropped.md',
    )
    const dataTransfer = {
      files: [droppedFile],
      types: ['Files'],
      dropEffect: '',
    }
    const target = container.firstChild

    fireEvent.dragEnter(target, { dataTransfer })
    fireEvent.dragOver(target, { dataTransfer })

    expect(screen.getByRole('status')).toHaveTextContent(
      /drop your markdown file to display it/i,
    )

    fireEvent.drop(target, { dataTransfer })

    expect(screen.queryByRole('status')).not.toBeInTheDocument()
    expect(
      await screen.findByRole('heading', { level: 1, name: 'Dropped File' }),
    ).toBeInTheDocument()
    expect(screen.getByText('dropped.md')).toBeInTheDocument()
    expect(
      screen.queryByRole('heading', { level: 1, name: 'Initial File' }),
    ).not.toBeInTheDocument()
  })

  it('opens the table of contents as a modal on mobile and closes it on navigation', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.upload(
      screen.getByLabelText(/markdown file/i),
      makeMarkdownFile('# Introduction\n\n## Details\n'),
    )

    await screen.findByRole('heading', { level: 1, name: 'Introduction' })

    await user.click(
      screen.getByRole('button', { name: /open table of contents/i }),
    )

    const dialog = await screen.findByRole('dialog')
    expect(
      within(dialog).getByRole('heading', { name: 'Table of contents' }),
    ).toBeInTheDocument()

    const target = document.getElementById('details')
    const scrollIntoView = vi.fn()
    target.scrollIntoView = scrollIntoView

    await user.click(within(dialog).getByRole('link', { name: 'Details' }))

    await waitFor(() => {
      expect(
        screen.queryByRole('dialog'),
      ).not.toBeInTheDocument()
    })
    await waitFor(() => {
      expect(scrollIntoView).toHaveBeenCalled()
    })
  })
})
