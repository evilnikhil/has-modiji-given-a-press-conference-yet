# V3 validation — 3 December 2026

## Passed

- JavaScript syntax validation for `app.js`, `news.js` and the QA harness.
- Behavioural execution in a Node VM with simulated DOM/Canvas at 320×810, 390×844, 600×900, 768×1024, 1440×900 and 1920×1080.
- All six news records populate the accessible sources section; links use HTTPS.
- Canvas builds 135 web clusters and all four branded spiders.
- “Uncover a question” reveals the next source and positions the card within modeled viewport bounds.
- Animation advances from reveal to lotus and removes the faded source from the tab order.
- Pause freezes motion; a fresh card remains readable while paused; resume works.
- Reduced-motion initialization and button-driven reveals.
- IST calendar timer at the origin, leap-day rollover and the twelve-year anniversary.
- Local asset references and ZIP integrity.

## Limits

The VM supplies geometry for the simulated header and does not perform CSS layout, font rendering, touch hardware emulation or pixel comparisons. It cannot prove actual browser rendering or frame rate. The local server was denied with EPERM, and browser navigation to the local HTML was denied by browser security policy. These are environment restrictions; no bypass was attempted.

Actual desktop/mobile visual browser QA remains unverified. The existing live site was inspected and its original HTML and room image were retrieved through the browser. The supplied replacement has not been published to GitHub or Render.

## Editorial checks

Sources were opened and checked during development. The 2019 event and 2025 Reuters scope agree on attendance without journalist questions. The 2023 AP account and official US 2025 transcript establish joint question-taking events. Reuters supports the electoral-bond total and its across-party scope. The Indian Express supports the dated Manipur response. The unsupported implication that a historical report is a live current-status check is avoided.
