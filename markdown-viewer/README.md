# Markdown Viewer

A simple Vite + React app built with Tailwind CSS and [shadcn/ui](https://ui.shadcn.com) components that lets you pick a Markdown file (`.md` / `.markdown`, including GitHub Flavored Markdown) from a file input and renders it in the browser. It supports selecting a file or dragging and dropping one onto the page, syntax highlighting for fenced code blocks, a light/dark mode toggle that remembers your choice in `localStorage`, and a table of contents that stays fixed beside the document on desktop and opens in a modal on mobile.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL printed by Vite (usually http://localhost:5173).

## Scripts

- `npm run dev` – start the development server
- `npm run build` – build for production
- `npm run preview` – preview the production build
- `npm test` – run the Vitest test suite
- `npm run test:watch` – run tests in watch mode
- `npm run lint` – run oxlint
