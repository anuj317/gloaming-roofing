# Ridgeline Roofworks website template (roofing)

Designed by [Growigami.com](https://growigami.com)

This is a free template. For more amazing and personalized designs, visit Growigami.com. You are
licensed to take these files and use them as you see fit.

A three-page website, Home, Services and About, as an [Astro](https://astro.build) project. Each
section of each page is its own component. No UI framework and no CSS framework: HTML, CSS and a
little JavaScript.

The company, people and details are fictional sample content, so replace them with your own.

## Start

```
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
```

Requires Node 22.12 or newer. `dist/` can go to any static host (Vercel, Netlify, Cloudflare
Pages, GitHub Pages, your own server).

## What is where

```
src/pages/            one file per page: its <head> and its sections in order
src/components/       one file per section, its markup
public/css/           the stylesheets (site.css)
public/js/            the scripts (site.js)
public/fonts/         the typefaces, open source (see LICENSE.md)
public/images/        photos and the logo
```

| Page file | Address | Sections, in order |
| --- | --- | --- |
| `src/pages/index.astro` | / | `SkipLink`, `HomeHeader`, `HomeSheet`, `HomeEveryRoofWorth`, `HomeFourRoofingConversations`, `HomePropertyBehindQuestion`, `HomeStartDetails`, `HomeBeforeFirstInquiry`, `HomeTellUsMind`, `HomeFooter`, `Dial`, `HomeDock` |
| `src/pages/services.astro` | /services/ | `SkipLink`, `ServicesHeader`, `ServicesSheet`, `ServicesCloserConversation`, `ServicesInspectionRepair`, `ServicesReplacementMaintenance`, `ServicesPropertyContext`, `ServicesFooter`, `Dial`, `ServicesDock` |
| `src/pages/about.astro` | /about/ | `SkipLink`, `AboutHeader`, `AboutSheet`, `AboutConversationStartsHere`, `AboutContextComesFirst`, `AboutListenConsiderClarify`, `AboutBringFirstQuestion`, `AboutFooter`, `Dial`, `AboutDock` |

Shared by all three pages: `SkipLink`, `Dial`.

## Make it yours

- **Copy:** edit the text in each component. Repeated items (cards, steps, questions) share the
  same markup, so copy one to add another.
- **Header and footer:** each page has its own copy, because each marks its own page as the
  current one in the menu. Change all three when you change one.
- **Colours, type and layout:** the custom properties and rules in `public/css`.
- **Images:** replace the files in `public/images/`, keeping the names (or update the `src`
  attributes and their `width`, `height` and `alt`).
- **Remove a section:** delete its tag and its import in the page file.
- **Search engines:** set the `<title>` and meta description of each page to your own details.
- **Forms** are demonstrations: they check the fields in the browser and send nothing. Connect
  them to your own form service before going live.

## With Claude Code or Codex

`CLAUDE.md` and `AGENTS.md` tell the coding agent how this project is organised. Open the folder
in either tool and ask, for example:

> Replace the placeholder company with mine: [name, what you do, city, phone, email]. Rewrite the
> copy of every page to match, keep the layout and the styles as they are, and tell me which
> images I still need to replace.

> Add a Contact page in the same style as About, link it from the header and footer of every
> page, and run the build.
