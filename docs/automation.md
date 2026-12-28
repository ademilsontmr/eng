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

The free plan allows 500 builds a month for the whole account. Seven articles a day use about 213. The writer runs every two hours from 7:00 to 19:00 in New York. To change that, edit the task at claude.ai/code/routines and `SLOTS` in `monitor/src/panel.js`.

## Control Center

A private page with the state of the site, the articles that arrived from the cloud task (accepted or refused, and why), the pages changed in the last 7 days and the number of articles per topic.

```
GitHub Action "Panel report" -> panel-status branch (report.json) -> Cloudflare Worker engiscope-monitor (monitor/)
```

- The report is made after each article, after each push that changes content and twice a day. It is public, like the repository: the password protects only the panel.
- The Worker only reads. It stores nothing, and it tests the site each time the panel is opened.
- **Password:** Cloudflare > Workers & Pages > engiscope-monitor > Settings > Variables and Secrets > type Secret, name `ADMIN_PASSWORD`, 12 characters or more. The user name is `admin`. Without it the panel stays closed (503).
- To explain an editorial change in the panel, add a line `Motivo: ...` to the commit message.
- Worker build settings: root directory `monitor`, no build command, deploy command `npx wrangler deploy`, watch path `monitor/*`.
