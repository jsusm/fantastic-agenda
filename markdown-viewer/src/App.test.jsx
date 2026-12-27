import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import App from './App'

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

    expect(screen.getAllByRole('listitem')).toHaveLength(2)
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
})
