# Automatic topic updates — one-time installation

This package preserves the room, brass headline, LED timer, fast spiders and lotus regrowth. It adds automatic headline discovery, plus the existing dated, editor-reviewed baseline.

## Install

1. Unzip and upload the **contents** of `pressroom-v3` to the root of your existing GitHub repository. Include `index.html`, `app.js`, `feed-loader.js`, `news.js`, `style.css`, `assets/`, `scripts/`, `data/` and `qa/`.
2. Include **`.github/workflows/refresh-topics.yml`**. This folder may be hidden in Finder; press Command–Shift–Period to show hidden files. Its path must be exactly `.github/workflows/refresh-topics.yml`.
3. If uploading the hidden folder is awkward: use GitHub **Add file → Create new file**, enter `.github/workflows/refresh-topics.yml` as the filename, paste the contents of the supplied workflow file, and commit.
4. Open the repository’s **Actions** tab. Enable Actions if GitHub prompts you. Select **Refresh pressroom topics → Run workflow → Run workflow** for the first collection. Future runs are scheduled every six hours, at minute 17 UTC. GitHub can delay scheduled runs.
5. Wait for a green workflow result and the `Refresh attributed pressroom headlines` commit. If repository policy blocks writes, GitHub will report a permissions error; an administrator must allow this workflow’s declared `contents: write` permission or adjust branch protection. No personal access token or paid API is required by this implementation.
6. Let Render deploy the initial code update. New headline data is then read from the project’s public GitHub JSON, so subsequent headline updates do not depend on Render redeploying on a bot commit. Render’s initial publish directory remains `.`.

The topic feed is not installed or running on the live website merely because this ZIP was downloaded. The site displays the actual last collection time once a successful feed exists. Until then it clearly shows the reviewed baseline.

## What is automatic

- GitHub Actions checks Google News RSS search feeds every six hours.
- Searches cover elections and SIR, delimitation, CJP and youth protests, NEET and exam leaks, jobs and prices, funding and Adani, press and minority rights, Manipur and farmers, public-service failures, plus a broad search for newly emerging Modi/BJP accountability controversies and responses.
- Only listed publishers are accepted: Reuters, AP, The Indian Express, The Hindu, BBC, Scroll, NDTV, Business Standard, PIB and ECI. Adjust `ALLOWED` and `TOPICS` in `scripts/refresh-topics.mjs` to change coverage.
- The feed uses headline excerpts of at most 22 words and publisher attribution. It does not invent article summaries, treat allegations as findings, or infer refusal from a keyword match.
- Duplicate headlines, future dates, stale stories, unlisted domains and unsafe URLs are excluded. Per-category caps reduce flooding from one topic. Up to 30 headlines from the past 35 days are selected, newest first.
- The page checks the JSON on load and every 15 minutes. Incoming headlines join the rotation without restarting the animation or replacing a card currently being read. Recent and current-year records get priority over archive items. Source sections refresh with the incoming feed.
- News is stored as JSON, never executed as external JavaScript. Publisher text is inserted with `textContent`.
- If collection coverage is too low or the network fails, the last good file is retained and the workflow fails visibly. A stale timestamp is displayed. If there is no usable feed, the reviewed snapshot remains available.

## What is not automatic verification

An automatically discovered headline is **not independently fact-checked** and does not prove that Modi refused an open press conference on that issue. The topic criteria find public-interest accountability reporting, including public denials and responses. The site labels automatically collected stories separately from reviewed baseline entries.

The collection timestamp means “feed fetched,” not “every linked article read and verified.” The baseline review date remains unchanged until an editorial review actually occurs. This is not an exhaustive inventory of everything the BJP or Modi avoids.

A separate daily ChatGPT topic review has been scheduled around 9 a.m. India time to inspect current coverage and prepare corrections where needed. It does not silently claim to deploy reviewed corrections to GitHub.

## Operate

Run now: **Actions → Refresh pressroom topics → Run workflow**.

Pause automatic collection: **Actions → Refresh pressroom topics → menu → Disable workflow**.

Inspect problems: open the failed Action run; check `Collect recent attributed headlines` or `Commit feed only when changed`. Google RSS availability and indexing are external dependencies. GitHub may disable scheduled workflows in inactive public repositories; re-enable them in Actions if that occurs.

Checks: `node qa/check.cjs` and `node --test qa/feed.test.mjs` (Node 22 recommended).

## Validation limits

Parser, filtering, URL handling, deduplication, atomic writes, failed-fetch preservation, browser-loader data validation and dynamic story insertion were tested with deterministic fixtures. Behavioural checks pass at six simulated viewport sizes and with reduced motion. Live Google RSS collection and the GitHub workflow have not been executed here, and real browser visual QA remains unverified. The initial workflow run is the live integration check.
