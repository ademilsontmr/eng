# How the site publishes itself

```
Claude scheduled task (cloud) -> branch claude/article-... -> GitHub Action "New article"
  checks the text, builds the whole site, checks the pages -> main -> Cloudflare Pages -> engiscope.com
```

Nothing here needs a computer of ours to be on. Visitors only ever receive static files: no server, no database.

| Part | Where |
| --- | --- |
| What the writer does | `docs/article-routine.md` |
| Rules an article must pass | `scripts/article.mjs check` |
| Checks on the finished site | `scripts/check-dist.mjs` |
| The robot that accepts articles | `.github/workflows/articles.yml` |

- **An article is refused:** nothing changes on the site. The reason is in the Actions tab of the repository, and the branch stays there. Delete it after reading.
- **Stop the articles:** pause the task at claude.ai/code/routines.
- **Take an article down:** delete its file in `main`, along with any link to it.
- **Go back to an earlier version:** Cloudflare > Pages project > Deployments > Rollback.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Preview branches | None |

The free plan allows 500 builds a month for the whole account. One article a day uses about 30.
