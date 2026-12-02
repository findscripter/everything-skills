# Recorded demonstrations

## Narrated task walkthrough — current edition

[Watch the narrated MP4](task-guides-narrated-20261202.mp4) · [Chinese captions](task-guides-narrated-20261202.zh.vtt) · [Timing and media evidence](task-guides-narrated-20261202.json)

[![Task-first search with Chinese narration](task-guides-narrated-20261202-poster.jpg)](task-guides-narrated-20261202.mp4)

Re-recorded on 2026-12-02 from the actual local site built from source commit `c149fb897a7940d8750a6ea7c6db59b2a56dafc8`. The 109.32-second, 1280×720 MP4 uses H.264 video and AAC audio. Nine short Chinese narration sections explain the selection decisions; nineteen synchronized captions are burned into the video, with a separate WebVTT download. The voice is the stock offline Microsoft Huihui system voice, not a human voice recording or clone.

The cursor follows eased paths, pauses before clicks, shows a brief click ring, and points beside the relevant choice or acceptance criterion. Its position survives navigation. Readable focus outlines and chapter labels are recording annotations; product content and result rows are unchanged. Spoken scenes retain their recorded speed. Three unvoiced navigation transitions are compressed to 1.6×; narration and caption times use the same remapped timeline.

| Approximate time | Focus |
| --- | --- |
| 0–10 s | Start from the intended deliverable |
| 10–19 s | Search and enter the precise task comparison |
| 19–29 s | Understand the first choice and script alternative |
| 31–39 s | Copy and share the comparison |
| 43–66 s | Check the PPT environment, brief and acceptance criteria |
| 71–82 s | Inspect the repository teaching example and its evidence |
| 88–109 s | Inspect the API example and recap the workflow |

The raw capture passed discovery and rehearsal with no page errors. A visible chapter marker calibrated the capture clock against the encoded 25 fps frames. Caption boundaries come from the actual PCM sample lengths of each spoken phrase. The final file was decoded in full; audio measurement was −16.92 LUFS integrated and −4.21 dBTP true peak. These checks cover media integrity, timing and signal levels, not a user study or subjective voice-quality benchmark.

This remains a website walkthrough. It does not show agent execution, skill installation, PowerPoint generation or running the example checkers. Only public pages and example instructions appear. The homepage provides a poster, native playback controls and the caption download; playback does not start automatically.

## Original silent task walkthrough — superseded

[Watch the 70-second walkthrough](task-guides-walkthrough-20261202.webm) · [Task tutorials and narration draft](../../marketing/launch-2026-12-02.md)

Recorded on 2026-12-02 (Asia/Shanghai) from the actual local `_site` build in an isolated headless Edge browser. The WebM is 70.52 seconds, 1280×720, 25 fps, with no audio. It shows a Chinese PPT search, the precise PPTX comparison, copying the search link, and navigation from the homepage through the PPT, repository-onboarding and REST API guides.

| Approximate time | Visible action |
| --- | --- |
| 0–13 s | Enter a task and inspect search results |
| 13–22 s | Compare the PPTX choices and copy the share link |
| 22–43 s | Open the PPT guide, check dependencies and read its practice prompt |
| 43–57 s | Open the codebase guide and inspect the bounded teaching fixture |
| 57–70 s | Open the API guide and inspect its replay command and limits |

Discovery and rehearsal preceded the recording. The recorded browser reported no page errors, and its clipboard content matched the expected local search URL and four campaign labels. A cursor and Chinese explanatory subtitles were added for the recording; the website's content and result rows were not changed. Four decoded video frames were visually inspected.

This is an interface walkthrough. It does not show agent execution, skill installation, PPT generation or execution of the example checkers. Those workflows retain the requirements and limits stated in each guide. No account screens, personal browser profile, private inputs or real campaign results appear.

## Nix repair result page

[Animated walkthrough](nix-discovery-walkthrough.gif) · [Static result graphic](nix-discovery-result.svg) · [Actual repair and replay guide](../../examples/nix-discovery/README.md)

Captured on 2026-11-15 (Asia/Shanghai) from the actual local `_site` build at 1280×800. Four captured page states show the 0 → 1,116 result, evidence links, expanded replay limits and a `systematic-debugger` search. They are encoded as a 640×400, 16.5-second GIF with reading pauses. This is a result-page walkthrough, not a recording of agent, scanner or Nix execution. The separate case records those checks and their limits. No account screens or private inputs appear. The static graphic is a result illustration, not a terminal screenshot.

## Catalog walkthrough

Recorded from the actual static site on 2026-11-02 in an isolated browser viewport. The recording shows the Chinese interface, a task search, volume filtering, install instructions, paper discovery, external repository search, and the worked-example links.

- [Video: catalog-walkthrough.webm](catalog-walkthrough.webm)
- [Animated preview: catalog-walkthrough.gif](catalog-walkthrough.gif)
- [Poster image](catalog-poster.png)

The site was served locally from the same `_site` build used by Pages. No account screens, browser chrome, private files, or notifications appear. This is an interface demonstration; the three [worked examples](../../examples/README.md) separately document actual inputs, inspected outputs, fixture checks, and limitations. The video does not show or claim a Claude Code marketplace installation or automatic execution of the full skill library.

To record an updated walkthrough, run `npm run build:site`, serve `_site/`, and capture the public page at 1280×800. Follow the sequence above with enough pause to read each screen. Export the GIF preview at 640 pixels wide; retain the video for a sharper view. The [marketing storyboards](../../marketing/video-storyboards.md) contain the longer narrated versions for review.
