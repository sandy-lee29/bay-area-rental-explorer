# Where Should I Rent?

An interactive exploration of rental affordability, commute tradeoffs, and historical rent trends in the Bay Area.
UC Berkeley MIDS W209 Data Visualization, Fall 2026 final project, by Sangmin Lee, Arya Kapoor and Kenneth Choi.

The website is a single static page that embeds three Tableau Public dashboards with explanatory text, usability findings, and data and methods notes. It uses plain HTML, CSS and a little vanilla JavaScript, with no build step and no dependencies.

## Run locally

```bash
python3 -m http.server 8000 --directory public
```

Then open <http://localhost:8000>. An internet connection is required because the dashboards load from Tableau Public.
(Opening `public/index.html` directly as a `file://` URL is not supported; use the local server.)

## Project layout

```
public/                 ← everything deployed (Vercel output directory)
  index.html            ← all page content; one clearly marked section per module
  css/styles.css        ← shared styles
  js/config.js          ← dashboard URLs, sizes, demo-video link (edit here)
  js/main.js            ← embeds dashboards, fallback links, nav highlighting
  favicon.svg
docs/                   ← project brief, requirements, usability summary, open questions (not deployed)
reference/              ← private local evidence, git-ignored; never commit or publish
```

## Where to edit each module

| Module | Owner | Text | Dashboard URL / size |
|---|---|---|---|
| 1 · Rent & Commute Explorer | Sangmin Lee | `public/index.html`, section `id="rent-commute"` | `public/js/config.js` → `dashboards.module1` |
| 2 · Rental Affordability Explorer | Arya Kapoor | `public/index.html`, section `id="affordability"` | `public/js/config.js` → `dashboards.module2` |
| 3 · Historical Rent Trends | Kenneth Choi | `public/index.html`, section `id="trends"` | `public/js/config.js` → `dashboards.module3` |

Each module section in `index.html` begins with a banner comment (`MODULE 1 · …`) naming its owner. Inside each section:
- the **header** contains the question,
- **How to use** is the boxed instructions,
- the `<div class="viz" data-viz="moduleN">` is where the dashboard is injected (don't put content inside it),
- **What to look for / Keep in mind** contains takeaways and caveats,
- the **next-step** line links to the next module.

Shared sections: Home (`id="home"`), Usability (`id="usability"`), About & Data (`id="about"`).

### Updating a dashboard
1. Republish the workbook to Tableau Public.
2. If the URL changed, update `embedUrl` (`https://public.tableau.com/views/<Workbook>/<Dashboard>`) and `publicUrl` (the Share link) in `public/js/config.js`. The `<noscript>` links at the bottom of `index.html` duplicate these URLs and should be kept in sync.
3. If the dashboard size changed (Tableau → Dashboard → Size), update `width`/`height` in `config.js`. Use the dashboard size itself; the site adds room for the toolbar.
4. Reload locally and check that the full dashboard and its bottom toolbar are visible, with no clipping.

### Demo video
When the YouTube demo is ready, set `demoVideoUrl` in `public/js/config.js`. A link then appears in the About section.

## How the embeds work

- They use the official [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/en-us/index.html) `<tableau-viz>` web component, loaded from `public.tableau.com`.
- Each dashboard loads when you scroll near it, to keep the initial page load light.
- Dashboards are shown at their native fixed size (1200 px wide), never scaled or cropped. On screens narrower than about 1240 px the frame scrolls sideways, and a note says so.
- The toolbar is shown at the bottom so **Revert** (reset), undo and full-screen stay available.
- Each dashboard has an "Open in Tableau Public ↗" link. If the embed fails or is slow, an inline message points to that link.
- The three workbooks are independent; filters and selections are not synchronized between them.

## Collaboration workflow

1. `git pull` on `main`, then create a feature branch: `git checkout -b module2-copy-edits`.
2. Edit only your module's section and `config.js` entry where possible, to avoid conflicts.
3. Test locally (see checklist below).
4. Review `git status` and `git diff` before committing. Never commit anything from `reference/`, participant information, emails, or credentials.
5. Push your branch and open a pull request. Ask a teammate to review, then merge to `main`.

### Pre-merge checklist
- [ ] Navigation links jump to the right sections
- [ ] All three dashboards load, are interactive, and show the bottom toolbar (Revert works)
- [ ] Filters, parameters and selectors respond
- [ ] Layout works on desktop and on a narrow (phone-width) window; frames scroll sideways
- [ ] "Open in Tableau Public" links open the correct dashboards
- [ ] No errors in the browser console

## Deploying to Vercel

1. Import the GitHub repository in Vercel.
2. Settings: **Framework Preset:** Other. **Build Command:** none (leave empty / override to empty). **Output Directory:** `public`. **Install Command:** none.
3. Deploy. Vercel serves `public/index.html` at the site root, and each merge to `main` redeploys automatically.

Only the `public/` directory is served; `docs/` and `reference/` are never published.

## Data sources
- [Zillow Observed Rent Index (ZORI)](https://www.zillow.com/research/data/)
- [U.S. Census Bureau, American Community Survey 2024 5-Year Estimates](https://www.census.gov/programs-surveys/acs)
