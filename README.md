# The Waiting Room — V3

Complete static replacement for **has-modiji-given-a-press-conference-yet**.

## Run

Open `index.html` in Chrome, Safari, Firefox or Edge, or serve this directory using any static host. There is no build, dependency install, API key, external font, CDN or backend. If JavaScript is disabled, the editorial scope is still readable.

## Replace the existing GitHub / Render site

1. Unzip this package.
2. Upload the **contents** of this directory to the root of `evilnikhil/has-modiji-given-a-press-conference-yet`. Keep the `assets` directory intact. Replace the old `index.html`.
3. Commit the files on the branch connected to Render. If automatic deployments are enabled, Render redeploys after the commit. Otherwise choose **Manual Deploy → Deploy latest commit** in Render.
4. For a Render Static Site, use an empty build command and `.` as the publish directory. The included `render.yaml` is an optional Blueprint configuration for a static site; existing sites need not recreate their service.
5. Refresh the published page. The footer should say **V3 / KEEP ASKING.**

This delivery does not change your GitHub repository or live Render deployment.

## What changed

- Centered aged brass headline with inset border and four screws.
- A genuine seven-segment red LED clock, calculated as calendar years/months/days and IST hours/minutes/seconds from **26 May 2014, 00:00 IST**. Midnight is a display convention, not an asserted swearing-in time.
- Revised room image: blank white flag bands, no blue flag wheels, empty chair, microphones, carved lotus, dust and warm window light. The original room was retrieved from the existing GitHub repository and edited for this version.
- **135** irregular web clusters, versus V2’s 27: **400% more**. Sagging links, variable strand weights, fuzzy bundles, debris speckles and long slack threads supplement the clusters.
- Pointer-local clearing, bounded cursor-local source cards, and smaller brush clearing along the pointer path. The whole room never fades at once. Cards remain inside the scene.
- Four shaded, eight-legged satirical creatures: Republic `R.`, TIMES NOW, आज तक and a lotus. These are original canvas interpretations, not exact corporate artwork. They walk on articulated legs, approach revealed stories and leave silk trails across them.
- Spiders move toward newly revealed stories faster. As soon as the first spider reaches the card, dense silk covers the news and forms the lotus in 650 milliseconds. This replaces the old three-second delay and four-second regrowth. Moving to another location reveals the next item.
- On touch screens, tap the open room or use **Uncover a question**. Normal vertical scrolling remains available. The same button supports keyboard visitors.
- Pause/resume motion, automatic reduced-motion support, and suspension of animation while the scene/tab is hidden. Pausing motion does not stop the clock. In reduced-motion mode news cards stay readable until replaced.
- No news ticker. Sources remain in an expandable editorial record.

## News and accuracy

`news.js` contains fifteen public-issue pop-up records and four separate press-access context records, with source names, dates, direct links and editorial notes. Reviewed **3 December 2026**. This is an editorial snapshot, not a live-news scraper.

The old GDP card was removed instead of reusing a historical estimate without its revision context. 2026 stories take priority: the rotation shows seven recent 2026 stories, newest first, then one rotating archive item before returning to the recent stories. Current topics include delimitation, minority voter rights, voter-fraud allegations, press detentions, CJP protest restrictions, SIR and NEET/exam leaks. Archive pop-up topics are Manipur, Adani, electoral bonds, Pegasus, jobs, farmers’ MSP demands, demonetisation and the COVID death toll. Press-conference history remains in the sources section only. Manipur reporting is included with the date of Modi’s response. The electoral-bond figure is the total across parties, not BJP receipts. Joint question-taking events with Biden in 2023 **and Trump in 2025** are explicitly recorded.

The project asks about **solo press conferences in India with journalist questions**. The 13 February 2025 Reuters report establishes an attributed historical finding, not a continuously verified current status. The clock measures elapsed time since the office-date convention. The website does not assert that every issue remains unaddressed or that the displayed topics prove personal responsibility. Logos and room are satirical and unaffiliated.

Edit `news.js` to update the record; keep date, title, copy, source, URL and note together. Update the review date in `index.html` when a human reviews the sources. Never change a review date merely because the page reloads.

## Validation

Run `node qa/check.cjs` with Node 18+ for dependency-free behavioural checks.

See `QA.md` and `qa/results.json`. The automated harness simulates the DOM and Canvas; it is **not** a browser renderer. Local server creation was denied by the execution environment and local-file navigation was blocked by the browser policy, so desktop/mobile visual browser QA could not be completed here. No claim of a browser screenshot comparison or live deployment is made.

## Files

- `index.html`: semantic page and editorial scope
- `style.css`: desktop/mobile presentation and seven-segment clock
- `app.js`: clock, canvas silk, local clearing, lotus regrowth, spiders and motion controls
- `news.js`: sourced editorial snapshot
- `assets/pressroom.jpg`: optimized room background
- `assets/favicon.svg`: original lotus icon
- `render.yaml`: optional Render static-site configuration
- `qa/`: behavioural checks and results

No visitor counter was added: that direction belonged to the separate Rahul Gandhi website, not this project.

## Automatic headlines update

This version adds an automatic RSS headline pipeline and current-year priority. See **AUTOMATION_SETUP.md** for the one-time GitHub Actions installation, operating instructions and exact validation limits. That section supersedes the earlier description of the website as a static snapshot only. The reviewed `news.js` baseline remains; `data/topics.json` contains separately labelled, automatically collected headlines. The feed does not require a paid API or personal access token.
