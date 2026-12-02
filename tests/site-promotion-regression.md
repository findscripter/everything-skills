# Task-guide publication and campaign-link regression

Checked on 2026-12-02 against the local Pages build.

## Campaign parameters: observed failure and correction

The before build used `site/app.mjs` from main commit `0277429526ba9177e888966a673f8f180276a58c`. Open the catalog with `?lang=zh&utm_source=demo&utm_medium=video&utm_campaign=task-guides-20261202`, enter `做PPT`, and submit the search.

- Before: the browser address became `?q=%E5%81%9APPT&lang=zh`; all campaign parameters disappeared.
- After: the address became `?utm_source=demo&utm_medium=video&utm_campaign=task-guides-20261202&q=%E5%81%9APPT&lang=zh`.
- Switching to English retained all three campaign parameters and the query, while removing `lang=zh` as intended.
- The copy control displayed `Copied`. The in-app browser's separate virtual clipboard returned no data, so that surface did not verify clipboard bytes. Address-bar state and navigation were verified independently.

The correction copies only four bounded campaign label fields from the initial URL. It does not enable an analytics backend or propagate campaign labels through static guide pages.

A separate isolated Edge browser subsequently verified the actual clipboard after waiting for the asynchronous `Copied` status. Three expected and actual URLs matched byte for byte: search/language/precise-task sharing retained all four labels; space, Unicode, overlong and unknown fields were dropped without losing the query; an 80-character label survived while an 81-character value and a dotted value did not. No page errors were reported. This supplies clipboard evidence independently of the in-app browser's unavailable virtual clipboard.

## Task guides

The local website was opened in the actual in-app browser. Homepage guide links switched with English/Chinese; the PPT guide's language link and its next-guide link reached the corresponding pages. The PPT and repository-onboarding Chinese pages were visually inspected at a 390×844 mobile viewport; the PPT page's document width was within the viewport. The temporary viewport override was reset afterwards.

The original silent walkthrough's native video control was also clicked in the in-app browser. That WebM decoded as 1280×720 with a duration of 70.52 seconds, reached `readyState=4`, advanced in playback without a media error, and was paused after inspection. The original player used `preload="none"` and did not autoplay. The superseded narrated edition and current native-1080p caption-only edition are documented separately in `assets/demos/README.md`. The current player uses a poster plus metadata preload and its media file has no audio stream.

`node --test tests/site.test.mjs` checks built routes, sitemap entries, canonical/hreflang links, expected skill installation instructions and referenced current skill paths. It also retains existing search, ranking, trust-boundary and asset-fingerprint checks.

This verifies the catalog and instructional pages. It does not certify third-party installations, agent-generated PowerPoint output or effectiveness on an arbitrary repository. The separate teaching examples keep their own replay scopes.
