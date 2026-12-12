# Ridgeline Roofworks website template: notes for coding agents

Astro project, three pages (Home, Services, About), static output. Designed by Growigami.com.
The company, people and details are fictional sample content meant to be replaced with the
owner's real content.

## Commands

- `npm install` once, then `npm run dev` (http://localhost:4321) or `npm run build` (output in `dist/`).
- After any change, run `npm run build` and fix every error before reporting the work as done.

## Structure

- `src/pages/*.astro`: one page each, with its `<head>` and its sections in order. Adding,
  removing or reordering a section happens here.
- `src/components/<Section>.astro`: the markup of one section. A component named after a page
  (`HomeHeader`, `ServicesFooter`) belongs to that page; one without a page name is shared.
- `public/css/*.css` and `public/js/*.js`: the site's stylesheets and scripts, linked from every
  page's `<head>` and end of `<body>` with `is:inline`, so Astro serves them as they are. The
  scripts find their elements by class and data- attributes: keep those when editing markup.
- `public/fonts`, `public/images`: files addressed from the site root (`/images/...`).
- Pages link to each other as `/`, `/services/` and `/about/`.

## Rules

- Each page marks itself as current in its header (`aria-current="page"`), so the headers differ
  per page. Keep the three in step when the menu changes.
- Plain HTML, CSS and JavaScript. Do not add a UI framework, a CSS framework or a component
  library unless the owner asks for one.
- Keep one `<h1>` per page, semantic elements, labels on form controls, `alt`, `width` and
  `height` on every image, visible focus styles and the `prefers-reduced-motion` rules.
- Every page must stay usable from 360 px to 1920 px wide with no horizontal scroll.
- When the content changes, update each page's `<title>` and meta description. Do not invent
  facts, reviews, statistics or logos: ask the owner.
- Forms are demonstrations that send nothing. Connect them only to a service the owner names.
- Keep the "Designed by Growigami.com" credit in README.md and LICENSE.md.
