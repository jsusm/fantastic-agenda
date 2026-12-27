# Markdown Features Test

This file exercises the Markdown features supported by the viewer. Use it to check rendering, the table of contents, link colors, scrolling, and the mobile TOC modal.

## Table of Contents Target Headings

### Heading Level 3

#### Heading Level 4

##### Heading Level 5

###### Heading Level 6

## Text Formatting

Regular paragraph text with **bold text**, *italic text*, ***bold and italic***, and `inline code`.

You can also use ~~strikethrough~~, escaped characters like \*not italic\*, and HTML entities such as &copy; and &mdash;.

A hard line break using two trailing spaces:  
This line should start on a new line.

A hard line break using a backslash:\
This line should also start on a new line.

> A blockquote with **formatting**, `inline code`, and a [link](https://example.com).
>
> > A nested blockquote inside the first one.
>
> - A list inside a blockquote
> - Second item

## Links

- [Inline link](https://example.com)
- [Link with title](https://www.markdownguide.org "Markdown Guide")
- [Reference-style link][reference]
- Autolink: <https://example.com>
- Email autolink: <test@example.com>
- Internal anchor link: [Jump to Code Blocks](#code-blocks)

[reference]: https://commonmark.org "CommonMark"

## Images

![Placeholder landscape image](https://placehold.co/640x240?text=Markdown+Image "Sample image title")

## Lists

### Unordered List

- First item
- Second item
  - Nested item one
  - Nested item two
    - Deeply nested item
- Third item

### Ordered List

1. Step one
2. Step two
   1. Sub-step one
   2. Sub-step two
3. Step three

### Mixed List

- Bullet item
  1. Numbered child
  2. Another numbered child
- Another bullet item

### Loose List

- First paragraph in a list item

  Second paragraph in the same list item

- Second list item

### Task List

- [x] Completed task
- [ ] Pending task

## Code Blocks

Inline code: `const answer = 42`.

```js
function greet(name) {
  console.log(`Hello, ${name}!`)
  return name.toUpperCase()
}

greet('Markdown')
```

```python
def add(a, b):
    return a + b

print(add(2, 3))
```

```
Plain text code block
  with indentation
    and no language highlighting
```

    Indented code block (four spaces)
    second line of indented code

## Tables

| Feature        | Syntax            | Supported |
| -------------- | ----------------- | --------- |
| Headings       | `# Heading`       | Yes       |
| Bold           | `**bold**`        | Yes       |
| Inline code    | `` `code` ``      | Yes       |
| Tables         | GFM               | Requires `remark-gfm` |
| Strikethrough  | `~~text~~`        | Requires `remark-gfm` |

## Duplicate Headings

### Repeated Heading

First occurrence of this heading.

### Repeated Heading

Second occurrence of this heading — its anchor should be unique in the table of contents.

## Horizontal Rules

Content above the rule.

---

Content between the rules.

***

Content below the second rule.

## Long Content for Scroll Testing

The paragraphs below make the page tall enough to check that the table of contents stays fixed on desktop and scrolls correctly on mobile.

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Cras mattis consectetur purus sit amet fermentum.

1. One
2. Two
3. Three
4. Four
5. Five
6. Six
7. Seven
8. Eight
9. Nine
10. Ten

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Cras mattis consectetur purus sit amet fermentum.

- Alpha
- Beta
- Gamma
- Delta
- Epsilon
- Zeta
- Eta
- Theta

Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla. Cras mattis consectetur purus sit amet fermentum.

> Final blockquote at the bottom of the document to verify scrolling and TOC navigation.

## Final Section

You have reached the end of the test document.
