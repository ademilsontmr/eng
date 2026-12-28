# EngiScope

A Closer Look at How Things Work. Static site built with [Astro](https://astro.build).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local site at http://localhost:4321, drafts included |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site |
| `node scripts/check-dist.mjs` | Check links, titles and share images of the built site |

## Adding an article

Create `src/content/articles/<category>/<slug>.md`. The path becomes the URL: `/<category>/<slug>/`.

```yaml
---
title: "How CNC Machines Work"                   # up to 70 characters
description: "One sentence for search results."   # 50 to 165 characters
topic: manufacturing-engineering                  # a topic of that category
pubDate: 2027-01-05
updatedDate: 2027-02-01                           # optional
guide: true                                       # optional, also lists it in Guide > How Things Work
science: true                                     # optional, also lists it in Guide > Science
news: true                                        # optional, also lists it on /news/, ten to a page
draft: true                                       # optional, keeps it out of the build
sources:                                          # optional, listed under the article
  - title: "NIST: the original report"
    url: https://example.com/report
image:                                            # its own picture, see Illustrations
  src: ../../../assets/illustrations/articles/how-cnc-machines-work.webp
  alt: "What the image shows"
---
```

Each article should also have `keyPoints` (three short sentences, shown above the text) and `faq` (a list of `q` and `a`, shown below it and added to the page's structured data). Aim for more than 700 words, counting the questions and answers.

The build fails if the category or topic does not exist. Topics live at `/<category>/<topic>/`, so an article cannot use a topic's name or a bare number as its slug; the build checks the first. It also fails if an article has no `image` or uses the same one as another article. To use a third-party photo, add `credit` with `author`, `license`, `licenseUrl` and `source`; it is shown under the image.

On the front page, a category gets its own section once it has three articles beyond the six at the top. A subcategory without articles has a page, but search engines are told to skip it until the first one is published.

## Publishing

Cloudflare Pages builds `main`. A scheduled task writes new articles on its own: see `docs/automation.md`.

## Where things live

- `src/data/categories.ts`: categories and topics: six menu entries, five topics in each (the build checks)
- `src/content/degrees/`: the pages of Guide > Engineering Degrees
- `src/data/author.ts`: author name, photo, bio and links
- `src/data/icons.ts`: one icon per category and topic; a new topic needs one
- `src/components/Logo.astro` and `public/favicon.svg`: the logo
- `src/data/glossary.ts` and `src/data/units.ts`: content of the Guide's glossary and unit converter
- `src/data/site.ts`: name, tagline, domain, articles per page
- `src/assets/illustrations/`: generated drawings, resized automatically at build

## Illustrations

All drawings come from code in `scripts/illustrations/`, so they share one angle, light, palette and line weight. Red marks only the main point of each drawing.

- `iso.mjs`: the drawing kit
- `guide.mjs`, `engineering.mjs`, `energy.mjs`, `aerospace.mjs`, `technology.mjs`, `health.mjs`, `robotics.mjs`, `software.mjs`: one drawing per subcategory
- `drawings/<slug>.mjs`: one drawing per article, found by its name
- `degrees/`: one drawing per engineering degree, in files by group, named after the degree's page; `kit.mjs` has the objects they share
- `articles.mjs`, `circuits.mjs`: older drawings for single articles
- `parts.mjs`: objects that several drawings use
- `build.mjs`: the list of drawings. Run `npm run illustrations`, or `npm run illustrations -- how-plcs-work` for just one. Add `--view` to get a PNG with the sizes that the site uses

The picture of an article shows the subject of its title, not only its category: someone who sees just the picture should guess the title. Section 5 of `docs/article-routine.md` says how to choose the scene, and `scripts/article.mjs check` refuses a new article without a picture of its own.
