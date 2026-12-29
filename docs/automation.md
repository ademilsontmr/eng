# How the site publishes itself

```
Claude scheduled task (cloud) -> branch claude/article-... -> GitHub Action "New article"
  checks the text and the picture, builds the whole site, checks the pages -> main -> Cloudflare Pages -> engiscope.com
```

Nothing here needs a computer of ours to be on. Visitors only ever receive static files: no server, no database.

| Part | Where |
| --- | --- |
| What the writer does | `docs/article-routine.md` |
| Rules an article must pass | `scripts/article.mjs check` |
| Checks on the finished site | `scripts/check-dist.mjs` |
| The robot that accepts articles | `.github/workflows/articles.yml` |

- **The picture:** every article needs its own drawing, on the subject of its title. The writer draws it (`docs/article-routine.md`, section 5), and the article is refused if the picture is missing, is the one of its topic, is almost the same as another one or has a description without any word of the title. A program cannot tell whether the drawing is good, so the writer has to look at it before delivering.
- **The task at claude.ai/code/routines** has its own short text, which must also allow the three files: the article, its drawing and its picture.
- **An article is refused:** nothing changes on the site. The reason is in the Actions tab of the repository, and the branch stays there. Delete it after reading.
- **Stop the articles:** pause the task at claude.ai/code/routines.
- **Take an article down:** delete its file in `main`, along with its drawing, its picture and any link to it.
- **Go back to an earlier version:** Cloudflare > Pages project > Deployments > Rollback.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Preview branches | None |

The free plan allows 500 builds a month for the whole account. Seven articles a day use about 213. The writer runs at 5:00 and then every two hours from 9:00 to 19:00 in New York. To change that, edit the task at claude.ai/code/routines and `SLOTS` in `monitor/src/tools.js`.

## IndexNow

`.github/workflows/indexnow.yml` runs after each article and each push that changes the site. It waits for Cloudflare, compares the text of each page with what was already sent, and sends only the new and changed ones, plus the lists where a new article appears. A change of layout sends nothing. What was sent is kept on the `indexnow-status` branch, and the Control Center shows the last notices. A notice that fails is sent again the next time.

The key is the file `public/<32 characters>.txt`. It is public by design and must stay there. Google does not take part in IndexNow.

## Official figures of the degrees

`.github/workflows/figures.yml` runs every Monday, and when a degree changes. `scripts/check-figures.mjs` compares each page of Guide > Engineering Degrees with its source: median pay with the data service of the BLS, graduate earnings with the College Scorecard file. The result goes to the `figures-status` branch and the Control Center shows differences, new editions and failures. It never changes the site.

- **New pay (every spring):** update `pay` in the degrees, the texts that say "May 2025" (`grep -rn "May 2025" src`), and `payYear` in `scripts/official-figures.json`.
- **New growth (every September):** the BLS has no data service for it. Copy the percentages of its [table 1.2](https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm) to `growth` and `growthYears` in `scripts/official-figures.json`; the check then lists the pages to change.
- **New degree:** add its occupation (`soc`) and field of study (`cip`) codes to `scripts/official-figures.json`, or the check shows it as a difference.

## Control Center

A private page with the state of the site, the tasks of each day step by step (`monitor/src/tasks.js`), the articles that arrived from the cloud task (accepted or refused, and why), the pages changed in the last 7 days and the number of articles per topic.

```
GitHub Action "Panel report" -> panel-status branch (report.json) -> Cloudflare Worker engiscope-monitor (monitor/)
```

- The report is made after each article, after each push that changes content and twice a day. It is public, like the repository: the password protects only the panel.
- The Worker only reads. It stores nothing, and it tests the site each time the panel is opened.
- **Password:** Cloudflare > Workers & Pages > engiscope-monitor > Settings > Variables and Secrets > type Secret, name `ADMIN_PASSWORD`, 12 characters or more. The user name is `admin`. Without it the panel stays closed (503).
- To explain an editorial change in the panel, add a line `Motivo: ...` to the commit message.
- Worker build settings: root directory `monitor`, no build command, deploy command `npx wrangler deploy`, watch path `monitor/*`.
