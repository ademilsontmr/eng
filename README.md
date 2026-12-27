# Engineering Portal (provisional name)

Engineering, Technology and the Future of Innovation. Static site built with [Astro](https://astro.build).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Local site at http://localhost:4321, drafts included |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the built site |

## Adding an article

Create `src/content/articles/<category>/<slug>.md`. The path becomes the URL: `/<category>/<slug>/`.

```yaml
---
title: "How Solar Panels Generate Electricity"   # up to 70 characters
description: "One sentence for search results."   # 50 to 165 characters
topic: solar-energy                               # a topic of that category
pubDate: 2027-01-05
updatedDate: 2027-02-01                           # optional
draft: true                                       # optional, keeps it out of the build
---
```

The build fails if the category or topic does not exist. Do not use `topics` or a bare number as a slug. Covers are drawn automatically from the category and the slug.

## Where things live

- `src/data/categories.ts`: categories, topics and colors
- `src/data/site.ts`: name, tagline, domain, articles per page. Until the domain is set, `robots.txt` blocks search engines
- `src/lib/trace.ts`: the signal drawn for each category
